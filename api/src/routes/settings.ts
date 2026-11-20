import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { uuid, mobile } from "../core/validation";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import { location } from "../services/datasets";
import { audit } from "../core/audit";
export function settingsRouter(pool: Pool) {
  const r = Router();
  r.post(
    "/account/activity",
    wrap(async (req, res) => {
      await actorFor(pool, req);
      res.status(204).end();
    }),
  );
  r.get(
    "/locations",
    wrap(async (req, res) => {
      await actorFor(pool, req);
      const filters = z.object({
        province: z.string().trim().min(1).max(100).optional(),
        cityMunicipality: z.string().trim().min(1).max(100).optional(),
      }).strict().parse(req.query);
      const version = process.env.CANVAS_LOCATION_DATASET_VERSION;
      if (!version) throw new ApiError(503, "LOCATION_DATASET_PENDING", "The approved location dataset is not configured.");
      must(!filters.cityMunicipality || filters.province, "LOCATION_FILTER_INVALID", "Choose a province before selecting a city.");
      const column = filters.cityMunicipality ? "barangay" : filters.province ? "city_municipality" : "province";
      const {rows} = await pool.query<{name: string}>(
        `select distinct ${column} as name from canvas_private.locations
         where dataset_version=$1 and ($2::text is null or province=$2) and ($3::text is null or city_municipality=$3)
         order by name`,
        [version, filters.province ?? null, filters.cityMunicipality ?? null],
      );
      if (rows.length === 0 && !filters.province) {
        throw new ApiError(503, "LOCATION_DATASET_PENDING", "The configured location dataset is not installed.");
      }
      res.json({version, items: rows.map(row => row.name)});
    }),
  );
  const address = z
    .object({
      province: z.string().trim().min(1).max(100),
      cityMunicipality: z.string().trim().min(1).max(100),
      barangay: z.string().trim().min(1).max(100),
      street: z.string().trim().min(1).max(255),
    })
    .strict();
  r.patch(
    "/buyer/addresses/:id",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        b = address.parse(req.body);
      await location(pool, b);
      const out = (
        await pool.query(
          "update public.delivery_address set province=$3,city_municipality=$4,barangay=$5,street=$6 where address_id=$1 and buyer_id=$2 and archived_at is null returning *",
          [
            uuid.parse(req.params.id),
            a.id,
            b.province,
            b.cityMunicipality,
            b.barangay,
            b.street,
          ],
        )
      ).rows[0];
      if (!out) throw new ApiError(404, "NOT_FOUND", "Address unavailable.");
      res.json(out);
    }),
  );
  r.post(
    "/buyer/addresses/:id/archive",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      await pool.query(
        "update public.delivery_address set archived_at=coalesce(archived_at,clock_timestamp()) where address_id=$1 and buyer_id=$2",
        [uuid.parse(req.params.id), a.id],
      );
      res.status(204).end();
    }),
  );
  r.patch(
    "/supplier/profile",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z.object({ mobile }).strict().parse(req.body);
      res.json(
        await transaction(pool, async (c) => {
          const p = (
            await c.query(
              "update public.supplier set mobile_number=$2 where supplier_id=$1 returning supplier_id,mobile_number",
              [a.id, b.mobile],
            )
          ).rows[0];
          await audit(c, { actor: a.id, action: "profile_updated" });
          return p;
        }),
      );
    }),
  );
  r.get(
    "/supplier/permits",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      res.json({
        items: (
          await pool.query(
            "select * from public.business_permit where supplier_id=$1 order by uploaded_at desc,permit_id",
            [a.id],
          )
        ).rows,
      });
    }),
  );
  r.post(
    "/supplier/permits",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z
          .object({
            path: z.string().min(1).max(255),
            expiryDate: z.iso.date(),
          })
          .strict()
          .parse(req.body);
      const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
      must(
        b.expiryDate >= today,
        "PERMIT_EXPIRED",
        "Choose a valid expiry date.",
      );
      res.status(201).json(
        await transaction(pool, async (c) => {
          await c.query(
            "select supplier_id from public.supplier where supplier_id=$1 for update",
            [a.id],
          );
          must(
            (
              await c.query(
                "select 1 from canvas_private.uploads where owner_id=$1 and path=$2 and kind='permit'",
                [a.id, b.path],
              )
            ).rowCount,
            "FILE_INVALID",
            "Upload an owned permit first.",
          );
          await c.query(
            "update public.business_permit set is_current=false where supplier_id=$1 and is_current",
            [a.id],
          );
          const p = (
            await c.query(
              "insert into public.business_permit(supplier_id,file_path,expiry_date) values($1,$2,$3) returning *",
              [a.id, b.path, b.expiryDate],
            )
          ).rows[0];
          await audit(c, {
            actor: a.id,
            action: "permit_replaced",
            permitId: p.permit_id,
          });
          return p;
        }),
      );
    }),
  );
  r.get(
    "/supplier/store/hours",
    wrap(async (req, res) => {
      const actor = await actorFor(pool, req, "supplier");
      const result = await pool.query(
        `select h.day_of_week,h.is_closed,h.opening_time,h.closing_time
         from public.store_hours h join public.store s using(store_id)
         where s.supplier_id=$1
         order by array_position(array['mon','tue','wed','thu','fri','sat','sun']::varchar[],h.day_of_week)`,
        [actor.id],
      );
      res.json({ hours: result.rows });
    }),
  );
  r.put(
    "/supplier/store/hours",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z
          .object({
            hours: z
              .array(
                z
                  .object({
                    day: z.enum([
                      "mon",
                      "tue",
                      "wed",
                      "thu",
                      "fri",
                      "sat",
                      "sun",
                    ]),
                    closed: z.boolean(),
                    opening: z
                      .string()
                      .regex(/^\d{2}:\d{2}$/)
                      .optional(),
                    closing: z
                      .string()
                      .regex(/^\d{2}:\d{2}$/)
                      .optional(),
                  })
                  .strict(),
              )
              .max(7),
          })
          .strict()
          .parse(req.body);
      must(
        new Set(b.hours.map((h) => h.day)).size === b.hours.length,
        "DUPLICATE_DAY",
        "Only one entry per day.",
      );
      await transaction(pool, async (c) => {
        const s = (
          await c.query(
            "select store_id from public.store where supplier_id=$1 for update",
            [a.id],
          )
        ).rows[0];
        must(s, "STORE_MISSING", "Registration Store required.");
        for (const h of b.hours) {
          must(
            h.closed || (h.opening && h.closing && h.closing > h.opening),
            "HOURS_INVALID",
            "Closing must follow opening.",
          );
          await c.query(
            "insert into public.store_hours(store_id,day_of_week,is_closed,opening_time,closing_time) values($1,$2,$3,$4,$5) on conflict(store_id,day_of_week) do update set is_closed=excluded.is_closed,opening_time=excluded.opening_time,closing_time=excluded.closing_time",
            [s.store_id, h.day, h.closed, h.opening ?? null, h.closing ?? null],
          );
        }
      });
      res.status(204).end();
    }),
  );
  r.get(
    "/account/agreements",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req);
      res.json({
        current: {
          terms: process.env.CANVAS_TERMS_VERSION ?? null,
          privacy_notice: process.env.CANVAS_PRIVACY_VERSION ?? null,
          ...(a.role === "supplier"
            ? {
                supplier_terms:
                  process.env.CANVAS_SUPPLIER_TERMS_VERSION ?? null,
              }
            : {}),
        },
        acceptances: (
          await pool.query(
            `select document_type,version,accepted_at from public.terms_acceptance where ${a.role}_id=$1 order by accepted_at`,
            [a.id],
          )
        ).rows,
      });
    }),
  );
  r.post(
    "/account/agreements",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req),
        b = z
          .object({
            acceptances: z
              .array(
                z
                  .object({
                    documentType: z.enum([
                      "terms",
                      "privacy_notice",
                      "supplier_terms",
                    ]),
                    version: z.string().min(1).max(20),
                  })
                  .strict(),
              )
              .min(1)
              .max(3),
          })
          .strict()
          .parse(req.body);
      const versions: Record<string, string | undefined> = {
        terms: process.env.CANVAS_TERMS_VERSION,
        privacy_notice: process.env.CANVAS_PRIVACY_VERSION,
        supplier_terms: process.env.CANVAS_SUPPLIER_TERMS_VERSION,
      };
      for (const v of b.acceptances)
        must(
          versions[v.documentType] === v.version &&
            (v.documentType !== "supplier_terms" || a.role === "supplier"),
          "AGREEMENT_VERSION",
          "Review the current applicable agreements.",
        );
      await transaction(pool, async (c) => {
        for (const v of b.acceptances)
          await c.query(
            `insert into public.terms_acceptance(${a.role}_id,document_type,version) values($1,$2,$3) on conflict do nothing`,
            [a.id, v.documentType, v.version],
          );
        await audit(c, {
          actor: a.id,
          action: "agreements_accepted",
          versions: b.acceptances,
        });
      });
      res.status(204).end();
    }),
  );
  return r;
}
