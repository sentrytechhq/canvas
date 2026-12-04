import { beforeEach, describe, expect, it, vi } from 'vitest';
import express from 'express';
import request from 'supertest';
import type { Pool, PoolClient } from 'pg';
import { accountsRouter } from '../src/routes/accounts';
import { identify } from '../src/core/security';
import { notificationMessage, orderNotice, listNotifications, deadlineMessage } from '../src/services/notifications';
import { sweep } from '../src/workers/deadlines';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transformSync } from 'esbuild';

vi.mock('../src/core/security', async original => ({...await original<typeof import('../src/core/security')>(), identify: vi.fn()}));
const order = {order_id:'order-one',order_number:'CNV-001',buyer_id:'buyer-one',supplier_id:'supplier-one',recipient_name:'Test Buyer',store_name:'Northline',order_status:'accepted',fulfillment_method:'pickup'};
const actor = {id:'buyer-one',role:'buyer' as const,sessionId:'session',token:'token'};
beforeEach(()=>{vi.stubEnv('CANVAS_CODE_SECRET','notification-tests-secret');vi.mocked(identify).mockResolvedValue(actor);});
describe('event-specific plain notification messages',()=>{
  it.each(['awaiting_acceptance','accepted','declined','ready_for_pickup','ready_for_delivery','out_for_delivery','awaiting_buyer_confirmation','completed','cancelled'])('covers %s for both parties',status=>{
    for (const role of ['buyer','supplier'] as const) {
      const text = notificationMessage({...order,order_status:status},role,{type:'status_changed'});
      expect(text).toContain('CNV-001');expect(text).not.toContain('_');expect(text).not.toContain('—');
      expect(text).not.toContain('**');expect(text.length).toBeLessThanOrEqual(300);
      expect(text).toContain('Northline');expect(text).not.toContain('Test Buyer');
    }
  });
  it('distinguishes cancellation decisions even when status stays accepted',()=>{
    expect(notificationMessage(order,'buyer',{type:'cancellation_requested'})).toContain('request was submitted');
    expect(notificationMessage(order,'supplier',{type:'cancellation_requested'})).toContain('Respond within 24 hours');
    expect(notificationMessage(order,'buyer',{type:'cancellation_answered',answer:'decline'})).toContain('preparation continues');
    expect(notificationMessage({...order,order_status:'cancelled'},'buyer',{type:'cancellation_answered',answer:'accept'})).toContain('accepted your cancellation');
  });
  it('explains failed payments, first/second delivery failures, refusal and handover',()=>{
    expect(notificationMessage({...order,order_status:'ready_for_pickup'},'buyer',{type:'pickup_payment_short'})).toContain('still awaiting pickup');
    expect(notificationMessage({...order,order_status:'out_for_delivery'},'buyer',{type:'delivery_failed',reason:'payment_short'})).toContain('remaining delivery attempt');
    expect(notificationMessage({...order,order_status:'cancelled'},'supplier',{type:'delivery_failed',reason:'vehicle_problem'})).toContain('cancelled after the second');
    expect(notificationMessage(order,'buyer',{type:'delivery_refused'})).toContain('refusal was recorded');
    expect(notificationMessage(order,'buyer',{type:'cash_collected'})).toContain('pickup handover');
    expect(notificationMessage({...order,fulfillment_method:'delivery'},'buyer',{type:'cash_collected'})).toContain('delivery');
  });
  it('explains expiry and does not expose unrecognized free-text reasons',()=>{
    expect(notificationMessage({...order,order_status:'cancelled'},'buyer',{type:'deadline_expired',deadline:'response'})).toContain('did not respond within 24 hours');
    expect(notificationMessage({...order,order_status:'completed'},'supplier',{type:'deadline_expired',deadline:'completion'})).toContain('automatically completed');
    expect(notificationMessage({...order,order_status:'declined',status_reason:'private arbitrary text'},'buyer',{type:'status_changed'})).not.toContain('private arbitrary');
    for (const kind of ['response','preparation','delivery','retry','cancellation','pickup','completion']) expect(deadlineMessage(kind,'buyer')).toContain('12 hours');
  });
  it('writes recipient-specific records with stable duplicate keys in the supplied transaction',async()=>{
    const query = vi.fn(async()=>({rows:[]}));const c = {query} as unknown as PoolClient;
    await orderNotice(c,order,'same-action',{type:'cancellation_requested'});
    await orderNotice(c,order,'same-action',{type:'cancellation_requested'});
    expect(query.mock.calls).toHaveLength(4);
    const calls = query.mock.calls as unknown as [string,unknown[]][];
    expect(calls[0][1][0]).toBe('buyer-one');expect(calls[1][1][0]).toBe('supplier-one');
    expect(calls[0][1][2]).toBe('cancellation_request');expect(calls[0][1][5]).toBe(calls[2][1][5]);
    expect(calls[0][1][5]).not.toBe(calls[1][1][5]);expect(calls[0][0]).toContain('on conflict(event_key) do nothing');
  });
});

