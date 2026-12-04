/** Opt-in read-only checks of imported data and real route handlers.
 * Auth is supplied by the test harness; this does not test a device login/session.
 */
import '../src/core/environment';
import { it, vi, expect } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import type { Pool } from 'pg';
import type { Router, Request, Response } from 'express';
vi.mock('../src/core/http', async importOriginal => {
  const original = await importOriginal<typeof import('../src/core/http')>();
  return {...original, actorFor: vi.fn(async (_pool, _req, role) => ({
    id: role === 'supplier' ? 'f1bd9dd8-8754-4e94-81a7-9d7fcf25789a' : '10000000-0000-4000-8000-000000000001',
    role: role ?? 'supplier', sessionId: 'test-harness-only', token: '',
  }))};
});
import { createPool } from '../src/core/db';
import { marketplaceRouter } from '../src/routes/marketplace';
import { featureContractsRouter } from '../src/routes/feature-contracts';
import { catalog } from '../src/services/datasets';
import { contractAliases } from '../src/routes/aliases';

it.skipIf(process.env.CANVAS_RUN_BUILDERHUNT_4C !== 'canvas-dev')('checks BuilderHunt live data without changing business records', async () => {
  assert.equal(new URL(process.env.SUPABASE_URL!).hostname, 'qxjmhxhavbjpgxuvolga.supabase.co');
  const root = resolve(__dirname, '../data/sample-import/builderhunt');
  const source = JSON.parse(readFileSync(resolve(root, 'products.prepared.json'), 'utf8'));
  const mobileModule = resolve(__dirname, '../../mobile/src/features/catalog/live-catalog.ts');
  const {catalogProduct} = await import(mobileModule);
  const checks: {name: string; status: string; detail?: unknown}[] = [];
  const pool = createPool();
  const client = await pool.connect();
  const db = {query: client.query.bind(client)} as unknown as Pool;
  const router = marketplaceRouter(db), definitions = featureContractsRouter(db);
  async function invoke(r: Router, path: string, query: Record<string,string> = {}, params: Record<string,string> = {}): Promise<any> {
    const layer = r.stack.find((item: any) => item.route?.path === path && item.route.methods.get);
    assert.ok(layer, path);
    return new Promise((resolve, reject) => layer.route!.stack[0].handle(
      {method:'GET',query,params,headers:{}} as unknown as Request,
      {json:resolve} as unknown as Response, reject));
  }
  async function check(name: string, fn: () => Promise<unknown>) {
    try { const detail = await fn(); checks.push({name,status:'passed',detail}); }
    catch (e) { checks.push({name,status:'failed',detail:e instanceof Error ? e.message : String(e)}); }
  }
  const all = () => invoke(router, '/buyer/products', {storeId:source.store_id,limit:'100'});
  try {
    await client.query('begin transaction isolation level repeatable read read only');
    await check('Installed active catalog validates all 50 products', async () => {
      const d = await invoke(definitions,'/catalog/definitions');
      assert.equal(d.version,'canvas-product-catalog-20261120-v2'); assert.equal(d.items.length,199);
      for (const p of source.products) await catalog(db,{category:p.category,itemType:p.item_type,specifications:p.specifications,saleUnit:p.sale_unit,countryOfOrigin:p.country_of_origin});
      return {version:d.version,definitions:d.items.length};
    });
    await check('Supplier list contains all 50 with four inactive', async () => {
      const page = await invoke(router,'/supplier/products');
      assert.equal(page.items.length,50); assert.equal(page.items.filter((p:any)=>p.status==='inactive').length,4);
      assert.ok(page.items.every((p:any)=>p.store_id===source.store_id));
      return {total:50,active:46,inactive:4};
    });
    await check('Buyer sees exactly the 46 approved active products', async () => {
      const page=await all(); assert.equal(page.items.length,46); assert.equal(page.nextCursor,null);
      assert.deepEqual(page.items.map((p:any)=>p.product_id).sort(),source.products.filter((p:any)=>p.status==='active').map((p:any)=>p.product_id).sort());
      return {visible:46,synonymVersion:page.synonymDataset};
    });
    await check('All active detail responses and mobile mappings preserve imported values', async () => {
      for(const p of source.products.filter((p:any)=>p.status==='active')) {
        const d=await invoke(router,'/buyer/products/:id',{}, {id:p.product_id});
        for(const k of ['name','description','sale_unit','stock','brand','item_type','country_of_origin']) assert.equal(d[k],p[k],p.external_id+' '+k);
        assert.equal(Number(d.price_per_pack),Number(p.price_per_pack)); assert.equal(d.max_deliverable_qty,p.max_deliverable_qty);
        const view=catalogProduct(d); assert.equal(view.price,Number(p.price_per_pack));assert.equal(view.stock,p.stock);assert.equal(view.unit,p.sale_unit);assert.equal(view.imageUrls?.length,1);
        assert.ok(!/lorem|Kingâ/.test(d.description+d.name));
      }
      return {detailsChecked:46};
    });
    await check('Inactive details remain unavailable to buyers', async () => {
      for(const p of source.products.filter((p:any)=>p.status==='inactive')) await assert.rejects(invoke(router,'/buyer/products/:id',{}, {id:p.product_id}),{message:'Product unavailable.'});
      return {hidden:4};
    });
    await check('Store details provide hours and fulfillment', async () => {
      const d=await invoke(router,'/buyer/stores/:id',{}, {id:source.store_id});
      assert.equal(d.store_name,'BuilderHunt Materials Inc.'); assert.equal(d.hours.length,7);
      assert.ok(d.hours.every((h:any)=>h.day_of_week!==undefined)); assert.ok(d.fulfillment.offers_delivery||d.fulfillment.offers_pickup);
      return {hours:7,fulfillment:d.fulfillment};
    });
    await check('Exact product search returns the expected product', async () => {
      const p=source.products.find((p:any)=>p.external_id==='CVS-002-001');
      const page=await invoke(router,'/buyer/products',{storeId:source.store_id,q:p.name,limit:'100'});
      assert.equal(page.items[0]?.product_id,p.product_id); return {matches:page.items.length};
    });
    await check('Typo-tolerant search finds the door closer', async () => {
      const page=await invoke(router,'/buyer/products',{storeId:source.store_id,q:'Hafele Door Closer 489.30.00l',limit:'100'});
      assert.ok(page.items.some((p:any)=>p.name==='Hafele Door Closer 489.30.001'));return {matches:page.items.length};
    });
    await check('Supplier-name search finds all 46 active listings', async () => {
      const page=await invoke(router,'/buyer/products',{storeId:source.store_id,q:'BuilderHunt',limit:'100'}); assert.equal(page.items.length,46);
    });
    await check('Full, partial, case-insensitive and mistyped store names work through the mobile route alias', async () => {
      for(const [query, storeId] of [
        ['BuilderHunt Materials Inc.',source.store_id],
        ['Builder',source.store_id],
        ['  BUILDERHUNT  ',source.store_id],
        ['BuilderHnt',source.store_id],
        ['Northline Construction Building Materials Inc.','c7520e67-30ff-4995-9213-cc68dfdc4aa4'],
        ['Northl','c7520e67-30ff-4995-9213-cc68dfdc4aa4'],
      ]) {
        const req={method:'GET',url:'/catalog/products?q='+encodeURIComponent(query)+'&limit=100'} as Request;
        contractAliases(req,{} as Response,()=>{});
        const parsed=new URL(req.url,'http://localhost');
        assert.equal(parsed.pathname,'/buyer/products');
        const page=await invoke(router,parsed.pathname,Object.fromEntries(parsed.searchParams));
        const expected=(await db.query("select product_id from public.product where store_id=$1 and status in ('active','out_of_stock')",[storeId])).rows.map(p=>p.product_id).sort();
        assert.ok(expected.length>0);
        assert.deepEqual(page.items.filter((p:any)=>p.store_id===storeId).map((p:any)=>p.product_id).sort(),expected,query);
        assert.ok(page.items.every((p:any)=>p.status!=='inactive'));
      }
      const empty=await invoke(router,'/buyer/products',{q:'zzqvxxnonexistentstorezz',limit:'100'});
      assert.equal(empty.items.length,0);
      return {queries:6,alias:'/catalog/products',unmatchedQueryEmpty:true};
    });
    await check('Category and brand filters return exact matching sets', async () => {
      for(const category of [...new Set(source.products.map((p:any)=>p.category))]) {
        const page=await invoke(router,'/buyer/products',{storeId:source.store_id,category:String(category),limit:'100'});
        assert.equal(page.items.length,source.products.filter((p:any)=>p.status==='active'&&p.category===category).length);
      }
      const page=await invoke(router,'/buyer/products',{storeId:source.store_id,brands:'["Hafele"]',limit:'100'});
      assert.equal(page.items.length,source.products.filter((p:any)=>p.status==='active'&&p.brand==='Hafele').length);
      return {categories:11};
    });
    await check('Price filters and ascending/descending sorts work', async () => {
      for(const sort of ['price_asc','price_desc']) {
        const page=await invoke(router,'/buyer/products',{storeId:source.store_id,minPrice:'1000',maxPrice:'10000',sort,limit:'100'});
        const prices=page.items.map((p:any)=>Number(p.price_per_pack));
        assert.equal(prices.length,source.products.filter((p:any)=>p.status==='active'&&Number(p.price_per_pack)>=1000&&Number(p.price_per_pack)<=10000).length);
        assert.deepEqual(prices,[...prices].sort((a,b)=>sort==='price_asc'?a-b:b-a));
      }
    });
    await check('Pagination returns all 46 exactly once', async () => {
      let cursor:string|undefined; const ids:string[]=[];
      do {const page=await invoke(router,'/buyer/products',{storeId:source.store_id,limit:'10',sort:'name',...(cursor?{cursor}:{})});ids.push(...page.items.map((p:any)=>p.product_id));cursor=page.nextCursor;}while(cursor&&ids.length<100);
      assert.equal(ids.length,46);assert.equal(new Set(ids).size,46);
    });
    await check('Shop options expose BuilderHunt categories and brands', async () => {
      const options=await invoke(router,'/buyer/shop-options');
      for(const p of source.products.filter((p:any)=>p.status==='active')) {assert.ok(options.categories.includes(p.category));assert.ok(options.brands.some((b:any)=>b.name===p.brand));}
    });
    await check('Approved combined synonyms are installed and find BuilderHunt products', async () => {
      assert.equal(process.env.CANVAS_SYNONYM_DATASET_VERSION,'canvas-search-synonyms-v2');
      const expected=JSON.parse(readFileSync(resolve(__dirname,'../data/reference/CANVAS_Search_Synonyms_v2.json'),'utf8'));
      const installed=await db.query('select term,synonyms from canvas_private.search_synonyms where dataset_version=$1 order by term',[expected.version]);
      assert.equal(installed.rows.length,expected.rows.length);
      for(const mapping of expected.rows) assert.deepEqual(installed.rows.find((row:any)=>row.term===mapping.term)?.synonyms,mapping.synonyms);
      for(const q of ['pinto','pintuan','bintana','doorknob','doorcloser','doorstopper']) {
        const page=await invoke(router,'/buyer/products',{storeId:source.store_id,q,limit:'100'});
        assert.equal(page.synonymDataset,expected.version);
        assert.ok(page.items.length>0,q+' should find BuilderHunt products');
      }
      return {version:expected.version,terms:installed.rows.length,queries:6};
    });
    await check('All 50 public image URLs return original image bytes', async () => {
      const checkpoint=JSON.parse(readFileSync(resolve(root,'upload-checkpoint.json'),'utf8'));
      for(let i=0;i<source.products.length;i+=5) await Promise.all(source.products.slice(i,i+5).map(async (p:any)=>{
        const f=checkpoint[p.external_id];
        const response=await fetch(process.env.SUPABASE_URL+'/storage/v1/object/public/'+f.bucket+'/'+f.path,{signal:AbortSignal.timeout(15000)});
        assert.equal(response.status,200,p.external_id); assert.match(response.headers.get('content-type')??'',/^image\//);
        assert.equal(createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex'),f.sha256,p.external_id);
      })); return {verified:50};
    });
  } finally {
    await client.query('rollback'); client.release();await pool.end();
    writeFileSync(resolve(root,'verification-4c.json'),JSON.stringify({checkedAt:new Date().toISOString(),scope:'Read-only real database and route handlers; test-supplied identity. Device login and visual acceptance pending.',checks},null,2)+'\n');
  }
  console.log(JSON.stringify(checks));
  expect(checks.filter(c=>c.status==='failed')).toEqual([]);
},180000);
