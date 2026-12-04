import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { ApiError } from "../core/errors";
import { transaction } from "../core/db";
import { getOrder, settle } from "../services/commerce";
/** Only explicitly injected isolated fixtures are reachable. Never mounted by the normal server. */
export type TestingHarness = {
  now: Date;
  operatorIds: Set<string>;
  orderIds: string[];
};
export function testingRouter(pool: Pool, harness: TestingHarness) {
  if (process.env.NODE_ENV !== "test")
    throw new Error("Testing Only routes require the test environment.");
  const r = Router();
  r.post(
    "/clock/advance",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (!harness.operatorIds.has(a.id))
        throw new ApiError(
          403,
          "TEST_OPERATOR_REQUIRED",
          "Testing Only operator required.",
        );
      const b = z
        .object({
          seconds: z
            .number()
            .int()
            .min(0)
            .max(60 * 86400),
        })
        .strict()
        .parse(req.body);
      harness.now = new Date(harness.now.getTime() + b.seconds * 1000);
      res.json({ label: "Testing Only", now: harness.now.toISOString() });
    }),
  );
  r.post(
    "/workers/run",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (!harness.operatorIds.has(a.id))
        throw new ApiError(
          403,
          "TEST_OPERATOR_REQUIRED",
          "Testing Only operator required.",
        );
      let changed = 0;
      for (const id of harness.orderIds)
        await transaction(pool, async (c) => {
          const o = await getOrder(c, a, id);
          if ((await settle(c, o, harness.now)).changed) changed++;
        });
      res.json({ label: "Testing Only", changed });
    }),
  );
  return r;
}
