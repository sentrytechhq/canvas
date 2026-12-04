import { afterEach, describe, expect, it, vi } from 'vitest';
import express from 'express';
import request from 'supertest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { transformSync } from 'esbuild';
import { measure, requestTiming } from '../src/core/timing';

afterEach(() => {vi.restoreAllMocks();vi.unstubAllEnvs();});
describe('request performance measurements', () => {
  it('records request/DB durations without sensitive inputs or concrete URLs', async () => {
    vi.stubEnv('CANVAS_TIMING', '1');
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const app = express();
    app.use(express.json());app.use(requestTiming);
    app.post('/orders/:orderId', async (_req, res) => {
      await measure('dbWaitMs', async () => Promise.resolve());
      await measure('transactionMs', async () => Promise.resolve());
      res.json({ok: true});
    });
    await request(app).post('/orders/private-order?secret=private-query').set('Authorization', 'Bearer private-token').send({password: 'private-password'}).expect(200);
    const raw = log.mock.calls[0][0] as string;
    const timing = JSON.parse(raw);
    expect(timing).toMatchObject({event: 'api_timing', route: '/orders/:orderId', method: 'POST', status: 200});
    expect(timing.totalMs).toBeGreaterThanOrEqual(0);
    expect(timing.dbWaitMs).toBeGreaterThanOrEqual(0);
    expect(timing.transactionMs).toBeGreaterThanOrEqual(0);
    expect(raw).not.toContain('private-');
  });
  it('can disable logging and does not swallow operation failures', async () => {
    vi.stubEnv('CANVAS_TIMING', '0');
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    const app = express();app.use(requestTiming);app.get('/health', (_req,res) => res.json({ok:true}));
    await request(app).get('/health').expect(200);
    expect(log).not.toHaveBeenCalled();
    await expect(measure('transactionMs', async () => {throw new Error('original failure');})).rejects.toThrow('original failure');
  });
});

// Exercise the real hook's state transitions with controlled requests, without a native runtime.
function hookHarness() {
  const slots: any[] = [];let index = 0;let focused: () => (() => void);let cleanup: (() => void) | undefined;
  const requests: {resolve: (value: unknown) => void; reject: (error: unknown) => void}[] = [];
  class ApiError extends Error {code = 'NETWORK';}
  const react = {
    useState(initial: unknown) {const id = index++;if (!(id in slots)) slots[id] = initial;return [slots[id], (value: any) => {slots[id] = typeof value === 'function' ? value(slots[id]) : value;}];},
    useRef(initial: unknown) {const id = index++;if (!(id in slots)) slots[id] = {current: initial};return slots[id];},
    useCallback(callback: unknown) {return callback;},
  };
  const module = {exports: {} as {useCanvasData: (...args: any[]) => any}};
  const source = transformSync(readFileSync(resolve('../mobile/src/hooks/use-canvas-data.ts'), 'utf8'), {loader: 'ts', format: 'cjs'}).code;
  new Function('require','module','exports',source)((name: string) => name === 'react' ? react : name === 'expo-router' ? {useFocusEffect: (callback: typeof focused) => {focused = callback;}} : {authorized: () => new Promise((resolve,reject) => requests.push({resolve,reject})), CanvasApiError: ApiError, errorMessage: (error: Error) => error.message}, module, module.exports);
  return {
    render(path = '/buyer/cart') {index = 0;return module.exports.useCanvasData(path, {retainOnRefresh: true});},
    focus() {cleanup?.();cleanup = focused();}, requests,
  };
}
describe('confirmed data during background refresh', () => {
  it('shows confirmed changes immediately and keeps them if refresh fails', async () => {
    const h = hookHarness();h.render();h.focus();h.requests[0].resolve({quantity: 1});await Promise.resolve();
    let view = h.render();view.updateData((data: any) => ({...data, quantity: 2}));view.reload();
    h.render();h.focus();view = h.render();
    expect(view.data.quantity).toBe(2);expect(view.refreshing).toBe(true);
    h.requests[1].reject(new Error('offline'));await Promise.resolve();view = h.render();
    expect(view.data.quantity).toBe(2);expect(view.error).toBe('offline');expect(view.refreshing).toBe(false);
    view.reload();h.render();h.focus();h.requests[2].resolve({quantity: 3});await Promise.resolve();
    view = h.render();expect(view.data.quantity).toBe(3);expect(view.error).toBeUndefined();
  });
  it('does not reuse a different endpoint or accept an obsolete request result', async () => {
    const h = hookHarness();h.render();h.focus();h.render('/buyer/orders');h.focus();
    h.requests[0].resolve({quantity: 99});await Promise.resolve();
    expect(h.render('/buyer/orders').data).toBeUndefined();
    h.requests[1].resolve({items: []});await Promise.resolve();
    expect(h.render('/buyer/orders').data).toEqual({items: []});
  });
});
