import express from 'express';
import request from 'supertest';
import type { Pool } from 'pg';
import { beforeEach, expect, it, vi } from 'vitest';
import { filesRouter } from '../src/routes/files';
import { identify } from '../src/core/security';
import { signed, upload } from '../src/services/files';

vi.mock('../src/core/security', async original => ({
  ...await original<typeof import('../src/core/security')>(), identify: vi.fn(),
}));
vi.mock('../src/services/files', () => ({signed: vi.fn(), upload: vi.fn()}));

const pool = {query: vi.fn()} as unknown as Pool;
beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(identify).mockResolvedValue({id: 'supplier-id', role: 'supplier', sessionId: 'session-id', token: 'test-token'});
});
function app() {
  const server = express();
  server.use(express.json(), filesRouter(pool));
  return server;
}
it.each(['logo', 'permit', 'banner'] as const)('opens a saved %s through the access route rather than upload validation', async kind => {
  vi.mocked(signed).mockResolvedValue({url: 'https://example.com/signed-file', expiresInSeconds: 60});
  const response = await request(app()).post('/files/access')
    .set('Authorization', 'Bearer test-token').send({path: 'supplier/supplier-id/file.png', kind});
  expect(response.status).toBe(200);
  expect(signed).toHaveBeenCalledWith(pool, 'supplier-id', 'supplier/supplier-id/file.png', kind);
  expect(upload).not.toHaveBeenCalled();
});
it('still sends binary logo uploads to the upload handler', async () => {
  vi.mocked(upload).mockResolvedValue({bucket: 'catalog-images', path: 'supplier/supplier-id/new.png', mime: 'image/png', bytes: 8});
  const response = await request(app()).post('/files/logo')
    .set('Authorization', 'Bearer test-token').set('Content-Type', 'application/octet-stream')
    .send(Buffer.from([137,80,78,71,13,10,26,10]));
  expect(response.status).toBe(201);
  expect(upload).toHaveBeenCalled();
  expect(signed).not.toHaveBeenCalled();
});
