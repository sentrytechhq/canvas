"""Download workbook-mapped image candidates without changing product records."""
import concurrent.futures
import argparse
import csv
import hashlib
import json
import re
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit, urlunsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler

ROOT = Path(__file__).resolve().parents[1] / 'data/sample-import/image-extraction'
ROWS = json.loads((ROOT / 'source-rows.json').read_text(encoding='utf8'))
HEADERS = {'User-Agent': 'Mozilla/5.0 (compatible; CANVAS-image-extraction/1.0)', 'Accept': 'image/*'}
LIMIT = 15 * 1024 * 1024
ALLOWED_HOSTS = {'assets1.buildhub.ph', 'nipponpaint.com.ph', 'www.nipponpaint.com.ph', 'const.ph', 'www.const.ph'}

class SourceRedirectsOnly(HTTPRedirectHandler):
    def redirect_request(self, request, fp, code, message, headers, newurl):
        if urlsplit(newurl).scheme != 'https' or urlsplit(newurl).hostname not in ALLOWED_HOSTS:
            raise URLError('Redirect outside the workbook image hosts was refused')
        return super().redirect_request(request, fp, code, message, headers, newurl)

def signature(data):
    if data.startswith(b'\x89PNG\r\n\x1a\n'): return '.png'
    if data.startswith(b'\xff\xd8\xff'): return '.jpg'
    if data.startswith((b'GIF87a', b'GIF89a')): return '.gif'
    if data[:4] == b'RIFF' and data[8:12] == b'WEBP': return '.webp'
    if b'ftypavif' in data[:32]: return '.avif'
    return None

def download(url):
    parsed = urlsplit(url)
    if parsed.hostname not in ALLOWED_HOSTS:
        return {'status': 'failed', 'error': 'Host is not an approved workbook image source'}
    candidates = [urlunsplit(('https', parsed.netloc, parsed.path, parsed.query, ''))] if parsed.scheme == 'http' else [url]
    errors = []
    for target in candidates:
        try:
            with build_opener(SourceRedirectsOnly()).open(Request(target, headers=HEADERS), timeout=12) as response:
                data = response.read(LIMIT + 1)
                final_url = response.url
                mime = response.headers.get('Content-Type', '')
            if len(data) > LIMIT: return {'status': 'too_large', 'error': 'Download exceeds 15 MB', 'resolved_url': final_url}
            ext = signature(data)
            if not ext: return {'status': 'not_image', 'error': 'Response is not a supported raster image', 'content_type': mime, 'resolved_url': final_url}
            return {'status': 'downloaded', 'data': data, 'extension': ext, 'resolved_url': final_url, 'content_type': mime,
                    'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)}
        except HTTPError as error: errors.append('HTTP ' + str(error.code))
        except (URLError, TimeoutError, OSError) as error: errors.append(type(error).__name__ + ': ' + str(error)[:160])
    return {'status': 'failed', 'error': '; '.join(errors)}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--start', type=int, default=0)
    parser.add_argument('--count', type=int, default=150)
    args = parser.parse_args()
    unique = list(dict.fromkeys(row['source_url'] for row in ROWS))
    cache = ROOT / 'download-cache'
    cache.mkdir(exist_ok=True)
    results = {}
    for url in unique:
        key = hashlib.sha256(url.encode()).hexdigest()
        metadata = cache / (key + '.json')
        if metadata.exists():
            saved = json.loads(metadata.read_text(encoding='utf8'))
            if saved['status'] == 'downloaded':
                binary = cache / (key + saved['extension'])
                if not binary.exists(): continue
                saved['data'] = binary.read_bytes()
                if hashlib.sha256(saved['data']).hexdigest() != saved['sha256']: continue
            results[url] = saved
    selected = [url for url in unique[args.start:args.start + args.count] if url not in results]
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(download, url): url for url in selected}
        for index, future in enumerate(concurrent.futures.as_completed(futures), 1):
            url = futures[future]
            result = future.result()
            results[url] = result
            key = hashlib.sha256(url.encode()).hexdigest()
            metadata = {k: v for k, v in result.items() if k != 'data'}
            if result.get('data') is not None:
                (cache / (key + result['extension'])).write_bytes(result['data'])
            (cache / (key + '.json')).write_text(json.dumps(metadata), encoding='utf8')
            if index % 8 == 0 or index == len(selected):
                downloaded = sum(value['status'] == 'downloaded' for value in results.values())
                print(f'Checked {index}/{len(unique)} image links; downloaded {downloaded}', flush=True)
    manifest = []
    for row in ROWS:
        if not re.fullmatch(r'CVS-\d{3}', row['store_id']) or not re.fullmatch(r'CVS-\d{3}-\d{3}', row['product_id']):
            raise ValueError('Unexpected store/product identifier in image mapping')
        result = dict(results.get(row['source_url'], {'status': 'pending', 'error': 'Not checked yet'})); data = result.pop('data', None)
        record = {**row, **result, 'local_file': '', 'visual_match': 'Not verified; preserve workbook candidate status'}
        if data is not None:
            relative = Path('images') / row['store_id'] / (row['product_id'] + result['extension'])
            path = ROOT / relative; path.parent.mkdir(parents=True, exist_ok=True); path.write_bytes(data)
            record['local_file'] = relative.as_posix()
            record['upload_ready_type_and_size'] = result['extension'] in ('.png', '.jpg') and len(data) <= 5 * 1024 * 1024
        manifest.append(record)
    (ROOT / 'image-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf8')
    keys = list(dict.fromkeys(key for row in manifest for key in row))
    with (ROOT / 'image-manifest.csv').open('w', newline='', encoding='utf-8-sig') as stream:
        writer = csv.DictWriter(stream, fieldnames=keys); writer.writeheader(); writer.writerows(manifest)
    summary = {'product_rows': len(ROWS), 'unique_source_urls': len(unique),
        'downloaded_product_images': sum(row['status'] == 'downloaded' for row in manifest),
        'failed_product_images': sum(row['status'] not in ('downloaded', 'pending') for row in manifest),
        'pending_product_images': sum(row['status'] == 'pending' for row in manifest),
        'status_counts': {status: sum(row['status'] == status for row in manifest) for status in sorted(set(row['status'] for row in manifest))}}
    (ROOT / 'summary.json').write_text(json.dumps(summary, indent=2), encoding='utf8')
    print(json.dumps(summary), flush=True)

if __name__ == '__main__': main()
