import { AsyncLocalStorage } from 'node:async_hooks';
import { performance } from 'node:perf_hooks';
import type { RequestHandler } from 'express';

type Timings = {dbWaitMs: number; transactionMs: number};
const context = new AsyncLocalStorage<Timings>();
export async function measure<T>(stage: keyof Timings, work: () => Promise<T>): Promise<T> {
  const timings = context.getStore();
  if (!timings) return work();
  const started = performance.now();
  try {return await work();}
  finally {timings[stage] += performance.now() - started;}
}
// No URLs, query strings, SQL, headers or request bodies are logged.
export const requestTiming: RequestHandler = (req, res, next) => {
  const enabled = process.env.CANVAS_TIMING === '1' || (process.env.CANVAS_TIMING !== '0' && !['production', 'test'].includes(process.env.NODE_ENV ?? 'development'));
  if (!enabled) {next();return;}
  const started = performance.now();
  const timings: Timings = {dbWaitMs: 0, transactionMs: 0};
  res.once('finish', () => {
    console.info(JSON.stringify({event: 'api_timing', requestId: res.locals.requestId, method: req.method,
      route: typeof req.route?.path === 'string' ? req.route.path : 'unmatched', status: res.statusCode,
      totalMs: Math.round(performance.now() - started), dbWaitMs: Math.round(timings.dbWaitMs), transactionMs: Math.round(timings.transactionMs)}));
  });
  context.run(timings, next);
};
