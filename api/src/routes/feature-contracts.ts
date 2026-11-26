import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { uuid, money } from "../core/validation";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import { cents } from "../core/money";
import { location } from "../services/datasets";
import { audit } from "../core/audit";
import { choiceKey, validChoice, suggestChoices, specificationChoices, brandValues } from '../services/choice-values';
export function featureContractsRouter(pool: Pool) {
  const r = Router();
  r.get(
    "/catalog/definitions",
    wrap(async (req, res) => {
      await actorFor(pool, req);
      const version = process.env.CANVAS_CATALOG_DATASET_VERSION;
      if (!version)
        throw new ApiError(
          503,
          "CATALOG_DATASET_PENDING",
          "Approved catalog dataset unavailable.",
        );
      res.json({
        version,
        items: (
          await pool.query(
            "select category,item_type,required_specs,allowed_specs,sale_units,field_rules from canvas_private.catalog_rules where dataset_version=$1 order by category,item_type",
            [version],
          )
        ).rows,
      });
    }),
  );
  const field = z
    .object({
      category: z.string().min(1).max(50),
      itemType: z.string().min(1).max(50),
      key: z.string().min(1).max(100),
    })
    .strict();
  r.get('/supplier/brands/suggestions', wrap(async (req, res) => {
    const actor = await actorFor(pool, req, 'supplier');
    const {q} = z.object({q: z.string().max(100).default('')}).strict().parse(req.query);
    res.json({items: suggestChoices(q, await brandValues(pool, actor.id))});
  }));
  r.get('/supplier/specification-values/suggestions', wrap(async (req, res) => {
    await actorFor(pool, req, 'supplier');
    const b = field.extend({q: z.string().max(100).default('')}).parse(req.query);
    const choices = await specificationChoices(pool, b);
    res.json({items: suggestChoices(b.q, choices.values)});
  }));
  r.post('/supplier/specification-values', wrap(async (req, res) => {
    const actor = await actorFor(pool, req, 'supplier');
    const b = field.extend({value: z.string().min(1).max(200)}).parse(req.body);
    const value = validChoice(b.value);
    const canonical = await transaction(pool, async c => {
      // Serialize additions in this scope; case/spacing equivalents must not create duplicates.
      await c.query('select pg_advisory_xact_lock(hashtextextended($1,0))', [JSON.stringify(['choice-values', process.env.CANVAS_CATALOG_DATASET_VERSION, b.category, b.key])]);
      const choices = await specificationChoices(c, b);
      const existing = choices.values.find(option => choiceKey(option) === choiceKey(value));
      if (existing) return existing;
      await c.query('insert into canvas_private.specification_values(supplier_id,dataset_version,category,item_type,spec_key,value) values($1,$2,$3,$4,$5,$6) on conflict do nothing',
        [actor.id, choices.version, b.category, choices.itemType, b.key, value]);
      await audit(c, {actor: actor.id, action: 'specification_value_added', category: b.category, itemType: choices.itemType, key: b.key, value});
      return value;
    });
    res.status(201).json({value: canonical});
  }));
  r.get(
    "/supplier/store/fulfillment",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const d = (
        await pool.query(
          "select d.* from public.delivery_settings d join public.store s using(store_id) where s.supplier_id=$1",
          [a.id],
        )
      ).rows[0];
      res.json(
        d
          ? {
              ...d,
              paymentMethods: {
                delivery: d.offers_delivery ? "cash_on_delivery" : null,
                pickup: d.offers_pickup ? "cash_on_pickup" : null,
              },
              zones: (
                await pool.query(
                  "select * from public.delivery_zone where settings_id=$1 and is_active order by zone_name",
                  [d.settings_id],
                )
              ).rows,
            }
          : null,
      );
    }),
  );
  const zone = z
    .object({
      name: z.string().trim().min(2).max(50),
      serviceAreas: z.array(z.string().trim().min(1).max(100)).min(1).max(200),
      fee: money.refine((v) => cents(v) <= 1000000n),
    })
    .strict();
  const saveZone = (update: boolean) =>
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = zone.parse(req.body),
        id = update ? uuid.parse(req.params.zoneId) : null;
      must(
        new Set(b.serviceAreas).size === b.serviceAreas.length,
        "OVERLAPPING_ZONES",
        "Remove duplicate service areas.",
      );
      res.status(update ? 200 : 201).json(
        await transaction(pool, async (c) => {
          const d = (
            await c.query(
              "select d.*,s.supplier_id from public.delivery_settings d join public.store s using(store_id) where s.supplier_id=$1 for update of s,d",
              [a.id],
            )
          ).rows[0];
          must(d, "SETUP_REQUIRED", "Configure fulfillment first.");
          const v = process.env.CANVAS_LOCATION_DATASET_VERSION;
          if (!v)
            throw new ApiError(
              503,
              "LOCATION_DATASET_PENDING",
              "Approved coverage dataset unavailable.",
            );
          for (const city of b.serviceAreas)
            must(
              (
                await c.query(
                  "select 1 from canvas_private.locations where dataset_version=$1 and city_municipality=$2 limit 1",
                  [v, city],
                )
              ).rowCount,
              "COVERAGE_INVALID",
              "Unsupported service area.",
            );
          must(
            !(
              await c.query(
                "select 1 from public.delivery_zone where settings_id=$1 and is_active and ($2::uuid is null or zone_id<>$2) and service_areas && $3::text[]",
                [d.settings_id, id, b.serviceAreas],
              )
            ).rowCount,
            "OVERLAPPING_ZONES",
            "An active zone already covers an area.",
          );
          const out = id
            ? (
                await c.query(
                  "update public.delivery_zone set zone_name=$3,service_areas=$4,delivery_fee=$5 where zone_id=$1 and settings_id=$2 and is_active returning *",
                  [id, d.settings_id, b.name, b.serviceAreas, b.fee],
                )
              ).rows[0]
            : (
                await c.query(
                  "insert into public.delivery_zone(settings_id,zone_name,service_areas,delivery_fee) values($1,$2,$3,$4) returning *",
                  [d.settings_id, b.name, b.serviceAreas, b.fee],
                )
              ).rows[0];
          must(out, "ZONE_UNAVAILABLE", "Owned zone unavailable.");
          return out;
        }),
      );
    });
  r.post("/supplier/store/zones", saveZone(false));
  r.patch("/supplier/store/zones/:zoneId", saveZone(true));
  r.delete(
    "/supplier/store/zones/:zoneId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        id = uuid.parse(req.params.zoneId);
      await transaction(pool, async (c) => {
        const d = (
          await c.query(
            "select d.*,s.is_published from public.delivery_settings d join public.store s using(store_id) where s.supplier_id=$1 for update of s,d",
            [a.id],
          )
        ).rows[0];
        must(d, "SETUP_REQUIRED", "Configure fulfillment first.");
        const remaining = (
          await c.query(
            "select count(*)::int as n from public.delivery_zone where settings_id=$1 and is_active and zone_id<>$2",
            [d.settings_id, id],
          )
        ).rows[0].n;
        must(
          !d.is_published || !d.offers_delivery || remaining > 0,
          "COVERAGE_REQUIRED",
          "Unpublish or disable delivery before removing the final zone.",
        );
        await c.query(
          "update public.delivery_zone set is_active=false where zone_id=$1 and settings_id=$2",
          [id, d.settings_id],
        );
      });
      res.status(204).end();
    }),
  );
  r.post(
    "/supplier/store/publication",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z.object({ isPublished: z.boolean() }).strict().parse(req.body);
      res.json(
        await transaction(pool, async (c) => {
          const s = (
            await c.query(
              "select * from public.store where supplier_id=$1 for update",
              [a.id],
            )
          ).rows[0];
          must(s, "STORE_MISSING", "Registration Store required.");
          if (b.isPublished) {
            must(
              s.province &&
                s.city_municipality &&
                s.barangay &&
                s.street &&
                s.contact_number,
              "SETUP_REQUIRED",
              "Complete the Store address and contact first.",
            );
            await location(c, {
              province: s.province,
              cityMunicipality: s.city_municipality,
              barangay: s.barangay,
            });
            must(
              (
                await c.query(
                  "select 1 from public.business_permit where supplier_id=$1 and is_current",
                  [a.id],
                )
              ).rowCount,
              "PERMIT_REQUIRED",
              "Current permit record required.",
            );
            const d = (
              await c.query(
                "select * from public.delivery_settings where store_id=$1",
                [s.store_id],
              )
            ).rows[0];
            must(
              d && (d.offers_delivery || d.offers_pickup),
              "FULFILLMENT_REQUIRED",
              "Configure fulfillment.",
            );
            if (d.offers_delivery)
              must(
                (
                  await c.query(
                    "select 1 from public.delivery_zone where settings_id=$1 and is_active",
                    [d.settings_id],
                  )
                ).rowCount,
                "COVERAGE_REQUIRED",
                "Configure delivery zones.",
              );
            for (const [type, v] of [
              ["terms", process.env.CANVAS_TERMS_VERSION],
              ["privacy_notice", process.env.CANVAS_PRIVACY_VERSION],
              ["supplier_terms", process.env.CANVAS_SUPPLIER_TERMS_VERSION],
            ]) {
              if (!v)
                throw new ApiError(
                  503,
                  "POLICY_NOT_CONFIGURED",
                  "Publication agreements unavailable.",
                );
              must(
                (
                  await c.query(
                    "select 1 from public.terms_acceptance where supplier_id=$1 and document_type=$2 and version=$3",
                    [a.id, type, v],
                  )
                ).rowCount,
                "AGREEMENT_REQUIRED",
                "Accept current agreements.",
              );
            }
          }
          const out = (
            await c.query(
              "update public.store set is_published=$2 where store_id=$1 returning store_id,is_published",
              [s.store_id, b.isPublished],
            )
          ).rows[0];
          await audit(c, {
            actor: a.id,
            action: "store_publication",
            published: b.isPublished,
          });
          return out;
        }),
      );
    }),
  );
  r.post(
    "/buyer/cart/items",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        b = z
          .object({
            productId: uuid,
            quantity: z.number().int().min(1).max(100000),
          })
          .strict()
          .parse(req.body);
      res.status(201).json(
        await transaction(pool, async (c) => {
          await c.query("select pg_advisory_xact_lock(hashtext($1))", [
            a.id + ":" + b.productId,
          ]);
          const p = (
            await c.query(
              "select p.* from public.product p join public.store s using(store_id) where p.product_id=$1 and s.is_published and p.status='active' for share of p",
              [b.productId],
            )
          ).rows[0];
          must(p, "PRODUCT_UNAVAILABLE", "Product unavailable.");
          const existing = (
            await c.query(
              "select quantity,removed_at from public.cart_item where buyer_id=$1 and product_id=$2 for update",
              [a.id, b.productId],
            )
          ).rows[0];
          const qty =
            (existing && !existing.removed_at ? existing.quantity : 0) +
            b.quantity;
          must(
            qty <= p.stock && qty <= 100000,
            "STOCK_SHORT",
            "Requested quantity exceeds stock.",
          );
          return (
            await c.query(
              "insert into public.cart_item(buyer_id,product_id,quantity,price_when_added) values($1,$2,$3,$4) on conflict(buyer_id,product_id) do update set quantity=excluded.quantity,removed_at=null returning *",
              [a.id, b.productId, qty, p.price_per_pack],
            )
          ).rows[0];
        }),
      );
    }),
  );
  r.patch(
    "/buyer/cart/items/:itemId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        b = z
          .object({ quantity: z.number().int().min(1).max(100000) })
          .strict()
          .parse(req.body);
      const item = (
        await pool.query(
          `update public.cart_item c set quantity=$3 from public.product p,public.store s where c.cart_item_id=$1 and c.buyer_id=$2 and c.product_id=p.product_id and p.store_id=s.store_id and s.is_published and p.status='active' and p.stock>=$3 and c.removed_at is null returning c.*`,
          [uuid.parse(req.params.itemId), a.id, b.quantity],
        )
      ).rows[0];
      must(
        item,
        "CART_ITEM_UNAVAILABLE",
        "Cart item or requested quantity unavailable.",
      );
      res.json(item);
    }),
  );
  r.delete(
    "/buyer/cart/items/:itemId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      await pool.query(
        "update public.cart_item set removed_at=coalesce(removed_at,clock_timestamp()) where cart_item_id=$1 and buyer_id=$2",
        [uuid.parse(req.params.itemId), a.id],
      );
      res.status(204).end();
    }),
  );
  r.delete(
    "/buyer/addresses/:id",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      await pool.query(
        "update public.delivery_address set archived_at=coalesce(archived_at,clock_timestamp()) where address_id=$1 and buyer_id=$2",
        [uuid.parse(req.params.id), a.id],
      );
      res.status(204).end();
    }),
  );
  r.put(
    "/buyer/cart/fulfillment/:storeId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer"),
        id = uuid.parse(req.params.storeId),
        b = z
          .object({
            method: z.enum(["delivery", "pickup"]),
            addressId: uuid.optional(),
          })
          .strict()
          .parse(req.body);
      const s = (
        await pool.query(
          "select d.* from public.delivery_settings d join public.store s using(store_id) where d.store_id=$1 and s.is_published",
          [id],
        )
      ).rows[0];
      must(
        s && (b.method === "pickup" ? s.offers_pickup : s.offers_delivery),
        "FULFILLMENT_UNAVAILABLE",
        "Choose an available fulfillment method.",
      );
      if (b.addressId)
        must(
          (
            await pool.query(
              "select 1 from public.delivery_address where address_id=$1 and buyer_id=$2 and archived_at is null",
              [b.addressId, a.id],
            )
          ).rowCount,
          "ADDRESS_INVALID",
          "Choose an owned address.",
        );
      res.json(
        (
          await pool.query(
            "insert into canvas_private.cart_fulfillment(buyer_id,store_id,method,address_id) values($1,$2,$3,$4) on conflict(buyer_id,store_id) do update set method=excluded.method,address_id=excluded.address_id returning *",
            [
              a.id,
              id,
              b.method,
              b.method === "delivery" ? (b.addressId ?? null) : null,
            ],
          )
        ).rows[0],
      );
    }),
  );
  r.patch(
    "/supplier/products/:id/inventory",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z
          .object({
            stock: z.number().int().min(0).max(100000),
            expectedStock: z.number().int().min(0).max(100000),
            maxDeliverableQty: z.number().int().min(0).max(100000),
          })
          .strict()
          .parse(req.body);
      res.json(
        await transaction(pool, async (c) => {
          const p = (
            await c.query(
              `select p.* from public.product p join public.store s using(store_id) where p.product_id=$1 and s.supplier_id=$2 and p.status<>'removed' for update of p`,
              [uuid.parse(req.params.id), a.id],
            )
          ).rows[0];
          if (!p) throw new ApiError(404, "NOT_FOUND", "Product unavailable.");
          if (p.stock !== b.expectedStock)
            throw new ApiError(
              409,
              "STALE_STOCK",
              "Inventory changed. Refresh the product before saving stock.",
            );
          const delta = b.stock - p.stock;
          const out = (
            await c.query(
              "update public.product set stock=$2,max_deliverable_qty=$3 where product_id=$1 returning *",
              [p.product_id, b.stock, b.maxDeliverableQty],
            )
          ).rows[0];
          if (delta)
            await c.query(
              "insert into canvas_private.inventory_movements(product_id,quantity,kind) values($1,$2,'adjust')",
              [p.product_id, delta],
            );
          await audit(c, {
            actor: a.id,
            action: "inventory_adjusted",
            productId: p.product_id,
            delta,
          });
          return out;
        }),
      );
    }),
  );
  r.patch(
    "/supplier/products/:id/price",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier"),
        b = z
          .object({
            price: money.refine((v) => cents(v) > 0n && cents(v) <= 100000000n),
          })
          .strict()
          .parse(req.body);
      const p = (
        await pool.query(
          `update public.product p set price_per_pack=$3 from public.store s where p.store_id=s.store_id and s.supplier_id=$1 and p.product_id=$2 and p.status<>'removed' returning p.*`,
          [a.id, uuid.parse(req.params.id), b.price],
        )
      ).rows[0];
      if (!p) throw new ApiError(404, "NOT_FOUND", "Product unavailable.");
      res.json(p);
    }),
  );
  r.delete(
    "/supplier/products/:id",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      await pool.query(
        `update public.product p set status='removed' from public.store s where p.store_id=s.store_id and s.supplier_id=$1 and p.product_id=$2`,
        [a.id, uuid.parse(req.params.id)],
      );
      res.status(204).end();
    }),
  );
  return r;
}
