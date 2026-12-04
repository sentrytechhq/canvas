import "../src/core/environment";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { z } from "zod";
import { createPool, transaction } from "../src/core/db";
import { catalog } from "../src/services/datasets";
import { inspectFile, upload } from "../src/services/files";
import { authClient } from "../src/core/security";
import { audit } from "../src/core/audit";

const root = resolve(__dirname, "../data/sample-import/builderhunt");
const input = z.object({
 supplier_email: z.literal("ssentrytester02seller@gmail.com"),
 supplier_id: z.literal("f1bd9dd8-8754-4e94-81a7-9d7fcf25789a"),
 store_id: z.literal("2abd8f71-c499-471c-aef8-d45ce280998c"),
 products: z.array(z.object({
  external_id: z.string().regex(/^CVS-002-\d{3}$/),
  product_id: z.uuid(), store_id: z.uuid(), name: z.string().min(3).max(150),
  category: z.string().min(1).max(50), item_type: z.string().min(1).max(50),
  specifications: z.record(z.string(), z.union([z.string(),z.number(),z.boolean()])),
  sale_unit: z.string().min(1).max(30), brand: z.string().min(1).max(50),
  country_of_origin: z.string().min(1).max(56), pieces_per_pack: z.number().int().min(1).max(10000),
  description: z.string().min(10).max(2000), price_per_pack: z.string().regex(/^\d+(\.\d{1,2})?$/),
  stock: z.number().int().min(0).max(100000), max_deliverable_qty: z.number().int().min(0).max(100000),
  source_image_path: z.string(), status: z.enum(["active","inactive"])
 })).length(50)
}).parse(JSON.parse(readFileSync(resolve(root,"products.prepared.json"),"utf8")));
type Uploaded = {bucket:string;path:string;mime:string;bytes:number;sha256:string};
const checkpointPath=resolve(root,"upload-checkpoint.json");
const checkpoint: Record<string,Uploaded> = existsSync(checkpointPath) ? JSON.parse(readFileSync(checkpointPath,"utf8")) : {};
const hash=(b:Buffer)=>createHash("sha256").update(b).digest("hex");
const apply=process.argv.includes("--apply-canvas-dev");
if(process.argv.slice(2).some(x=>x!=="--apply-canvas-dev"))throw Error("Unknown argument.");
if(new URL(process.env.SUPABASE_URL!).hostname!=="qxjmhxhavbjpgxuvolga.supabase.co")throw Error("canvas-dev required.");
const dbUrl=new URL(process.env.DATABASE_URL!);
if(!dbUrl.hostname.includes("qxjmhxhavbjpgxuvolga")&&!decodeURIComponent(dbUrl.username).endsWith(".qxjmhxhavbjpgxuvolga"))throw Error("canvas-dev database required.");
process.env.CANVAS_CATALOG_DATASET_VERSION="canvas-product-catalog-20261120-v2";
const pool=createPool();
async function main(){
 if(new Set(input.products.map(p=>p.product_id)).size!==50||new Set(input.products.map(p=>p.external_id)).size!==50)throw Error("Duplicate IDs.");
 const store=(await pool.query("select s.store_id,s.supplier_id,s.is_published from public.store s join auth.users u on u.id=s.supplier_id where s.store_id=$1 and s.supplier_id=$2 and lower(u.email)=lower($3)",[input.store_id,input.supplier_id,input.supplier_email])).rows[0];
 if(!store?.is_published)throw Error("Published store ownership mismatch.");
 const existing=(await pool.query("select product_id,name,store_id from public.product where store_id=$1 or product_id=any($2::uuid[])",[input.store_id,input.products.map(p=>p.product_id)])).rows;
 for(const row of existing){
  const source=input.products.find(p=>p.product_id===row.product_id);
  if(!source&&input.products.some(p=>p.name.toLowerCase()===String(row.name).toLowerCase()))throw Error("Existing product name conflict.");
  if(source&&(!checkpoint[source.external_id]||row.store_id!==input.store_id))throw Error("Existing product ID without import checkpoint.");
 }
 for(const p of input.products){
  if(p.store_id!==input.store_id||p.max_deliverable_qty>p.stock||Number(p.price_per_pack)<=0)throw Error("Invalid product values.");
  const path=resolve(root,p.source_image_path);
  if(!path.startsWith(root+sep))throw Error("Image path outside import.");
  inspectFile(readFileSync(path),"product");
  await catalog(pool,{category:p.category,itemType:p.item_type,specifications:p.specifications,saleUnit:p.sale_unit,countryOfOrigin:p.country_of_origin});
 }
 console.log(JSON.stringify({phase:"preflight",products:50,existingProducts:existing.length,published:true,apply}));
 if(!apply)return;
 const storage=authClient();
 let uploaded=0;
 for(const p of input.products){
  const bytes=readFileSync(resolve(root,p.source_image_path)), sha256=hash(bytes);
  let f=checkpoint[p.external_id];
  if(f){
   if(f.sha256!==sha256||!f.path.startsWith("supplier/"+input.supplier_id+"/"))throw Error("Checkpoint mismatch.");
   const remote=await storage.storage.from(f.bucket).download(f.path);
   if(remote.error||hash(Buffer.from(await remote.data!.arrayBuffer()))!==sha256)throw Error("Uploaded image verification failed.");
  }else{
   f={...await upload(bytes,"product","supplier/"+input.supplier_id),sha256};
   checkpoint[p.external_id]=f;
   writeFileSync(checkpointPath,JSON.stringify(checkpoint,null,2)+"\n");
  }
  uploaded++;
  if(uploaded%10===0)console.log(JSON.stringify({phase:"images",verified:uploaded}));
 }
 const rows=input.products.map(({external_id,source_image_path,...p})=>({...p,image_paths:[checkpoint[external_id].path]}));
 const uploadedRows=input.products.map(p=>({owner_id:input.supplier_id,kind:"product",...checkpoint[p.external_id]}));
 const columns="product_id uuid,store_id uuid,name text,category text,item_type text,specifications jsonb,sale_unit text,brand text,country_of_origin text,pieces_per_pack integer,description text,price_per_pack numeric,stock integer,max_deliverable_qty integer,status text,image_paths text[]";
 const fields=columns.split(",").map(x=>x.split(" ")[0]).join(",");
 await transaction(pool,async c=>{
  await c.query("select pg_advisory_xact_lock(hashtext($1))",["sample-import:"+input.store_id]);
  const owned=(await c.query("select 1 from public.store where store_id=$1 and supplier_id=$2 and is_published=true for share",[input.store_id,input.supplier_id])).rowCount;
  if(!owned)throw Error("Store ownership changed.");
  const conflicts=await c.query("select product_id from public.product where store_id=$1 and lower(name)=any($2::text[]) and not(product_id=any($3::uuid[]))",[input.store_id,input.products.map(p=>p.name.toLowerCase()),input.products.map(p=>p.product_id)]);
  if(conflicts.rowCount)throw Error("Concurrent duplicate products.");
  await c.query("insert into canvas_private.uploads(owner_id,kind,bucket,path,mime,bytes) select owner_id,kind,bucket,path,mime,bytes from jsonb_to_recordset($1::jsonb) as r(owner_id uuid,kind text,bucket text,path text,mime text,bytes integer) on conflict(path) do nothing",[JSON.stringify(uploadedRows)]);
  for(const f of uploadedRows){
   const own=await c.query("select 1 from canvas_private.uploads where path=$1 and owner_id=$2 and kind='product'",[f.path,input.supplier_id]);
   if(!own.rowCount)throw Error("Image owner mismatch.");
  }
  const added=await c.query("insert into public.product("+fields+") select "+fields+" from jsonb_to_recordset($1::jsonb) as r("+columns+") on conflict(product_id) do nothing returning product_id",[JSON.stringify(rows)]);
  await audit(c,{actor:input.supplier_id,action:"sample_products_imported",storeId:input.store_id,count:added.rowCount,source:"BuilderHunt CVS-002 approved sample"});
 });
 const actual=(await pool.query("select "+fields+" from public.product where product_id=any($1::uuid[])",[input.products.map(p=>p.product_id)])).rows;
 if(actual.length!==50)throw Error("Imported count mismatch.");
 for(const expected of rows){
  const found=actual.find(p=>p.product_id===expected.product_id)!;
  for(const key of Object.keys(expected)){
   const a=found[key], b=expected[key as keyof typeof expected];
   if(key==="price_per_pack"?Number(a)!==Number(b):JSON.stringify(a)!==JSON.stringify(b))throw Error("Record verification mismatch: "+expected.product_id+" "+key);
  }
 }
 for(const p of input.products){
  const f=checkpoint[p.external_id], original=readFileSync(resolve(root,p.source_image_path));
  const remote=await storage.storage.from(f.bucket).download(f.path);
  if(remote.error||hash(Buffer.from(await remote.data!.arrayBuffer()))!==hash(original))throw Error("Final image verification failed.");
 }
 const summary=(await pool.query("select count(*)::int as store_products,count(*) filter(where status='active')::int as active_products from public.product where store_id=$1",[input.store_id])).rows[0];
 const report={completedAt:new Date().toISOString(),storeId:input.store_id,supplierEmail:input.supplier_email,importedProducts:50,verifiedImages:50,...summary};
 writeFileSync(resolve(root,"import-result.json"),JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify({phase:"complete",...report}));
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>pool.end());
