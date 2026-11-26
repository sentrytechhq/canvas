const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));
const newFiles = [
  'api/tests/catalog-search.live.test.ts',
  'supabase/migrations/20261122120223_catalog_search_algorithms.sql',
  'docs/verification/search-algorithms-2026-11-22.md',
];

function target(file) {
  const resolved = path.resolve(root, file);
  if (!resolved.startsWith(root + path.sep)) throw new Error('Rollback path is outside Canvas.');
  return resolved;
}

for (const file of manifest) fs.copyFileSync(path.join(__dirname, file), target(file));
for (const file of newFiles) {
  const resolved = target(file);
  if (fs.existsSync(resolved) && fs.lstatSync(resolved).isFile()) fs.unlinkSync(resolved);
}
console.log('Starting search files restored. Apply database.sql, rebuild the API, and restart it.');
