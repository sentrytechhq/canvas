// Bundle PDF.js locally: private permits never go through a third-party viewer.
const {readFileSync, writeFileSync, mkdirSync} = require('node:fs');
const {resolve, dirname} = require('node:path');
const root = resolve(__dirname, '..');
const output = resolve(root, 'src/features/store-setup/permit-pdf-runtime.json');
const library = resolve(root, 'node_modules/pdfjs-dist/legacy/build/pdf.min.mjs');
const worker = resolve(root, 'node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs');
mkdirSync(dirname(output), {recursive: true});
writeFileSync(output, JSON.stringify({
  library: readFileSync(library).toString('base64'),
  worker: readFileSync(worker).toString('base64'),
}));
console.log('Bundled local PDF.js permit renderer.');
