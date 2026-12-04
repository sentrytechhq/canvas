import { beforeEach, expect, it, vi } from 'vitest';
import type { Pool } from 'pg';
import type { Request, Response } from 'express';
import { settingsRouter } from '../src/routes/settings';
import { identify } from '../src/core/security';
vi.mock('../src/core/security', async importOriginal => ({
  ...await importOriginal<typeof import('../src/core/security')>(), identify: vi.fn(),
}));
const supplier = {id: 'supplier-test-id', role: 'supplier' as const, sessionId: 'test-session', token: 'test-token'};
beforeEach(() => { vi.mocked(identify).mockReset(); });
function readHours(pool: Pool) {
  const route = settingsRouter(pool).stack.find(layer => layer.route?.path === '/supplier/store/hours')!.route!;
  return new Promise((resolve, reject) => {
    route.stack[0]!.handle({method: 'GET', headers: {authorization: 'Bearer test-token'}} as Request, {json: resolve} as Response, reject);
  });
}
it('loads only the authenticated supplier schedule', async () => {
  vi.mocked(identify).mockResolvedValue(supplier);
  const hours = [{day_of_week: 'mon', is_closed: false, opening_time: '07:00:00', closing_time: '17:00:00'}];
  const query = vi.fn().mockResolvedValue({rows: hours});
  expect(await readHours({query} as unknown as Pool)).toEqual({hours});
  expect(query).toHaveBeenCalledWith(expect.stringContaining('where s.supplier_id=$1'), [supplier.id]);
  expect(query.mock.calls[0][0]).toContain('order by');
});
it('rejects buyer access before reading store hours', async () => {
  vi.mocked(identify).mockResolvedValue({...supplier, role: 'buyer'});
  const query = vi.fn();
  await expect(readHours({query} as unknown as Pool)).rejects.toMatchObject({code: 'ROLE_DENIED'});
  expect(query).not.toHaveBeenCalled();
});
it('returns an empty schedule without inventing default times', async () => {
  vi.mocked(identify).mockResolvedValue(supplier);
  const query = vi.fn().mockResolvedValue({rows: []});
  expect(await readHours({query} as unknown as Pool)).toEqual({hours: []});
});