function app(pool:Pool) {
  const api = express();api.use(express.json());api.use(accountsRouter(pool));
  api.use((error:any,_req:any,res:any,_next:any)=>res.status(error.status ?? 500).json({code:error.code}));return api;
}
describe('notification API ownership and pagination',()=>{
  it('marks all as read in one owner-scoped update and rejects the other role',async()=>{
    const query = vi.fn(async()=>({rows:[],rowCount:2}));const api = app({query} as unknown as Pool);
    await request(api).patch('/buyer/notifications/read-all').expect(200);
    expect(query).toHaveBeenCalledTimes(1);expect(query.mock.calls[0]).toEqual([expect.stringContaining('where buyer_id=$1 and read_at is null'),['buyer-one']]);
    await request(api).patch('/supplier/notifications/read-all').expect(403);expect(query).toHaveBeenCalledTimes(1);
  });
  it('serves seller unread counts from their own rows',async()=>{
    vi.mocked(identify).mockResolvedValue({...actor,id:'supplier-one',role:'supplier'});
    const query = vi.fn(async()=>({rows:[{count:7}]}));
    const response = await request(app({query} as unknown as Pool)).get('/supplier/notifications/unread-count').expect(200);
    expect(response.body.unreadCount).toBe(7);expect(query.mock.calls[0]).toEqual([expect.stringContaining('where supplier_id=$1'),['supplier-one']]);
  });
  it('keeps pagination anchored against new arrivals and rejects cross-account cursor reuse',async()=>{
    const query = vi.fn(async(sql:string,_params?:unknown[])=>sql.includes('clock_timestamp') ? {rows:[{now:new Date('2026-11-20T00:00:00Z')}]} : sql.includes('count(*)') ? {rows:[{count:4}]} : {rows:[{notification_id:'n1'},{notification_id:'n2'},{notification_id:'n3'}]});
    const pool = {query} as unknown as Pool;
    const first = await listNotifications(pool,actor,{limit:2});
    expect(first.items).toHaveLength(2);expect(first.nextCursor).toBeTruthy();
    await listNotifications(pool,actor,{limit:2,snapshot:first.snapshot,cursor:first.nextCursor!});
    const calls = query.mock.calls.filter(([sql])=>sql.includes('select * from public.notification'));
    expect(calls[1][1]).toEqual(['buyer-one',first.snapshot,3,2]);
    await expect(listNotifications(pool,{...actor,id:'another-buyer'},{limit:2,snapshot:first.snapshot,cursor:first.nextCursor!})).rejects.toThrow('original filters');
  });
});

describe('deadline worker notifications',()=>{
  it('generates reminders for both order owners and keeps duplicate protection',async()=>{
    const c = {release:vi.fn(),query:vi.fn(async(sql:string,_params?:unknown[])=>{
      if (sql.includes('select o.*,s.supplier_id')) return {rows:[{...order,order_status:'awaiting_acceptance',placed_at:new Date('2026-11-19T12:00:00Z')}]};
      if (sql.includes('clock_timestamp() as now')) return {rows:[{now:new Date('2026-11-20T00:00:00Z')}]};
      return {rows:[],rowCount:sql.includes('insert into public.notification') ? 1 : 0};
    })};
    const pool = {connect:async()=>c,query:vi.fn(async(sql:string)=>({rows:sql.includes('select order_id') ? [{order_id:order.order_id}] : []}))} as unknown as Pool;
    expect((await sweep(pool)).reminders).toBe(2);
    const calls = c.query.mock.calls.filter(([sql])=>sql.includes('insert into public.notification'));
    expect(calls[0][1]?.[0]).toBe('buyer-one');expect(calls[1][1]?.[0]).toBe('supplier-one');
    expect(calls[0][0]).toContain('on conflict(event_key) do nothing');
  });
});

describe('mobile notification refresh lifecycle',()=>{
  it('pauses polling in background, refreshes on resume and serializes overlapping events',async()=>{
    vi.useFakeTimers();
    try {
      let effect:()=>()=>void = ()=>()=>{};
      let appChange:(state:string)=>void = ()=>{};
      let changed:(()=>void)|undefined;
      const remove = vi.fn();
      const module = {exports:{} as {useNotificationPolling:(load:unknown)=>void}};
      const source = transformSync(readFileSync(resolve('../mobile/src/features/notifications/use-notifications.ts'),'utf8'),{loader:'ts',format:'cjs'}).code;
      new Function('require','module','exports',source)((name:string)=>{
        if (name === 'react') return {useCallback:(value:unknown)=>value};
        if (name === 'expo-router') return {useFocusEffect:(value:typeof effect)=>{effect=value;}};
        if (name === 'react-native') return {AppState:{currentState:'active',addEventListener:(_type:string,listener:typeof appChange)=>{appChange=listener;return {remove};}}};
        if (name.includes('notification-events')) return {onNotificationsChanged:(listener:()=>void)=>{changed=listener;return ()=>{changed=undefined;};}};
        return {};
      },module,module.exports);
      const pending:{resolve:()=>void;isCurrent:()=>boolean}[]=[];
      const load = vi.fn((isCurrent:()=>boolean)=>new Promise<void>(resolve=>pending.push({resolve,isCurrent})));
      module.exports.useNotificationPolling(load);const cleanup=effect();
      expect(load).toHaveBeenCalledTimes(1);
      changed?.();changed?.();expect(load).toHaveBeenCalledTimes(1);
      pending[0].resolve();await Promise.resolve();await Promise.resolve();await Promise.resolve();
      expect(load).toHaveBeenCalledTimes(2);
      appChange('background');expect(pending[1].isCurrent()).toBe(false);
      pending[1].resolve();await Promise.resolve();await Promise.resolve();await Promise.resolve();
      await vi.advanceTimersByTimeAsync(45000);expect(load).toHaveBeenCalledTimes(2);
      appChange('active');expect(load).toHaveBeenCalledTimes(3);
      cleanup();expect(pending[2].isCurrent()).toBe(false);expect(remove).toHaveBeenCalledOnce();expect(changed).toBeUndefined();
      pending[2].resolve();await vi.advanceTimersByTimeAsync(30000);expect(load).toHaveBeenCalledTimes(3);
    } finally {vi.useRealTimers();}
  });
});
