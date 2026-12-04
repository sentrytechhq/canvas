import { describe, expect, it, vi } from 'vitest';
import type { Pool } from 'pg';
import { fingerprint } from '../src/core/crypto';
import type { Actor } from '../src/core/security';
import { place } from '../src/services/commerce';

vi.mock('../src/services/agreements', () => ({supplierAgreements: vi.fn(async () => {})}));
vi.mock('../src/core/audit', () => ({audit: vi.fn(async () => {})}));
const actor = {id: 'buyer-one', role: 'buyer'} as Actor;
const body = {termsVersion: 'v1', privacyVersion: 'v1', groups: [{storeId: 'store-one', fulfillment: 'pickup' as const, expectedTotal: '20.00', items: [{productId: 'product-one', quantity: 2}]}]};
function database(options: {replay?: boolean; stock?: number; failCleanup?: boolean} = {}) {
  const client = {release: vi.fn(), query: vi.fn(async (sql: string, _params?: unknown[]) => {
    if (sql.startsWith('select *,created_at')) return {rows: [{payload_hash: fingerprint(body), result: options.replay ? {checkoutId: 'existing', orders: []} : null}]};
    if (sql.includes('from public.terms_acceptance')) return {rows: [{}], rowCount: 1};
    if (sql.includes('from public.buyer')) return {rows: [{full_name: 'Buyer', mobile_number: '+639171234567'}]};
    if (sql.includes('select s.*,d.*')) return {rows: [{is_published: true, offers_pickup: true, store_name: 'Store', supplier_id: 'supplier-one', lead_time_days: 1}]};
    if (sql.includes('select * from public.product')) return {rows: [{product_id: 'product-one', name: 'Product', status: 'active', stock: options.stock ?? 10, price_per_pack: '10.00'}]};
    if (sql.includes('insert into public.orders')) return {rows: [{order_id: 'order-one', buyer_id: actor.id, supplier_id: 'supplier-one', order_status: 'awaiting_acceptance'}]};
    if (sql.includes('update public.cart_item') && options.failCleanup) throw new Error('cleanup failed');
    return {rows: [], rowCount: 1};
  })};
  return {client, pool: {connect: async () => client} as unknown as Pool};
}
describe('checkout consumes cart within order transaction', () => {
  vi.stubEnv('CANVAS_TERMS_VERSION', 'v1');
  vi.stubEnv('CANVAS_PRIVACY_VERSION', 'v1');
  it('scopes cleanup to the buyer and purchased product quantities before commit', async () => {
    const {client, pool} = database();
    await place(pool, actor, 'checkout-test-key', body);
    const calls = client.query.mock.calls;
    const index = calls.findIndex(([sql]) => sql.includes('update public.cart_item'));
    expect(calls[index][1]).toEqual([actor.id, JSON.stringify([{product_id: 'product-one', quantity: 2}])]);
    expect(calls[index][0]).toContain('c.removed_at is null');
    expect(calls[index][0]).toContain('c.quantity-p.quantity');
    expect(index).toBeGreaterThan(calls.findIndex(([sql]) => sql.includes('insert into public.orders')));
    expect(calls.at(-1)?.[0]).toBe('COMMIT');
  });
  it('does not consume cart items again on a successful request replay', async () => {
    const {client, pool} = database({replay: true});
    expect(await place(pool, actor, 'checkout-test-key', body)).toMatchObject({checkoutId: 'existing'});
    expect(client.query.mock.calls.some(([sql]) => sql.includes('update public.cart_item'))).toBe(false);
  });
  it('leaves cleanup untouched when stock validation fails', async () => {
    const {client, pool} = database({stock: 0});
    await expect(place(pool, actor, 'checkout-test-key', body)).rejects.toThrow('insufficient stock');
    expect(client.query.mock.calls.some(([sql]) => sql.includes('update public.cart_item'))).toBe(false);
    expect(client.query.mock.calls.at(-1)?.[0]).toBe('ROLLBACK');
  });
  it('rolls back order creation if cleanup fails', async () => {
    const {client, pool} = database({failCleanup: true});
    await expect(place(pool, actor, 'checkout-test-key', body)).rejects.toThrow('cleanup failed');
    expect(client.query.mock.calls.at(-1)?.[0]).toBe('ROLLBACK');
  });
});
