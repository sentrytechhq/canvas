import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {transformSync} from 'esbuild';
import {beforeEach,describe,expect,it,vi} from 'vitest';
import express from 'express';
import request from 'supertest';
import type {Pool} from 'pg';
import {commerceRouter} from '../src/routes/commerce';
import {identify} from '../src/core/security';
vi.mock('../src/core/security',async original=>({...await original<typeof import('../src/core/security')>(),identify:vi.fn()}));
const module={exports:{} as {moneyCents:(value:unknown)=>bigint|null;showMoney:(value:bigint|null)=>string;cashComputation:(due:string,cash:string,change:string)=>any}};
new Function('module','exports',transformSync(readFileSync(resolve('../mobile/src/utils/order-computation.ts'),'utf8'),{loader:'ts',format:'cjs'}).code)(module,module.exports);
const {moneyCents,showMoney,cashComputation}=module.exports;
describe('exact order and cash computations',()=>{
  it('calculates saved unit prices and exact totals without floating-point rounding',()=>{
    expect(moneyCents('350.00')!*2n).toBe(moneyCents('700.00'));
    expect(moneyCents('700.00')!+moneyCents('1075.00')!).toBe(moneyCents('1775.00'));
    expect(moneyCents('0.10')!+moneyCents('0.20')!).toBe(30n);
  });
  it('explains the screenshot shortage rather than treating gross cash as payment',()=>{
    const value=cashComputation('1775.00','1760.00','5.00');
    expect(value.net).toBe(175500n);expect(value.shortage).toBe(2000n);
    expect(value.valid).toBe(true); // Recording a shortage remains an allowed backend process.
    expect(value.message).toContain('₱20.00');expect(value.message).toContain('will not mark the order paid');
  });
  it.each([['1775','0'],['1780','5'],['2000','225']])('accepts exact retained payment for cash %s and change %s',(cash,change)=>{
    expect(cashComputation('1775.00',cash,change)).toMatchObject({valid:true,net:177500n,shortage:0n,excess:0n});
  });
  it('explains excess retained cash and the total required change',()=>{
    const value=cashComputation('1775.00','2000','200');
    expect(value.valid).toBe(false);expect(value.excess).toBe(2500n);expect(value.suggestedChange).toBe(22500n);
    expect(value.message).toContain('₱225.00');
  });
  it('rejects impossible change and invalid or incomplete values',()=>{
    expect(cashComputation('1775.00','10','11').valid).toBe(false);
    for(const amount of ['','1.','-1','1e3','1,000','NaN','0.001'])expect(cashComputation('1775.00',amount,'0').valid).toBe(false);
    expect(cashComputation('','2000','225').valid).toBe(false);
  });
  it('formats historical amounts exactly and never invents missing amounts',()=>{
    expect(moneyCents(null)).toBeNull();expect(showMoney(null)).toBe('Not recorded');
    expect(showMoney(moneyCents('99999999999999.99'))).toBe('₱99,999,999,999,999.99');
    expect(showMoney(-500n)).toBe('-₱5.00');
  });
});

const id='00000000-0000-4000-8000-000000000001';
beforeEach(()=>vi.mocked(identify).mockResolvedValue({id:'buyer-one',role:'buyer',token:'token',sessionId:'session'}));
function api(owned=true,recorded=true){
  const query=vi.fn(async(sql:string,_params?:unknown[])=>{
    if(sql.includes('where o.order_id=$1'))return {rows:owned ? [{order_id:id,order_number:'CNV-saved',buyer_id:'buyer-one',supplier_id:'supplier-one',order_status:'completed',payment_status:'paid',fulfillment_method:'pickup',total_amount:'1775.00',subtotal:'1775.00',delivery_fee:'0.00',server_now:new Date('2026-11-20T00:00:00Z')}] : []};
    if(sql.includes('from public.order_item'))return {rows:[{order_item_id:'line-one',product_name:'Saved item',quantity:2,price_per_pack:'350.00',line_total:'700.00'}]};
    if(sql.includes('from public.cash_collection'))return {rows:recorded ? [{cash_received:'2000.00',change_given:'225.00',collected_at:'2026-11-20T00:00:00Z'}] : []};
    return {rows:[]};
  });
  const app=express();app.use(commerceRouter({query} as unknown as Pool));app.use((error:any,_req:any,res:any,_next:any)=>res.status(error.status??500).json({code:error.code}));
  return {app,query};
}
describe('saved payment breakdown API ownership',()=>{
  it.each(['buyer','supplier'] as const)('returns saved prices and cash records to the owning %s',async role=>{
    vi.mocked(identify).mockResolvedValue({id:role+'-one',role,token:'token',sessionId:'session'});
    const {app,query}=api();const response=await request(app).get('/'+role+'/orders/'+id).expect(200);
    expect(response.body.cash_collection).toMatchObject({cash_received:'2000.00',change_given:'225.00'});
    expect(response.body.items[0].price_per_pack).toBe('350.00');
    expect(query.mock.calls.some(([sql])=>sql.includes('from public.product'))).toBe(false);
    expect(query.mock.calls[0][1]).toEqual([id,role+'-one']);
  });
  it('returns null for a missing historical cash record',async()=>{
    const {app}=api(true,false);const response=await request(app).get('/buyer/orders/'+id).expect(200);
    expect(response.body.cash_collection).toBeNull();
  });
  it('does not read cash details before checking order ownership',async()=>{
    const {app,query}=api(false);await request(app).get('/buyer/orders/'+id).expect(404);
    expect(query).toHaveBeenCalledTimes(1);
    await request(app).get('/supplier/orders/'+id).expect(403);expect(query).toHaveBeenCalledTimes(1);
  });
});

