import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { uuid } from "../core/validation";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import {
  getOrder,
  once,
  saved,
  event,
  notice,
  settle,
} from "../services/commerce";
import { authClient } from "../core/security";
const report = z
  .object({
    reason: z.enum([
      "wrong_item",
      "missing_item",
      "damaged_item",
      "defective_item",
      "not_received",
    ]),
    description: z.string().trim().max(1000).optional(),
    photoPaths: z.array(z.string().min(1).max(255)).max(3).default([]),
    noPhotoReason: z.string().trim().min(1).max(200).optional(),
    preferredRemedy: z.enum(["replace", "refund"]).optional(),
    orderItemIds: z.array(uuid).max(100).default([]),
  })
  .strict();
export function reportsRouter(pool: Pool) {
  const r = Router();
  r.get(
    "/:role/reports",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      res.json({
        items: (
          await pool.query(
            `select r.* from public.problem_report r join public.orders o using(order_id) join public.store s using(store_id)
             where ${a.role === "buyer" ? "o.buyer_id" : "s.supplier_id"}=$1 order by r.created_at desc,r.report_id limit 100`,
            [a.id],
          )
        ).rows,
      });
    }),
  );
  r.get(
    "/:role/reports/:reportId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const id = uuid.parse(req.params.reportId);
      const report = (
        await pool.query(
          `select r.* from public.problem_report r join public.orders o using(order_id) join public.store s using(store_id) where r.report_id=$1 and ${a.role === "buyer" ? "o.buyer_id" : "s.supplier_id"}=$2`,
          [id, a.id],
        )
      ).rows[0];
      if (!report) throw new ApiError(404, "NOT_FOUND", "Report unavailable.");
      res.json({
        ...report,
        items: (
          await pool.query(
            "select i.order_item_id,i.product_name,i.quantity,ri.report_item_id from public.problem_report_item ri join public.order_item i using(order_item_id) where ri.report_id=$1",
            [id],
          )
        ).rows,
      });
    }),
  );
  r.post(
    "/buyer/orders/:orderId/problem-reports",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        id = uuid.parse(req.params.orderId),
        b = report.parse(req.body),
        key = req.get("Idempotency-Key") ?? "";
      const result = await transaction(pool, async (c) => {
        const prior = await once(c, a, `report:${id}`, key, b);
        if (prior) return prior;
        const o = await getOrder(c, a, id);
        const now = (await c.query("select clock_timestamp() as now")).rows[0]
          .now as Date;
        if ((await settle(c, o, now)).changed)
          return saved(c, a, `report:${id}`, key, {
            code: "DEADLINE_EXPIRED",
            actionApplied: false,
          });
        must(
          o.delivered_at &&
            ["awaiting_buyer_confirmation", "completed"].includes(
              o.order_status,
            ),
          "REPORT_INELIGIBLE",
          "A handed-over order is required.",
        );
        if (b.reason === "not_received")
          must(
            o.order_status === "awaiting_buyer_confirmation" &&
              !b.orderItemIds.length,
            "REPORT_INELIGIBLE",
            "Not received applies to the whole order while awaiting confirmation.",
          );
        else {
          must(
            b.orderItemIds.length > 0,
            "REPORT_LINES_REQUIRED",
            "Select affected order items.",
          );
          must(
            now.getTime() <=
              new Date(o.delivered_at).getTime() +
                (b.reason === "defective_item" ? 60 : 7) * 86400000,
            "REPORT_WINDOW_CLOSED",
            "The reporting window has ended.",
          );
        }
        must(
          new Set(b.photoPaths).size === b.photoPaths.length &&
            new Set(b.orderItemIds).size === b.orderItemIds.length,
          "DUPLICATE_SELECTION",
          "Remove duplicate photos or lines.",
        );
        if (["wrong_item", "damaged_item", "defective_item"].includes(b.reason))
          must(
            b.photoPaths.length || b.noPhotoReason,
            "PHOTO_OR_REASON",
            "Attach a photo or explain why one cannot be provided.",
          );
        for (const path of b.photoPaths)
          must(
            (
              await c.query(
                "select 1 from canvas_private.uploads where owner_id=$1 and path=$2 and kind='report' and bytes<=5242880 and mime in ('image/jpeg','image/png')",
                [a.id, path],
              )
            ).rowCount,
            "FILE_INVALID",
            "Attach an owned report photo.",
          );
        for (const item of b.orderItemIds)
          must(
            (
              await c.query(
                "select 1 from public.order_item where order_id=$1 and order_item_id=$2",
                [id, item],
              )
            ).rowCount,
            "REPORT_LINE_INVALID",
            "Selected line does not belong to this order.",
          );
        const out = (
          await c.query(
            "insert into public.problem_report(order_id,reason,description,photo_paths,no_photo_reason,preferred_remedy,created_at) values($1,$2,$3,$4,$5,$6,$7) returning *",
            [
              id,
              b.reason,
              b.description ?? null,
              b.photoPaths,
              b.noPhotoReason ?? null,
              b.preferredRemedy ?? null,
              now,
            ],
          )
        ).rows[0];
        for (const item of b.orderItemIds)
          await c.query(
            "insert into public.problem_report_item(report_id,order_item_id) values($1,$2)",
            [out.report_id, item],
          );
        await event(c, o, a, "problem_reported", `report:${out.report_id}`);
        await notice(c, o, `report:${out.report_id}`);
        return saved(c, a, `report:${id}`, key, out);
      });
      res.status(result.actionApplied === false ? 200 : 201).json(result);
    }),
  );
  r.get(
    "/:role/orders/:orderId/problem-reports",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const id = uuid.parse(req.params.orderId);
      res.json(
        await transaction(pool, async (c) => {
          await getOrder(c, a, id);
          return {
            items: (
              await c.query(
                "select * from public.problem_report where order_id=$1 order by created_at,report_id",
                [id],
              )
            ).rows,
          };
        }),
      );
    }),
  );
  r.post(
    "/:role/problem-reports/:reportId/photos/access",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      if (req.params.role !== a.role)
        throw new ApiError(403, "ROLE_DENIED", "Access denied.");
      const id = uuid.parse(req.params.reportId),
        b = z
          .object({ path: z.string().min(1).max(255) })
          .strict()
          .parse(req.body);
      const f = (
        await pool.query(
          `select r.photo_paths from public.problem_report r join public.orders o using(order_id) join public.store s using(store_id) where r.report_id=$1 and ${a.role === "buyer" ? "o.buyer_id" : "s.supplier_id"}=$2`,
          [id, a.id],
        )
      ).rows[0];
      if (!f || !f.photo_paths?.includes(b.path))
        throw new ApiError(404, "NOT_FOUND", "Report photo unavailable.");
      const out = await authClient()
        .storage.from("report-photos")
        .createSignedUrl(b.path, 60);
      if (out.error)
        throw new ApiError(
          503,
          "STORAGE_UNAVAILABLE",
          "Report photo unavailable.",
        );
      res.json({ url: out.data.signedUrl, expiresInSeconds: 60 });
    }),
  );
  r.get(
    "/supplier/failure-records",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const rows = (
        await pool.query(
          `select o.order_id,o.order_number,o.status_reason,o.cancelled_at,o.failure_side from public.orders o join public.store s using(store_id) where s.supplier_id=$1 and o.order_status='cancelled' and o.failure_side='supplier' order by o.cancelled_at desc,o.order_id`,
          [a.id],
        )
      ).rows;
      res.json({ count: rows.length, items: rows });
    }),
  );
  return r;
}
