import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { uuid } from "../core/validation";
import { ApiError } from "../core/errors";
import { quote } from "../services/quotes";
export function checkoutRouter(pool: Pool) {
  const r = Router();
  r.post(
    "/buyer/checkout/quote",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        b = z
          .object({
            groups: z
              .array(
                z
                  .object({
                    storeId: uuid,
                    fulfillment: z.enum(["delivery", "pickup"]),
                    addressId: uuid.optional(),
                  deliveryAddress: z.object({street: z.string().trim().min(1).max(255), barangay: z.string().trim().min(1).max(100), cityMunicipality: z.string().trim().min(1).max(100), province: z.string().trim().min(1).max(100)}).strict().optional(),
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
                  })
                  .strict(),
              )
              .min(1)
              .max(20),
          })
          .strict()
          .parse(req.body);
      res.json(await quote(pool, a, b.groups));
    }),
  );
  r.get(
    "/buyer/checkouts/:checkoutId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        id = uuid.parse(req.params.checkoutId);
      const orders = (
        await pool.query(
          "select o.*,p.payment_method,p.status as payment_status from public.orders o join public.payment p using(order_id) where o.checkout_id=$1 and o.buyer_id=$2 order by o.order_id",
          [id, a.id],
        )
      ).rows;
      if (!orders.length)
        throw new ApiError(404, "NOT_FOUND", "Checkout unavailable.");
      res.json({ checkoutId: id, orders });
    }),
  );
  return r;
}
