import {afterEach, expect, it, vi} from 'vitest';
const mocks = vi.hoisted(() => ({pool: vi.fn(), read: vi.fn(() => 'local-ca')}));
vi.mock('pg', () => ({Pool: class {constructor(options: unknown) {mocks.pool(options);}}}));
vi.mock('node:fs', () => ({readFileSync: mocks.read}));
import {createPool} from '../src/core/db';
afterEach(() => {vi.unstubAllEnvs();vi.clearAllMocks();});
function configure(cert = '', path = '') {
  vi.stubEnv('DATABASE_URL','postgresql://example.invalid/test');
  vi.stubEnv('DATABASE_CA_CERT',cert);vi.stubEnv('DATABASE_CA_PATH',path);
}
it('uses multiline hosted CA with certificate verification enabled', () => {
  configure('  -----BEGIN CERTIFICATE-----\nexample\n-----END CERTIFICATE-----  ','missing-file');
  createPool();
  expect(mocks.pool.mock.calls[0][0].ssl).toEqual({ca:'-----BEGIN CERTIFICATE-----\nexample\n-----END CERTIFICATE-----',rejectUnauthorized:true});
  expect(mocks.read).not.toHaveBeenCalled();
});
it('normalizes escaped newlines from environment variables', () => {
  configure('first\\nsecond\\r\\nthird');createPool();
  expect(mocks.pool.mock.calls[0][0].ssl.ca).toBe('first\nsecond\nthird');
});
it('preserves local certificate-file support', () => {
  configure('   ','certs/local.crt');createPool();
  expect(mocks.read).toHaveBeenCalledWith('certs/local.crt','utf8');
  expect(mocks.pool.mock.calls[0][0].ssl).toEqual({ca:'local-ca',rejectUnauthorized:true});
});
it('fails closed without CA configuration or a database URL', () => {
  configure();expect(createPool).toThrow('Database connection and CA configuration required.');
  configure('certificate');vi.stubEnv('DATABASE_URL','');expect(createPool).toThrow();
  expect(mocks.pool).not.toHaveBeenCalled();
});
