import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import type { Pool } from 'pg';
import type { Request, Response } from 'express';
import { shopFilterFields, validPriceRange } from '../src/services/shop-filters';

vi.mock('../src/core/http', () => ({
  actorFor: vi.fn(async () => ({id: '10000000-0000-4000-8000-000000000001', role: 'buyer'})),
  wrap: (fn: (req: unknown, res: unknown) => Promise<unknown>) => (req: unknown, res: unknown, next: (error: unknown) => void) => Promise.resolve(fn(req, res)).catch(next),
}));
vi.mock('../src/core/security', () => ({authClient: () => ({storage: {from: () => ({getPublicUrl: (path: string) => ({data: {publicUrl: 'https://images.example/' + path}})})}})}));
vi.mock('../src/services/agreements', () => ({policyVersions: () => ['terms-test', 'privacy-test', 'supplier-test']}));
import { marketplaceRouter } from '../src/routes/marketplace';

afterEach(() => vi.unstubAllEnvs());
async function invoke(query: Record<string, string>, rows: Record<string, unknown>[] = []) {
  vi.stubEnv('CANVAS_SYNONYM_DATASET_VERSION', '');
  vi.stubEnv('CANVAS_CODE_SECRET', 'shop-test-only-pagination-secret');
  const database = {query: vi.fn(async () => ({rows}))};
  const router = marketplaceRouter(database as unknown as Pool);
  const layer = router.stack.find((item: {route?: {path: string}}) => item.route?.path === '/buyer/products')!;
  const result = await new Promise<Record<string, unknown>>((resolve, reject) => {
    layer.route!.stack[0].handle({query} as unknown as Request, {json: resolve} as unknown as Response, reject);
  });
  return {result, database};
}

describe('Shop catalog filters', () => {
  it('accepts bounded multi-select values and validates price order', () => {
    const parsed = z.object(shopFilterFields).parse({categories: '["Cement","Steel"]', brands: '["Holcim"]', minPrice: '100.25', maxPrice: '500.50'});
    expect(parsed.categories).toEqual(['Cement', 'Steel']);
    expect(validPriceRange(parsed.minPrice, parsed.maxPrice)).toBe(true);
    expect(validPriceRange('500', '100')).toBe(false);
    expect(() => z.object(shopFilterFields).parse({brands: '{"bad":"value"}'})).toThrow();
  });
  it('binds filter values as SQL parameters with owned-address coverage', async () => {
    const {database} = await invoke({categories: '["Cement"]', brands: '["Brand A"]', cities: '["Antipolo City"]', minPrice: '100', maxPrice: '500', shipping: 'both', addressId: '20000000-0000-4000-8000-000000000001', coverageOnly: 'true'});
    const [sql, params] = database.query.mock.calls[0] as unknown as [string, unknown[]];
    expect(sql).toContain('a.buyer_id=$19::uuid');
    expect(sql).toContain('zone.zone_count=1');
    expect(params.slice(11, 20)).toEqual([['Cement'], ['Brand A'], ['Antipolo City'], '100', '500', 'both', '20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', true]);
    expect(sql).toContain('search.document @@');
    expect(sql).not.toContain('limit 500');
  });
  it('rejects coverage without an address and reversed price bounds', async () => {
    await expect(invoke({coverageOnly: 'true'})).rejects.toThrow('Choose a delivery address');
    await expect(invoke({minPrice: '500', maxPrice: '100'})).rejects.toThrow('Minimum price');
  });
  it('sorts Latest before pagination with a stable tie-breaker', async () => {
    const row = {name: 'Cement', brand: 'Brand', category: 'Cement', description: 'Cement bag', specifications: {}, image_paths: [], price_per_pack: '340.00', typo_score: 0};
    const {result} = await invoke({sort: 'latest', limit: '1'}, [{...row, product_id: 'older', created_at: '2026-01-01'}, {...row, product_id: 'newer', created_at: '2026-02-01'}]);
    expect((result.items as {product_id: string}[])[0].product_id).toBe('newer');
    expect(result.nextCursor).toBeTypeOf('string');
  });
});
