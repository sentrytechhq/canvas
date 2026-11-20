import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transformSync } from 'esbuild';
import { describe, expect, it, vi } from 'vitest';

const png = Uint8Array.from([137,80,78,71,13,10,26,10,0]).buffer;
class ApiError extends Error { constructor(readonly status: number, readonly code: string, message: string) { super(message); } }
function harness(platform = 'ios') {
  const pick = vi.fn(async () => ({canceled: false, assets: [{uri: 'file:///cache/logo.png', name: 'logo.png', size: 9}]}));
  const read = vi.fn(async () => png);
  const readSync = vi.fn((): Uint8Array => {throw new Error('Sync unavailable');});
  const fallback = vi.fn(async () => Buffer.from(png).toString('base64'));
  const copy = vi.fn(async () => undefined);
  const cleanup = vi.fn(async () => undefined);
  const info = vi.fn(async () => ({exists:true,isDirectory:false,size:9}));
  const upload = vi.fn(async () => ({path: 'supplier/test/logo.png'}));
  const source = transformSync(readFileSync(resolve('../mobile/src/utils/canvas-files.ts'), 'utf8'), {loader:'ts', format:'cjs', target:'es2022'}).code;
  const module = {exports: {} as Record<string, any>};
  const modules: Record<string, unknown> = {
    'react-native': {Platform: {OS: platform}},
    'expo-document-picker': {getDocumentAsync: pick},
    'expo-file-system': {File: class { arrayBuffer() {return read();} bytesSync() {return readSync();} }},
    'expo-file-system/legacy': {cacheDirectory:'file:///scoped-cache/',copyAsync:copy,deleteAsync:cleanup,getInfoAsync:info,EncodingType: {Base64: 'base64'}, readAsStringAsync: fallback},
    './canvas-api': {authorized: upload, CanvasApiError: ApiError},
  };
  new Function('require', 'module', 'exports', source)((name: string) => {if (!(name in modules)) throw Error('Unexpected dependency'); return modules[name];}, module, module.exports);
  return {pick, read, readSync, fallback, copy, cleanup, info, upload, decode: module.exports.decodeFileBase64, select: module.exports.selectCanvasFile, send: module.exports.uploadCanvasFile};
}
describe('mobile file upload boundaries', () => {
  it('copies Android content into the scoped cache, reads only the copy and cleans it up', async () => {
    const h = harness('android');
    h.pick.mockResolvedValueOnce({canceled:false, assets:[{uri:'content://com.android.providers.downloads/document/123',name:'logo.png',size:9}]});
    await expect(h.send('logo')).resolves.toMatchObject({path:'supplier/test/logo.png'});
    expect(h.pick).toHaveBeenCalledWith({type:['image/jpeg','image/png'],copyToCacheDirectory:false});
    const copied = h.copy.mock.calls[0] as unknown as [{from:string;to:string}];
    expect(copied[0].from).toBe('content://com.android.providers.downloads/document/123');
    expect(copied[0].to).toMatch(/^file:\/\/\/scoped-cache\/canvas-upload-.*\.bin$/);
    expect(h.fallback).toHaveBeenCalledWith(copied[0].to,{encoding:'base64'});
    expect(h.cleanup).toHaveBeenCalledWith(copied[0].to,{idempotent:true});
    expect(h.read).not.toHaveBeenCalled();
  });
  it('does not upload when provider copying fails and still cleans only its own temporary path', async () => {
    const h = harness('android');
    h.pick.mockResolvedValueOnce({canceled:false,assets:[{uri:'content://provider/file',name:'permit.pdf',size:9}]});
    h.copy.mockRejectedValueOnce(Error('Provider unavailable'));
    await expect(h.send('permit')).rejects.toMatchObject({code:'FILE_READ'});
    expect(h.upload).not.toHaveBeenCalled(); expect(h.fallback).not.toHaveBeenCalled();
    expect(h.cleanup).toHaveBeenCalledWith(expect.stringMatching(/^file:\/\/\/scoped-cache\/canvas-upload-/),{idempotent:true});
  });
  it('keeps the cache copy for iOS', async () => {
    const h = harness('ios'); await h.select('permit');
    expect(h.pick).toHaveBeenCalledWith({type:['image/jpeg','image/png','application/pdf'],copyToCacheDirectory:true});
  });
  it('supports synchronous native reading when async reading is unavailable', async () => {
    const h = harness(); h.read.mockRejectedValueOnce(Error('Async unavailable')); h.readSync.mockReturnValueOnce(new Uint8Array(png));
    await expect(h.send('logo')).resolves.toMatchObject({path:'supplier/test/logo.png'});
    expect(h.fallback).not.toHaveBeenCalled();
  });
  it('decodes all byte values and padding without browser helpers', () => {
    const h = harness();
    for (const bytes of [Buffer.from([0]), Buffer.from([255,0]), Buffer.from(Array.from({length:256}, (_, i) => i)), Buffer.alloc(1024 * 1024, 137)]) {
      expect(new Uint8Array(h.decode(bytes.toString('base64')))).toEqual(new Uint8Array(bytes));
    }
    expect(() => h.decode('not base64!')).toThrow();
  });
  it('reads the legacy fallback even when global atob is missing', async () => {
    const h = harness(); h.read.mockRejectedValueOnce(Error('Native unavailable'));
    vi.stubGlobal('atob', undefined);
    try { await expect(h.send('permit')).resolves.toMatchObject({path:'supplier/test/logo.png'}); }
    finally {vi.unstubAllGlobals();}
  });
  it('reports stages and confirms a storage path only after upload', async () => {
    const h = harness(), stages: string[] = [];
    await expect(h.send('logo', (stage: string) => stages.push(stage))).resolves.toEqual({name: 'logo.png', path: 'supplier/test/logo.png'});
    expect(stages).toEqual(['selecting','reading','uploading']);
    expect(h.upload.mock.calls[0]).toEqual(['/files/logo','POST',png]);
  });
  it('falls back to cached URI reading when native reading is unavailable', async () => {
    const h = harness(); h.read.mockRejectedValueOnce(Error('Native method unavailable'));
    expect(new Uint8Array((await h.select('logo')).bytes)).toEqual(new Uint8Array(png));
    expect(h.fallback).toHaveBeenCalledWith('file:///cache/logo.png', {encoding: 'base64'});
  });
  it('cancelling selection never uploads', async () => {
    const h = harness(); h.pick.mockResolvedValueOnce({canceled: true, assets: []});
    await expect(h.send('permit')).resolves.toBeUndefined(); expect(h.upload).not.toHaveBeenCalled();
  });
  it('rejects oversized metadata before reading', async () => {
    const h = harness(); h.pick.mockResolvedValueOnce({canceled: false, assets: [{uri: 'file:///large', name:'large.png', size: 6*1024*1024}]});
    await expect(h.send('logo')).rejects.toMatchObject({code:'FILE_SIZE'}); expect(h.read).not.toHaveBeenCalled();
  });
  it('labels unreadable cached files without claiming upload success', async () => {
    const h = harness(); h.read.mockRejectedValueOnce(Error('Read')); h.fallback.mockRejectedValueOnce(Error('Read'));
    await expect(h.send('permit')).rejects.toMatchObject({code:'FILE_READ'}); expect(h.upload).not.toHaveBeenCalled();
  });
  it('checks actual bytes even when metadata claims PNG', async () => {
    const h = harness(); h.read.mockResolvedValueOnce(Uint8Array.from([1,2,3]).buffer);
    await expect(h.send('logo')).rejects.toMatchObject({code:'FILE_TYPE'}); expect(h.upload).not.toHaveBeenCalled();
  });
  it('preserves API upload failures', async () => {
    const h = harness(); h.upload.mockRejectedValueOnce(new ApiError(503,'STORAGE_UNAVAILABLE','The file could not be saved.'));
    await expect(h.send('permit')).rejects.toMatchObject({code:'STORAGE_UNAVAILABLE'});
  });
  it('does not report success for a missing storage path', async () => {
    const h = harness(); h.upload.mockResolvedValueOnce({path:''});
    await expect(h.send('logo')).rejects.toMatchObject({code:'UPLOAD_UNCONFIRMED'});
  });
});
