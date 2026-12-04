import "../src/core/environment";
import express from "express";
import request from "supertest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createPool } from "../src/core/db";
import { identify, authClient } from "../src/core/security";
import { marketplaceRouter } from "../src/routes/marketplace";
import { featureContractsRouter } from "../src/routes/feature-contracts";
import { contractAliases } from "../src/routes/aliases";
let catalogProduct: (row: any) => any;
vi.mock("../src/core/security", async original => ({
 ...await original<typeof import("../src/core/security")>(), identify: vi.fn(),
}));
const enabled=process.env.CANVAS_VERIFY_NORTHLINE==="canvas-dev";
describe.skipIf(!enabled)("Northline read-only verification (auth stub; real database and storage)",()=>{
 const pool=createPool();
 const prepared=JSON.parse(readFileSync(resolve(__dirname,"../data/sample-import/northline/products.prepared.json"),"utf8"));
 const checkpoint=JSON.parse(readFileSync(resolve(__dirname,"../data/sample-import/northline/upload-checkpoint.json"),"utf8"));
 const app=express();
 app.use(contractAliases,marketplaceRouter(pool),featureContractsRouter(pool));
 app.use((err:any,_req:any,res:any,_next:any)=>res.status(err.status??500).json({error:err.message}));
 let supplier:any[], buyer:any[];
 beforeAll(async ()=>{
  ({catalogProduct}=await import(resolve(__dirname,"../../mobile/src/features/catalog/live-catalog.ts")));
  expect(new URL(process.env.SUPABASE_URL!).hostname).toBe("qxjmhxhavbjpgxuvolga.supabase.co");
  vi.mocked(identify).mockImplementation(async (_pool,authorization)=>{
   const supplier=authorization==="Bearer supplier-check";
   return {id:supplier?prepared.supplier_id:"10000000-0000-4000-8000-000000000001",role:supplier?"supplier":"buyer",sessionId:"readonly-check",token:""};
  });
 });
 afterAll(()=>pool.end());
 it("returns all 50 supplier products with import values and owned image records",async()=>{
  const r=await request(app).get("/supplier/products").set("Authorization","Bearer supplier-check");
  expect(r.status).toBe(200);supplier=r.body.items;expect(supplier).toHaveLength(50);
  for(const p of prepared.products){
   const found=supplier.find(x=>x.product_id===p.product_id);
   expect(found).toBeDefined();
   for(const k of ["name","category","item_type","sale_unit","stock","max_deliverable_qty","pieces_per_pack","brand","description","country_of_origin","specifications"])expect(found[k]).toEqual(p[k]);
   expect(Number(found.price_per_pack)).toBe(Number(p.price_per_pack));
   expect(found.image_paths).toEqual([checkpoint[p.external_id].path]);
  }
  const files=await pool.query("select count(*)::int as n from public.product p join canvas_private.uploads u on u.path=p.image_paths[1] and u.owner_id=$2 and u.kind='product' where p.store_id=$1",[prepared.store_id,prepared.supplier_id]);
  expect(files.rows[0].n).toBe(50);
 },120000);
 it("exposes Northline and all 50 products through the buyer store aliases",async()=>{
  const store=await request(app).get("/catalog/stores/"+prepared.store_id);
  expect(store.status).toBe(200);expect(store.body.store_name).toBe("Northline Construction Building Materials Inc.");
  const r=await request(app).get("/catalog/stores/"+prepared.store_id+"/products?limit=100");
  expect(r.status).toBe(200);buyer=r.body.items;expect(buyer).toHaveLength(50);expect(r.body.nextCursor).toBeNull();
 },120000);
 it("returns product details with correct buyer display mapping",async()=>{
  for(const row of buyer){
   const mapped=catalogProduct(row);const p=prepared.products.find((x:any)=>x.product_id===mapped.id);
   expect(mapped.price).toBe(Number(p.price_per_pack));expect(mapped.stock).toBe(p.stock);expect(mapped.unit).toBe(p.sale_unit);expect(mapped.imageUrls).toHaveLength(1);
  }
  const r=await request(app).get("/catalog/products/"+prepared.products[0].product_id);
  expect(r.status).toBe(200);expect(r.body.product_id).toBe(prepared.products[0].product_id);
  expect(r.body.max_deliverable_qty).toBe(prepared.products[0].max_deliverable_qty);
 },120000);
 it("activates approved synonym searches against Northline",async()=>{
  const results: Record<string,number> = {};
  for(const [q,name] of [['semento','Holcim Excel Cement'],['simento','Holcim Excel Cement'],['buhangin','Bistay Sand'],['graba','Sand and Gravel'],['rebar','Reinforcing Bar'],['pintura','Rain or Shine Elastomeric Paint'],['masilya','ABC Gypsum Putty'],['pandikit','Holcim Tile Adhesive'],['safetyvest','BW GARTERIZED SAFETY VEST'],['gypsumboard','Gypsum board']]){
   const r=await request(app).get('/catalog/products').query({q,storeId:prepared.store_id,limit:100});
   expect(r.status,JSON.stringify(r.body.error)).toBe(200);expect(r.body.synonymDataset).toBe('canvas-search-synonyms-v2');
   results[q]=r.body.items.length;
   expect.soft(r.body.items.some((p:any)=>p.name===name),q+' should find '+name).toBe(true);
  }
  console.log('SYNONYM_RESULTS',JSON.stringify(results));
 },120000);
 it("preserves mixed-query restrictions, normalization and empty synonym results",async()=>{
  for(const q of ['semento holcim','SEMENTO, HOLCIM!','ＳＥＭＥＮＴＯ holcim']){
   const r=await request(app).get('/catalog/products').query({q,storeId:prepared.store_id,limit:100});
   expect(r.status).toBe(200);expect(r.body.items.some((p:any)=>p.name==='Holcim Excel Cement')).toBe(true);
   expect(r.body.items.every((p:any)=>p.name.toLowerCase().includes('holcim'))).toBe(true);
  }
  for(const q of ['hardhat','semento nonexistentzzzz','nonexistentzzzz']){
   const r=await request(app).get('/catalog/products').query({q,storeId:prepared.store_id,limit:100});
   expect(r.status).toBe(200);expect(r.body.items,q).toHaveLength(0);
  }
  const one=await request(app).get('/catalog/products').query({q:'buhangin',category:'Sand and Aggregates',sort:'price_asc',storeId:prepared.store_id,limit:1});
  expect(one.status).toBe(200);expect(one.body.items).toHaveLength(1);expect(one.body.nextCursor).toBeTruthy();
  const two=await request(app).get('/catalog/products').query({q:'buhangin',category:'Sand and Aggregates',sort:'price_asc',storeId:prepared.store_id,limit:1,cursor:one.body.nextCursor});
  expect(two.status).toBe(200);expect(two.body.items).toHaveLength(1);
  expect(two.body.items[0].product_id).not.toBe(one.body.items[0].product_id);
  expect(Number(two.body.items[0].price_per_pack)).toBeGreaterThanOrEqual(Number(one.body.items[0].price_per_pack));
 },120000);
 it("supports exact and typo searches, category filters and price sorting",async()=>{
  for(const q of ["Holcim Excel Cement","Holcim Exel Cement"]){
   const r=await request(app).get("/catalog/products").query({q,storeId:prepared.store_id,limit:100});
   expect(r.status).toBe(200);expect(r.body.items.some((p:any)=>p.name==="Holcim Excel Cement")).toBe(true);
  }
  const filtered=await request(app).get("/catalog/products").query({storeId:prepared.store_id,category:"Boards and Panels",limit:100});
  expect(filtered.status).toBe(200);expect(filtered.body.items).toHaveLength(11);
  const sorted=await request(app).get("/catalog/products").query({storeId:prepared.store_id,sort:"price_asc",limit:100});
  expect(sorted.status).toBe(200);
  const prices=sorted.body.items.map((p:any)=>Number(p.price_per_pack));
  expect(prices).toEqual([...prices].sort((a:number,b:number)=>a-b));expect(prices[0]).toBe(65);expect(prices.at(-1)).toBe(5500);
 },120000);
 it("returns complete, nonduplicated cursor pages",async()=>{
  const first=await request(app).get("/catalog/products").query({storeId:prepared.store_id,limit:30});
  expect(first.status).toBe(200);expect(first.body.items).toHaveLength(30);
  const next=await request(app).get("/catalog/products").query({storeId:prepared.store_id,limit:30,cursor:first.body.nextCursor});
  expect(next.status).toBe(200);expect(next.body.items).toHaveLength(20);
  expect(new Set([...first.body.items,...next.body.items].map(p=>p.product_id)).size).toBe(50);
 },120000);
 it("serves all 50 buyer image URLs with original bytes",async()=>{
  const failures:string[]=[];
  for(let i=0;i<buyer.length;i+=5)await Promise.all(buyer.slice(i,i+5).map(async row=>{
   try{
    const response=await fetch(row.image_urls[0]);if(!response.ok)throw Error("HTTP "+response.status);
    const sha=createHash("sha256").update(Buffer.from(await response.arrayBuffer())).digest("hex");
    const p=prepared.products.find((p:any)=>p.product_id===row.product_id);
    if(sha!==checkpoint[p.external_id].sha256)throw Error("Image bytes differ");
   }catch(e){failures.push(row.name+": "+String(e))}
  }));
  expect(failures).toEqual([]);
 },120000);
 it("loads edit-form catalog definitions for all imported types, units and origins",async()=>{
  const r=await request(app).get("/catalog/definitions").set("Authorization","Bearer supplier-check");
  expect(r.status).toBe(200);
  for(const p of prepared.products){
   const d=r.body.items.find((d:any)=>d.category===p.category&&d.item_type===p.item_type);
   expect(d).toBeDefined();expect(d.sale_units).toContain(p.sale_unit);
   expect(d.field_rules.$countryOfOrigin.values).toContain(p.country_of_origin);
  }
  const signed=await authClient().storage.from("catalog-images").createSignedUrl(supplier[0].image_paths[0],60);
  expect(signed.error).toBeNull();
  const image=await fetch(signed.data!.signedUrl);expect(image.status).toBe(200);
 },120000);
});
