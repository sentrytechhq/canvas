const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
for (const file of JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'))) {
  const target = path.resolve(root, file);
  if (!target.startsWith(root + path.sep)) throw new Error('Rollback target is outside Canvas.');
  fs.copyFileSync(path.join(__dirname, file), target);
}
const migration = path.join(root, 'supabase/migrations/20261122123958_search_spelling_prefix.sql');
if (fs.existsSync(migration)) fs.unlinkSync(migration);
console.log('Restored the starting search revision. Apply database.sql and rebuild the API.');
