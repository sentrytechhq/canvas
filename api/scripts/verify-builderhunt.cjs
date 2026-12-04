// Explicitly opted-in, read-only integration checks; no login or test orders.
if (process.argv.length !== 3 || process.argv[2] !== '--canvas-dev') {
  throw new Error('Pass --canvas-dev to verify BuilderHunt against the development database.');
}
process.env.CANVAS_RUN_BUILDERHUNT_4C = 'canvas-dev';
const cli = require('node:path').resolve(__dirname, '../node_modules/vitest/vitest.mjs');
process.argv = [process.execPath, cli, 'run', 'tests/builderhunt-4c.test.ts'];
void import(require('node:url').pathToFileURL(cli).href);
