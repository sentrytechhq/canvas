import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transformSync } from 'esbuild';
import { describe, expect, it, vi } from 'vitest';
import type { Pool } from 'pg';
import type { Actor } from '../src/core/security';
import { quote } from '../src/services/quotes';
import { location } from '../src/services/datasets';

vi.mock('../src/services/agreements', () => ({supplierAgreements: vi.fn(async () => {})}));
vi.mock('../src/services/datasets', () => ({location: vi.fn(async () => {})}));
const actor = {id: 'buyer-one', role: 'buyer'} as Actor;
function database(stock = 20, cap = 10) {
  const client = {release: vi.fn(), query: vi.fn(async (sql: string, _params?: unknown[]) => {
    if (sql.includes('select s.*,d.*')) return {rows: [{store_name: 'Real supplier', supplier_id: 'supplier-one', is_published: true, offers_delivery: true, offers_pickup: true, lead_time_days: 2, settings_id: 'settings'}]};
    if (sql.includes('from public.delivery_address')) return {rows: [{city_municipality: 'Antipolo City'}]};
    if (sql.includes('from public.delivery_zone')) return {rows: [{delivery_fee: '150.00'}]};
    if (sql.includes('select * from public.product')) return {rows: [{product_id: 'product-one', name: 'Actual product', price_per_pack: '350.25', status: 'active', stock, max_deliverable_qty: cap}]};
    if (sql.includes('clock_timestamp')) return {rows: [{now: '2026-11-20T00:00:00Z'}]};
    return {rows: []};
  })};
  return {client, pool: {connect: vi.fn(async () => client)} as unknown as Pool};
}
const group = {storeId: 'store-one', fulfillment: 'delivery' as const, addressId: 'owned-address', items: [{productId: 'product-one', quantity: 2}]};
describe('connected checkout quotes', () => {
  it('uses server prices, fees and cash method for delivery', async () => {
    const {pool, client} = database();
    const result = await quote(pool, actor, [group]);
    expect(result.groups[0]).toMatchObject({subtotal: '700.50', deliveryFee: '150.00', total: '850.50', paymentMethod: 'cash_on_delivery'});
    const addressCall = client.query.mock.calls.find(([sql]) => sql.includes('from public.delivery_address'))!;
    expect(addressCall[1]).toEqual(['owned-address', 'buyer-one']);
  });
  it('validates a one-time address without saving an address record', async () => {
    const {pool, client} = database();
    const deliveryAddress = {street: '10 Main Street', barangay: 'San Jose', cityMunicipality: 'Antipolo City', province: 'Rizal'};
    await quote(pool, actor, [{...group, addressId: undefined, deliveryAddress}]);
    expect(location).toHaveBeenCalledWith(client, deliveryAddress);
    expect(client.query.mock.calls.some(([sql]) => sql.includes('public.delivery_address'))).toBe(false);
  });
  it('keeps pickup fee-free and does not apply the delivery cap to pickup', async () => {
    const {pool} = database(20, 1);
    const result = await quote(pool, actor, [{...group, fulfillment: 'pickup', addressId: undefined}]);
    expect(result.groups[0]).toMatchObject({total: '700.50', deliveryFee: '0.00', paymentMethod: 'cash_on_pickup'});
  });
  it('rejects insufficient stock and excess delivery quantity', async () => {
    await expect(quote(database(1, 10).pool, actor, [group])).rejects.toThrow('Product or stock unavailable');
    await expect(quote(database(20, 1).pool, actor, [group])).rejects.toThrow('Quantity exceeds the delivery cap');
  });
});

function stateHelpers() {
  const source = transformSync(readFileSync(resolve('../mobile/src/features/checkout/live-checkout-state.ts'), 'utf8'), {loader: 'ts', format: 'cjs', target: 'es2022'}).code;
  const module = {exports: {} as Record<string, (...args: any[]) => any>};
  new Function('require', 'module', 'exports', source)(() => ({createLocalStore: () => ({})}), module, module.exports);
  return module.exports;
}
describe('checkout review snapshot', () => {
  it('builds placement from quoted totals and preserves notes and address', () => {
    const helpers = stateHelpers();
    const draft = {request: [{...group, notes: 'Use side gate', landmark: 'Near the hall'}], quote: {groups: [{storeId: 'store-one', total: '850.50'}]}};
    const body = helpers.placementBody(draft, {terms: 'terms-v1', privacy_notice: 'privacy-v1'});
    expect(body.groups[0]).toMatchObject({expectedTotal: '850.50', notes: 'Use side gate', landmark: 'Near the hall', addressId: 'owned-address'});
    expect(body).toMatchObject({termsVersion: 'terms-v1', privacyVersion: 'privacy-v1'});
  });
  it('does not fabricate a missing quote and totals cash amounts in cents', () => {
    const helpers = stateHelpers();
    expect(() => helpers.placementBody({request: [group], quote: {groups: []}}, {terms: 't', privacy_notice: 'p'})).toThrow('Missing supplier quote');
    expect(helpers.totalQuote({groups: [{total: '0.10'}, {total: '0.20'}]}, 'total')).toBe(0.3);
  });
  it('sends only quote fields to the quotation endpoint', () => {
    const helpers = stateHelpers();
    expect(helpers.quoteRequest([{...group, notes: 'Private note', landmark: 'Landmark'}])[0]).not.toHaveProperty('notes');
    expect(helpers.quoteRequest([{...group, notes: 'Private note', landmark: 'Landmark'}])[0]).not.toHaveProperty('landmark');
  });
});
