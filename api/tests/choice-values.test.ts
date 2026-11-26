import express from 'express';
import request from 'supertest';
import type { Pool } from 'pg';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { suggestChoices, normalizeChoice, validChoice } from '../src/services/choice-values';
import { featureContractsRouter } from '../src/routes/feature-contracts';
import { identify } from '../src/core/security';
import { catalog } from '../src/services/datasets';

vi.mock('../src/core/security', async original => ({...await original<typeof import('../src/core/security')>(), identify: vi.fn()}));
beforeEach(() => {
  vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', 'TEST');
  vi.mocked(identify).mockResolvedValue({id: 'supplier', role: 'supplier', sessionId: 'test', token: ''});
});

describe('CAT-02 matching', () => {
  it('ranks exact and prefix matches before spelling matches', () => {
    expect(suggestChoices('Mat', ['Matt', 'Matte', 'Mat', 'Cat'])).toEqual(['Mat', 'Matt', 'Matte', 'Cat']);
    expect(suggestChoices('Panasonik', ['Panasonic', 'Generic'])).toEqual(['Panasonic']);
    expect(suggestChoices('Mta te', ['Matte'])).toEqual(['Matte']);
  });
  it('deduplicates case, whitespace and Unicode equivalents without silently correcting text', () => {
    expect(suggestChoices('  ＭＡＴ ', ['Matte', ' matte ', 'MATTE', 'Matt'])).toEqual(['Matt', 'Matte']);
    expect(normalizeChoice('  Dark   Blue ')).toBe('Dark Blue');
    expect(suggestChoices('zzzzzzzz', ['Matte'])).toEqual([]);
    expect(suggestChoices('12', ['13', '12 mm'])).toEqual(['12 mm']);
    expect(suggestChoices('', Array.from({length: 30}, (_, i) => `Value ${i}`))).toHaveLength(10);
  });
  it('rejects blank, control and oversized values', () => {
    for (const value of [' ', 'a\nb', 'a'.repeat(51)]) expect(() => validChoice(value)).toThrow();
  });
});

function fixture(type = 'choice') {
  const values = ['Satin'];
  const query = vi.fn(async (sql: string, params?: any[]) => {
    if (sql.includes('clock_timestamp() as now')) return {rows: [{now: new Date()}], rowCount: 1};
    if (sql.includes('select distinct p.brand')) return {rows: [{brand: 'Panasonic'}], rowCount: 1};
    if (sql.includes('from canvas_private.catalog_rules')) return {rows: [{item_type: 'Paint', required_specs: [], allowed_specs: ['Finish'], field_rules: {Finish: {type, values: ['Matte']}, $countryOfOrigin: {values: ['Philippines']}}}], rowCount: 1};
    if (sql.includes('select value from canvas_private.specification_values')) return {rows: values.map(value => ({value})), rowCount: values.length};
    if (sql.includes('insert into canvas_private.specification_values')) values.push(params![5]);
    if (sql.includes('select sequence,hash')) return {rows: [{sequence: '0', hash: '0'.repeat(64)}], rowCount: 1};
    return {rows: [], rowCount: 1};
  });
  const pool = {query, connect: async () => ({query, release: vi.fn()})} as unknown as Pool;
  const app = express();
  app.use(express.json(), featureContractsRouter(pool));
  app.use((error: any, _req: any, res: any, _next: any) => res.status(error.status ?? 500).json({error: error.code ?? error.message}));
  return {app, pool, query, values};
}
const scope = {category: 'Paints', itemType: 'Paint', key: 'Finish'};
describe('CAT-02 API and save validation', () => {
  it('suggests brands and combines predefined and shared specification values', async () => {
    const {app} = fixture();
    expect((await request(app).get('/supplier/brands/suggestions').query({q: 'Panasonik'})).body.items).toEqual(['Panasonic']);
    expect((await request(app).get('/supplier/specification-values/suggestions').query({...scope, q: 'Mtte'})).body.items).toEqual(['Matte']);
    expect((await request(app).get('/supplier/specification-values/suggestions').query({...scope, q: 'Sat'})).body.items).toEqual(['Satin']);
  });
  it('returns canonical equivalents and only registers a new scoped value once', async () => {
    const {app, values, query} = fixture();
    const add = (value: string) => request(app).post('/supplier/specification-values').send({...scope, value});
    expect((await add('  ＭＡＴＴＥ ')).body.value).toBe('Matte');
    expect((await add(' Dark   Blue ')).body.value).toBe('Dark Blue');
    expect((await add('dark blue')).body.value).toBe('Dark Blue');
    expect(values).toEqual(['Satin', 'Dark Blue']);
    expect(query.mock.calls.filter(([sql]) => sql.includes('insert into canvas_private.specification_values'))).toHaveLength(1);
    expect(query.mock.calls.some(([sql]) => sql.includes('pg_advisory_xact_lock'))).toBe(true);
  });
  it('rejects choice requests for numeric and fixed enum fields', async () => {
    for (const type of ['number', 'enum']) {
      const {app} = fixture(type);
      expect((await request(app).post('/supplier/specification-values').send({...scope, value: 'Invented'})).status).toBe(422);
    }
  });
  it('denies buyer access and missing dataset configuration', async () => {
    const {app} = fixture();
    vi.mocked(identify).mockResolvedValue({id: 'buyer', role: 'buyer', sessionId: 'test', token: ''});
    expect((await request(app).get('/supplier/brands/suggestions')).status).toBe(403);
    expect((await request(app).get('/supplier/specification-values/suggestions').query(scope)).status).toBe(403);
    vi.mocked(identify).mockResolvedValue({id: 'supplier', role: 'supplier', sessionId: 'test', token: ''});
    vi.stubEnv('CANVAS_CATALOG_DATASET_VERSION', '');
    expect((await request(app).get('/supplier/specification-values/suggestions').query(scope)).status).toBe(503);
  });
  it('canonicalizes saved choices and rejects unregistered values', async () => {
    const {pool} = fixture();
    const product = {category: 'Paints', itemType: 'Paint', saleUnit: 'can', countryOfOrigin: 'Philippines', specifications: {Finish: ' matte '}};
    await catalog(pool, product);
    expect(product.specifications.Finish).toBe('Matte');
    await expect(catalog(pool, {...product, specifications: {Finish: 'Unknown'}})).rejects.toThrow('Confirm the new specification');
  });
});
