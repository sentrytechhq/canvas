import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { config } from 'dotenv';

// Resolve from this module rather than the terminal working directory.
// Source: api/src/core; compiled: api/dist/src/core.
const environmentPath = [resolve(__dirname, '../../.env'), resolve(__dirname, '../../../.env')]
  .find(candidate => existsSync(candidate));
if (environmentPath) config({path: environmentPath, quiet: true});
