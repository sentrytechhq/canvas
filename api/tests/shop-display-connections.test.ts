import express from 'express';
import request from 'supertest';
import { resolve } from 'node:path';
import type { Pool } from 'pg';
import { beforeAll, expect, it, vi } from 'vitest';
import { accountsRouter } from '../src/routes/accounts';
import { identify } from '../src/core/security';
vi.mock('../src/core/security', async original => ({...await original<typeof import('../src/core/security')>(), identify: vi.fn()}));
let helpers: any;
beforeAll(async () => {helpers=await import(resolve(__dirname,'../../mobile/src/features/catalog/shop-data.ts'));});
it('formats string weekday codes in Monday-to-Sunday order without mutating data',()=>{
 const hours=[{day_of_week:'sun',is_closed:false,opening_time:'08:00:00',closing_time:'12:00:00'}, {day_of_week:'wed',is_closed:true,opening_time:null,closing_time:null}, {day_of_week:'mon',is_closed:false,opening_time:'08:00:00',closing_time:'17:00:00'}];
 const result=helpers.storeHours(hours);expect(result.split('\n')).toEqual(['Mon: 8:00 AM–5:00 PM','Wed: Closed','Sun: 8:00 AM–12:00 PM']);expect(hours[0].day_of_week).toBe('sun');expect(result).not.toContain('undefined');
});
it('handles missing and malformed hours without undefined labels',()=>{
 expect(helpers.storeHours([])).toBe('Hours not provided');expect(helpers.storeHours([{day_of_week:'unknown',is_closed:false,opening_time:null,closing_time:'invalid'}])).toBe('Day not provided: Not provided–Not provided');
});
it('groups available categories without exposing empty or invented categories',()=>{
 const available=['Hybrid Doors','Locks and Handles','Tile Grout','Windows','New category'];
 const groups=helpers.availableCategoryGroups(available);
 expect(groups.find((g:any)=>g.name==='Doors & hardware').categories).toEqual(['Hybrid Doors','Locks and Handles']);
 expect(groups.find((g:any)=>g.name==='Tiles & flooring').categories).toEqual(['Tile Grout']);
 expect(groups.some((g:any)=>g.name==='Cement & masonry')).toBe(false);
 expect(groups.flatMap((g:any)=>g.categories).sort()).toEqual([...available].sort());
 expect(helpers.availableCategoryGroups([])).toEqual([]);
});
it.each(['buyer','supplier'] as const)('counts all unread %s notifications independently of list limit',async role=>{
 vi.mocked(identify).mockResolvedValue({id:'owner-id',role,sessionId:'session',token:''});
 const query=vi.fn(async (sql:string)=>({rows:sql.includes('clock_timestamp() as now')?[{now:new Date('2026-11-20T00:00:00Z')}]:sql.includes('count(*)')?[{count:75}]:[{notification_id:'notice',read_at:null}]}));
 const app=express();app.use(accountsRouter({query} as unknown as Pool));
 const response=await request(app).get('/'+role+'/notifications?limit=1');
 expect(response.status).toBe(200);expect(response.body.items).toHaveLength(1);expect(response.body.unreadCount).toBe(75);
 expect(query).toHaveBeenCalledWith(expect.stringContaining(role+'_id=$1 and read_at is null'),['owner-id']);
});
it('rejects a role mismatch before querying notifications',async()=>{
 vi.mocked(identify).mockResolvedValue({id:'owner-id',role:'buyer',sessionId:'session',token:''});
 const query=vi.fn();const app=express();app.use(accountsRouter({query} as unknown as Pool));
 app.use((e:any,_q:any,r:any,_n:any)=>r.status(e.status??500).json({error:e.message}));
 expect((await request(app).get('/supplier/notifications')).status).toBe(403);expect(query).not.toHaveBeenCalled();
});
