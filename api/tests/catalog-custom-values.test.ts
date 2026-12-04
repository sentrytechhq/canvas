import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Pool } from 'pg';
import { catalog } from '../src/services/datasets';
const base = {category: 'Plumbing', itemType: 'Custom fitting', saleUnit: 'crate', countryOfOrigin: 'Unspecified', specifications: {}};
const generic = {item_type: 'Other', sale_units: ['piece'], required_specs: [], allowed_specs: [], field_rules: {$countryOfOrigin: {type: 'enum', values: ['Unspecified']}}};
afterEach(() => vi.unstubAllEnvs());
function db(rows: unknown[]) { return {query: vi.fn(async () => ({rows}))} as unknown as Pool; }
describe('custom product catalog values', () => {
  it('supports a custom type and unit using the configured category fallback', async () => {
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', 'TEST');
    const pool = db([generic]);
    await expect(catalog(pool, base)).resolves.toBeUndefined();
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining("order by (item_type=$3) desc"), ['TEST', 'Plumbing', 'Custom fitting']);
  });
  it('rejects an undefined category and missing catalog configuration', async () => {
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', 'TEST');
    await expect(catalog(db([]), base)).rejects.toThrow('Unsupported category');
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', '');
    await expect(catalog(db([generic]), base)).rejects.toThrow('not configured');
  });
  it('rejects blank, oversized and control-character custom values', async () => {
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', 'TEST');
    for (const input of [{itemType: ' '}, {itemType: 'a'.repeat(51)}, {saleUnit: ' '}, {saleUnit: 'a'.repeat(31)}, {saleUnit: 'a\nb'}]) {
      await expect(catalog(db([generic]), {...base, ...input})).rejects.toThrow();
    }
  });
  it('still enforces required specs, allowed keys and origin for predefined types', async () => {
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', 'TEST');
    const strict = {...generic, item_type: 'Pipe', required_specs: ['diameter'], allowed_specs: ['diameter'], field_rules: {...generic.field_rules, diameter: {type: 'number', minimum: 1, maximum: 100}}};
    await expect(catalog(db([strict]), {...base, itemType: 'Pipe'})).rejects.toThrow();
    await expect(catalog(db([strict]), {...base, itemType: 'Pipe', specifications: {diameter: 10}})).resolves.toBeUndefined();
    await expect(catalog(db([generic]), {...base, specifications: {unexpected: 'value'}})).rejects.toThrow();
    await expect(catalog(db([generic]), {...base, countryOfOrigin: 'Invented'})).rejects.toThrow();
  });
});
