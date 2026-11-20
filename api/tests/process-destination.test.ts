import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transformSync } from 'esbuild';
import { describe, expect, it } from 'vitest';

const module = {exports:{} as {orderProcessDestination:(role:'buyer'|'supplier',result:Record<string,unknown>,key:string)=>any}};
const source = transformSync(readFileSync(resolve('../mobile/src/utils/process-destination.ts'),'utf8'),{loader:'ts',format:'cjs'}).code;
new Function('module','exports',source)(module,module.exports);
const destination = module.exports.orderProcessDestination;
describe('return navigation after confirmed order actions',()=>{
  it.each(['accepted','ready_for_pickup','ready_for_delivery','out_for_delivery','awaiting_buyer_confirmation','completed','cancelled','declined'])('returns supplier %s to the matching Orders tab',status=>{
    expect(destination('supplier',{order_status:status},'request-one')).toMatchObject({pathname:'/(supplier)/(tabs)/dashboard',params:{status,refresh:'request-one'}});
  });
  it.each(['cancelled','completed','accepted'])('returns buyer %s to My orders',status=>{
    expect(destination('buyer',{order_status:status},'request-two')).toMatchObject({pathname:'/(buyer)/(tabs)/orders',params:{refresh:'request-two'}});
  });
  it.each([{actionApplied:false},{cashAccepted:false},{code:'DEADLINE_EXPIRED'}])('keeps rejected or expired actions on the current screen: %j',result=>{
    for (const role of ['buyer','supplier'] as const) expect(destination(role,{order_status:'accepted',...result},'key')).toBeNull();
  });
  it('handles a successful non-status update without trapping the supplier on the form',()=>{
    expect(destination('supplier',{},'key')).toMatchObject({pathname:'/(supplier)/(tabs)/dashboard',params:{status:'all'}});
  });
});
