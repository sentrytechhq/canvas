import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { identify } from "../core/security";
import { ApiError } from "../core/errors";
import { uuid, money } from "../core/validation";
import { place, action, projectOrder } from "../services/commerce";
import { orderView } from "../services/order-view";
import { fingerprint } from "../core/crypto";
import { pageCursor, readCursor } from "../core/pagination";
const contextColumns = `o.*,s.supplier_id,p.status as payment_status,row_to_json(r) as cancellation_request,row_to_json(f) as first_delivery_failure,clock_timestamp() as server_now,exists(select 1 from public.problem_report pr where pr.order_id=o.order_id and pr.created_at<=o.delivered_at+interval '72 hours') as has_qualifying_report`;
const contextJoins = `from public.orders o join public.store s using(store_id) join public.payment p using(order_id) left join public.cancellation_request r on r.order_id=o.order_id left join lateral(select occurred_at,failure_side from public.order_event where order_id=o.order_id and event_type='delivery_failed' and attempt_number=1 limit 1) f on true`;
const wrap =
  (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res).catch(next);
  };
export function commerceRouter(pool: Pool) {
  const router = Router();
  router.post(
    "/buyer/checkouts",
    wrap(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      const body = z
        .object({
          groups: z
            .array(
              z
                .object({
                  storeId: uuid,
                  fulfillment: z.enum(["delivery", "pickup"]),
                  addressId: uuid.optional(),
                  deliveryAddress: z.object({street: z.string().trim().min(1).max(255), barangay: z.string().trim().min(1).max(100), cityMunicipality: z.string().trim().min(1).max(100), province: z.string().trim().min(1).max(100)}).strict().optional(),
                  notes: z.string().trim().max(1000).optional(),
                  landmark: z.string().trim().max(200).optional(),
                  items: z
                    .array(
                      z
                        .object({
                          productId: uuid,
                          quantity: z.number().int().min(1).max(100000),
                        })
                        .strict(),
                    )
                    .min(1)
                    .max(100),
                  expectedTotal: money,
                })
                .strict(),
            )
            .min(1)
            .max(20),
          termsVersion: z.string().min(1).max(20),
          privacyVersion: z.string().min(1).max(20),
        })
        .strict()
        .parse(req.body);
      res
        .status(201)
        .json(await place(pool, actor, req.get("Idempotency-Key") ?? "", body));
    }),
  );
  router.get(
    "/:role/orders",
    wrap(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== actor.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const limit = z.coerce
        .number()
        .int()
        .min(1)
        .max(100)
        .default(30)
        .parse(req.query.limit);
      const status = z
        .enum([
          "awaiting_acceptance",
          "accepted",
          "ready_for_delivery",
          "out_for_delivery",
          "ready_for_pickup",
          "awaiting_buyer_confirmation",
          "completed",
          "cancelled",
          "declined",
        ])
        .optional()
        .parse(req.query.status);
      const history =
          z
            .enum(["true", "false"])
            .default("false")
            .parse(req.query.history) === "true",
        hash = fingerprint({
          user: actor.id,
          role: actor.role,
          status,
          history,
          limit,
        });
      const offset = req.query.cursor
        ? readCursor(z.string().max(2000).parse(req.query.cursor), hash)
        : 0;
      const { rows } = await pool.query(
        `select ${contextColumns} ${contextJoins}
   where ${actor.role === "buyer" ? "o.buyer_id" : "s.supplier_id"}=$1 and ($2::text is null or o.order_status=$2) and ($4::boolean=false or o.order_status in ('completed','cancelled','declined')) order by o.placed_at desc,o.order_id desc limit $3 offset $5`,
        [actor.id, status ?? null, limit + 1, history, offset],
      );
      res.json({
        items: rows
          .slice(0, limit)
          .map((o) => orderView(o, actor, new Date(o.server_now))),
        nextCursor:
          rows.length > limit ? pageCursor(offset + limit, hash) : null,
      });
    }),
  );
  router.get(
    "/:role/orders/:orderId",
    wrap(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== actor.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const id = uuid.parse(req.params.orderId);
      const { rows } = await pool.query(
        `select ${contextColumns} ${contextJoins} where o.order_id=$1 and ${actor.role === "buyer" ? "o.buyer_id" : "s.supplier_id"}=$2`,
        [id, actor.id],
      );
      if (!rows[0]) throw new ApiError(404, "NOT_FOUND", "Order unavailable.");
      const items = await pool.query(
        "select * from public.order_item where order_id=$1",
        [id],
      );
      const history = await pool.query(
        "select event_id,event_type,from_status,to_status,reason_code,attempt_number,occurred_at,case when event_type='order_note' and $2::boolean then details else null end as details from public.order_event where order_id=$1 order by occurred_at,event_id",
        [id, actor.role === 'buyer' || !['completed','cancelled','declined'].includes(rows[0].order_status)],
      );
      const cashCollection = await pool.query(
        'select cash_received,change_given,collected_at from public.cash_collection where order_id=$1',
        [id],
      );
      res.json({
        ...orderView(rows[0], actor, new Date(rows[0].server_now)),
        items: items.rows,
        history: history.rows,
        cash_collection: cashCollection.rows[0] ?? null,
      });
    }),
  );
  router.post(
    "/:role/orders/:orderId/:action",
    wrap(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      if (req.params.role !== actor.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const id = uuid.parse(req.params.orderId);
      const kind = z
        .enum([
          "accept",
          "decline",
          "cancel",
          "cancellation-requests",
          "ready",
          "unable-to-fulfill",
          "dispatch",
          "handover",
          "delivery-failures",
          "refusal",
          "restock",
          "confirm-receipt",
        ])
        .parse(req.params.action);
      const schema = z
        .object({
          reason: z.string().trim().min(1).max(200).optional(),
          answer: z.enum(["accept", "decline"]).optional(),
          cashReceived: money.optional(),
          changeGiven: money.optional(),
          shortLines: z
            .array(
              z
                .object({
                  orderItemId: uuid,
                  stock: z.number().int().min(0).max(100000),
                })
                .strict(),
            )
            .max(100)
            .optional(),
        })
        .strict();
      res.json(
        await action(
          pool,
          actor,
          id,
          kind,
          req.get("Idempotency-Key") ?? "",
          schema.parse(req.body),
        ),
      );
    }),
  );
  router.post(
    "/supplier/orders/:orderId/cancellation-request/answer",
    wrap(async (req, res) => {
      const actor = await identify(
        pool,
        req.headers.authorization,
        true,
        req.method !== "GET",
      );
      res.json(
        await action(
          pool,
          actor,
          uuid.parse(req.params.orderId),
          "cancellation-answer",
          req.get("Idempotency-Key") ?? "",
          z
            .object({ answer: z.enum(["accept", "decline"]) })
            .strict()
            .parse(req.body),
        ),
      );
    }),
  );
  return router;
}