describe('shared buyer and supplier computation display',()=>{
  function views(){
    const rendered={exports:{} as {OrderItemsBreakdown:(props:any)=>any;OrderPaymentBreakdown:(props:any)=>any}};
    const source=transformSync(readFileSync(resolve('../mobile/src/features/order-computation.tsx'),'utf8'),{loader:'tsx',format:'cjs',jsx:'automatic'}).code;
    new Function('require','module','exports',source)((name:string)=>{
      if(name==='react/jsx-runtime')return {jsx:(type:any,props:any)=>({type,props}),jsxs:(type:any,props:any)=>({type,props})};
      if(name==='react-native')return {Text:'Text',View:'View',StyleSheet:{create:(value:any)=>value}};
      if(name.includes('components/canvas'))return Object.fromEntries(['Banner','Card','Divider','InfoRow','StatusChip'].map(key=>[key,key]));
      if(name.includes('constants/theme'))return {CanvasColors:{},CanvasType:{label:{},helper:{}}};
      return module.exports;
    },rendered,rendered.exports);
    return rendered.exports;
  }
  function nodes(tree:any):any[]{return !tree ? [] : Array.isArray(tree) ? tree.flatMap(nodes) : typeof tree==='object' ? [tree,...nodes(tree.props?.children)] : [tree];}
  const saved={total_amount:'1775.00',subtotal:'1775.00',delivery_fee:'0.00',fulfillment_method:'pickup',payment_status:'paid',cash_collection:{cash_received:'2000.00',change_given:'225.00'},items:[{order_item_id:'one',product_name:'Putty',quantity:2,price_per_pack:'350.00',line_total:'700.00'}]};
  it('renders unit price multiplication and conditional saved delivery fees',()=>{
    const {OrderItemsBreakdown}=views();
    const tree=nodes(OrderItemsBreakdown({order:saved}));
    expect(tree).toContain('2 × ₱350.00 = ₱700.00');
    expect(tree.find(node=>node?.props?.label==='Delivery fee (Pickup)').props.value).toBe('₱0.00');
    const delivered=nodes(OrderItemsBreakdown({order:{...saved,fulfillment_method:'delivery',delivery_fee:'150.00',total_amount:'1925.00'}}));
    expect(delivered.find(node=>node?.props?.label==='Delivery fee (Delivery)').props.value).toBe('₱150.00');
  });
  it('shows saved cash less change, zero paid balance and honest missing-record fallback',()=>{
    const {OrderPaymentBreakdown}=views();const tree=nodes(OrderPaymentBreakdown({order:saved}));
    expect(tree).toContain('₱2,000.00');
    expect(tree.find(node=>node?.props?.label==='Net payment').props.value).toBe('₱1,775.00');
    expect(tree.find(node=>node?.props?.label==='Remaining balance').props.value).toBe('₱0.00');
    const missing=nodes(OrderPaymentBreakdown({order:{...saved,cash_collection:null}}));
    expect(missing.find(node=>typeof node==='string' && node.includes('were not recorded'))).toBeTruthy();
    expect(missing.some(node=>node?.props?.label==='Cash received')).toBe(false);
  });
});
