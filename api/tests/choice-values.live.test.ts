/** Explicit development-only acceptance. All fixture writes and API saves roll back. */
import '../src/core/environment';
import express from 'express';
import request from 'supertest';
import type { Pool, PoolClient } from 'pg';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createPool } from '../src/core/db';
import { actorFor } from '../src/core/http';
import { featureContractsRouter } from '../src/routes/feature-contracts';
import { marketplaceRouter } from '../src/routes/marketplace';

vi.mock('../src/core/http', async original => ({...await original<typeof import('../src/core/http')>(), actorFor: vi.fn()}));
describe.skipIf(process.env.CANVAS_VERIFY_CHOICES !== 'canvas-dev')('CAT-02 real database acceptance', () => {
  let pool: Pool;
  let client: PoolClient;
  let input: Record<string, any>;
  let scope: {category: string; itemType: string; key: string};
  let createdId: string;
  const app = express();
  beforeAll(async () => {
    expect(new URL(process.env.SUPABASE_URL!).hostname).toBe('qxjmhxhavbjpgxuvolga.supabase.co');
    pool = createPool(); client = await pool.connect();
    await client.query('begin');
    const sample = (await client.query(`select p.*,s.supplier_id from public.product p join public.store s using(store_id)
      where p.status<>'removed' and s.province is not null and s.contact_number is not null
      and exists(select 1 from public.delivery_settings d where d.store_id=s.store_id) limit 1`)).rows[0];
    expect(sample).toBeTruthy();
    vi.mocked(actorFor).mockResolvedValue({id: sample.supplier_id, role: 'supplier', sessionId: 'cat02-fixture', token: ''});
    const definition = (await client.query(`select * from canvas_private.catalog_rules
      where dataset_version=$1 and category=$2 and item_type in ($3,'Other') order by (item_type=$3) desc limit 1`,
    [process.env.CANVAS_CATALOG_DATASET_VERSION, sample.category, sample.item_type])).rows[0];
    scope = {category: sample.category, itemType: definition.item_type, key: 'CAT02 Finish'};
    await client.query(`update canvas_private.catalog_rules set required_specs=$4,allowed_specs=$4,field_rules=$5
      where dataset_version=$1 and category=$2 and item_type=$3`,
    [process.env.CANVAS_CATALOG_DATASET_VERSION, sample.category, definition.item_type, [scope.key],
      {...definition.field_rules, [scope.key]: {type: 'choice', values: ['Matte']}}]);
    await client.query('update public.product set brand=$2 where product_id=$1', [sample.product_id, 'Panasonic']);
    const image = `supplier/${sample.supplier_id}/cat02-rollback-only.png`;
    await client.query("insert into canvas_private.uploads(owner_id,kind,bucket,path,mime,bytes) values($1,'product','catalog-images',$2,'image/png',8)", [sample.supplier_id, image]);
    input = {name: 'CAT02 rollback-only product', brand: '  panasonic ', category: sample.category, itemType: sample.item_type,
      specifications: {[scope.key]: 'Matte'}, saleUnit: sample.sale_unit,
      countryOfOrigin: definition.field_rules.$countryOfOrigin.values[0], piecesPerPack: 1,
      description: 'Temporary CAT02 acceptance fixture.', imagePaths: [image], pricePerPack: '100.00', stock: 0, maxDeliverableQty: 0};
    const query = async (sql: string, values?: any[]) => {
      if (sql === 'BEGIN') return client.query('savepoint cat02_operation');
      if (sql === 'COMMIT') return client.query('release savepoint cat02_operation');
      if (sql === 'ROLLBACK') {await client.query('rollback to savepoint cat02_operation'); return client.query('release savepoint cat02_operation');}
      return client.query(sql, values);
    };
    const db = {query, connect: async () => ({query, release: () => {}})} as unknown as Pool;
    app.use(express.json(), featureContractsRouter(db), marketplaceRouter(db));
    app.use((error: any, _req: any, res: any, _next: any) => res.status(error.status ?? 500).json({error: error.code ?? error.message}));
  }, 60000);
  afterAll(async () => {if (client) {await client.query('rollback'); client.release();} await pool?.end();});
  it('returns typo suggestions from persisted brand and specification data', async () => {
    const brand = await request(app).get('/supplier/brands/suggestions').query({q: 'Panasonik'});
    expect(brand.status).toBe(200); expect(brand.body.items).toContain('Panasonic');
    const finish = await request(app).get('/supplier/specification-values/suggestions').query({...scope, q: 'Mtte'});
    expect(finish.status).toBe(200); expect(finish.body.items).toContain('Matte');
  }, 60000);
  it('adds a scoped new value and reuses case, width and whitespace equivalents', async () => {
    for (const value of [' CAT02   Satin ', 'ｃａｔ０２ satin']) {
      const response = await request(app).post('/supplier/specification-values').send({...scope, value});
      expect(response.status, JSON.stringify(response.body)).toBe(201);
      expect(response.body.value).toBe('CAT02 Satin');
    }
    const count = await client.query(`select count(*)::int as count from canvas_private.specification_values
      where dataset_version=$1 and category=$2 and item_type=$3 and spec_key=$4 and value=$5`,
    [process.env.CANVAS_CATALOG_DATASET_VERSION, scope.category, scope.itemType, scope.key, 'CAT02 Satin']);
    expect(count.rows[0].count).toBe(1);
  }, 60000);
  it('creates a product with canonical brand and confirmed specification', async () => {
    const response = await request(app).post('/supplier/products').send({...input, specifications: {[scope.key]: ' cat02 satin '}});
    expect(response.status, JSON.stringify(response.body)).toBe(201);
    expect(response.body.brand).toBe('Panasonic');
    expect(response.body.specifications[scope.key]).toBe('CAT02 Satin');
    createdId = response.body.product_id;
  }, 60000);
  it('edits through the same checks and rolls back an unregistered choice', async () => {
    expect(createdId).toBeTruthy();
    const response = await request(app).patch('/supplier/products/' + createdId)
      .send({brand: 'ＰＡＮＡＳＯＮＩＣ', specifications: {[scope.key]: ' matte '}});
    expect(response.status, JSON.stringify(response.body)).toBe(200);
    expect(response.body.brand).toBe('Panasonic'); expect(response.body.specifications[scope.key]).toBe('Matte');
    const invalid = await request(app).patch('/supplier/products/' + createdId).send({specifications: {[scope.key]: 'Unconfirmed fixture'}});
    expect(invalid.status).toBe(422); expect(invalid.body.error).toBe('SPECIFICATION_UNCONFIRMED');
    const stored = (await client.query('select specifications from public.product where product_id=$1', [createdId])).rows[0];
    expect(stored.specifications[scope.key]).toBe('Matte');
  }, 60000);
});
