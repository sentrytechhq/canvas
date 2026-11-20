import {buildSync} from 'esbuild';
import {resolve} from 'node:path';
import {expect, it} from 'vitest';

const built = buildSync({entryPoints:[resolve('../mobile/src/features/store-setup/permit-pdf-html.ts')],bundle:true,platform:'node',format:'cjs',write:false});
const module = {exports: {} as {permitPdfHtml: (url: string) => string}};
new Function('module','exports',built.outputFiles[0].text)(module,module.exports);

it('bundles the PDF renderer and worker locally without sending the permit to an external viewer', () => {
  const html=module.exports.permitPdfHtml('https://example.supabase.co/signed/permit.pdf?token=test');
  expect(html).toContain('globalThis.pdfjsWorker=await import(\'data:text/javascript;base64,');
  expect(html).toContain('isEvalSupported:false');
  expect(html).toContain('https://example.supabase.co/signed/permit.pdf?token=test');
  expect(html).not.toMatch(/docs\.google|drive\.google|mozilla\.github|cdnjs|unpkg/);
});
it('escapes signed URL text instead of allowing HTML/script injection', () => {
  const html=module.exports.permitPdfHtml('https://example.com/</script><script>alert(1)</script>');
  expect(html).not.toContain('</script><script>alert(1)');
  expect(html).toContain('\\u003c/script>');
});
it('renders document pages in batches and provides error feedback', () => {
  const html=module.exports.permitPdfHtml('https://example.com/file.pdf');
  expect(html).toContain('Math.min(next+2,pdf.numPages)');
  expect(html).toContain("notify('error')");
  expect(html).toContain('Show more pages');
});
