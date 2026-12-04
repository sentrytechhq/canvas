import { authClient } from "../core/security";
import { Router } from "express";
import type { Pool } from "pg";
import { z } from "zod";
import { wrap, actorFor } from "../core/http";
import { uuid, mobile, money } from "../core/validation";
import { ApiError, requireCondition as must } from "../core/errors";
import { transaction } from "../core/db";
import { catalog, location } from "../services/datasets";
import { appliedSynonyms, correctQuery, rank, SEARCH_VERSION, searchExpression, spellingLookups, tokens } from "../services/search";
import { cents } from "../core/money";
import { audit } from "../core/audit";
import { fingerprint } from "../core/crypto";
import { pageCursor, readCursor } from "../core/pagination";
import { policyVersions } from "../services/agreements";
import { shopFilterFields, shopJoins, shopColumns, validPriceRange } from '../services/shop-filters';
import { canonicalBrand } from '../services/choice-values';
const address = z
  .object({
    province: z.string().trim().min(1).max(100),
    cityMunicipality: z.string().trim().min(1).max(100),
    barangay: z.string().trim().min(1).max(100),
    street: z.string().trim().min(1).max(255),
  })
  .strict();
const product = z
  .object({
    name: z.string().trim().min(3).max(150),
    category: z.string().min(1).max(50),
    itemType: z.string().trim().min(1).max(50),
    specifications: z
      .record(
        z.string(),
        z.union([z.string().max(200), z.number().finite(), z.boolean()]),
      )
      .refine((v) => Object.keys(v).length <= 30),
    saleUnit: z.string().trim().min(1).max(30),
    brand: z.string().min(1).max(50),
    countryOfOrigin: z.string().min(1).max(56).default("Philippines"),
    piecesPerPack: z.number().int().min(1).max(10000),
    description: z.string().trim().min(10).max(2000),
    imagePaths: z.array(z.string().max(255)).min(1).max(9),
    pricePerPack: money.refine((v) => cents(v) > 0n && cents(v) <= 100000000n),
    stock: z.number().int().min(0).max(100000),
    maxDeliverableQty: z.number().int().min(0).max(100000),
    status: z.enum(["active", "inactive", "out_of_stock"]).default("active"),
  })
  .strict();
export function marketplaceRouter(pool: Pool) {
  const r = Router();
  r.get('/buyer/profile', wrap(async (req, res) => {
    const buyer = await actorFor(pool, req, 'buyer');
    const profile = (await pool.query('select buyer_id,full_name,mobile_number from public.buyer where buyer_id=$1', [buyer.id])).rows[0];
    if (!profile) throw new ApiError(404, 'NOT_FOUND', 'Buyer profile unavailable.');
    res.json({...profile, email: buyer.email});
  }));
  r.get('/buyer/shop-options', wrap(async (req, res) => {
    await actorFor(pool, req, 'buyer');
    const rows = (await pool.query(`select p.category,p.brand,s.city_municipality,min(d.lead_time_days)::int as lead_time_days,count(*)::int as product_count from public.product p join public.store s using(store_id) left join public.delivery_settings d using(store_id) where s.is_published and p.status in ('active','out_of_stock') and canvas_private.supplier_agreements(s.supplier_id,$1,$2,$3) group by p.category,p.brand,s.city_municipality order by count(*) desc,p.brand,p.category`, policyVersions())).rows;
    const unique = (key: string) => [...new Set(rows.map(row => row[key]).filter(Boolean))].sort();
    const brands = unique('brand').map(name => ({name, leadDays: Math.min(...rows.filter(row => row.brand === name && row.lead_time_days != null).map(row => row.lead_time_days))}));
    res.json({categories: unique('category'), brands: brands.map(brand => ({...brand, leadDays: Number.isFinite(brand.leadDays) ? brand.leadDays : null})), cities: unique('city_municipality')});
  }));
  r.get(
    "/buyer/products",
    wrap(async (req, res) => {
      const buyer = await actorFor(pool, req, "buyer");
      const b = z
        .object({
          ...shopFilterFields,
          q: z.string().trim().max(150).default(""),
          category: z.string().max(50).optional(),
          itemType: z.string().max(50).optional(),
          specificationFilters: z.string().max(4000).optional(),
          deliveryOnly: z.enum(["true", "false"]).default("false"),
          storeId: uuid.optional(),
          sort: z
            .enum(["relevance", "price_asc", "price_desc", "name", "latest"])
            .default("relevance"),
          limit: z.coerce.number().int().min(1).max(100).default(30),
          cursor: z.string().max(2000).optional(),
          offset: z.coerce.number().int().min(0).max(10000).default(0),
        })
        .strict()
        .parse(req.query);
      if (!validPriceRange(b.minPrice, b.maxPrice)) throw new ApiError(422, 'FILTER_INVALID', 'Minimum price cannot exceed maximum price.');
      if (b.coverageOnly === 'true' && !b.addressId) throw new ApiError(422, 'ADDRESS_REQUIRED', 'Choose a delivery address first.');
      let specifications: Record<string, string | number | boolean> = {};
      if (b.specificationFilters) {
        try {
          specifications = z
            .record(
              z.string().max(100),
              z.union([z.string().max(100), z.number().finite(), z.boolean()]),
            )
            .parse(JSON.parse(b.specificationFilters));
        } catch {
          throw new ApiError(
            422,
            "FILTER_INVALID",
            "Use a JSON object for specification filters.",
          );
        }
      }
      const filterHash = fingerprint({
        searchVersion: SEARCH_VERSION,
        synonymDataset: process.env.CANVAS_SYNONYM_DATASET_VERSION ?? null,
        q: b.q,
        category: b.category,
        itemType: b.itemType,
        specifications,
        deliveryOnly: b.deliveryOnly,
        storeId: b.storeId,
        sort: b.sort,
        limit: b.limit,
        categories: b.categories, brands: b.brands, cities: b.cities, minPrice: b.minPrice, maxPrice: b.maxPrice, shipping: b.shipping, addressId: b.addressId, coverageOnly: b.coverageOnly,
      });
      const offset = b.cursor ? readCursor(b.cursor, filterHash) : b.offset;
      const normalizedQuery = tokens(b.q).join(" ") || b.q.normalize("NFKC").toLowerCase().trim();
      let synonyms: Record<string, string[]> = {};
      if (b.q && process.env.CANVAS_SYNONYM_DATASET_VERSION) {
        const terms = (
          await pool.query(
            "select term,synonyms from canvas_private.search_synonyms where dataset_version=$1",
            [process.env.CANVAS_SYNONYM_DATASET_VERSION],
          )
        ).rows;
        synonyms = Object.fromEntries(terms.map((t) => [t.term, t.synonyms]));
      }
      const parameters: unknown[] = [
        normalizedQuery,
        b.category ?? null,
        b.storeId ?? null,
        searchExpression(normalizedQuery, synonyms),
        b.itemType ?? null,
        JSON.stringify(specifications),
        b.deliveryOnly === "true",
        b.sort,
        ...policyVersions(),
        b.categories?.length ? b.categories : null, b.brands?.length ? b.brands : null, b.cities?.length ? b.cities : null, b.minPrice ?? null, b.maxPrice ?? null, b.shipping, b.addressId ?? null, buyer.id, b.coverageOnly === "true",
      ];
      const source = `from public.product p join public.store s using(store_id) ${shopJoins}`;
      const eligible = `where s.is_published and canvas_private.supplier_agreements(s.supplier_id,$9,$10,$11) and p.status in ('active','out_of_stock') and ($2::text is null or p.category=$2) and ($3::uuid is null or p.store_id=$3)
   and ($5::text is null or p.item_type=$5) and p.specifications @> $6::jsonb and ($7::boolean=false or (p.max_deliverable_qty>0 and exists(select 1 from public.delivery_settings d where d.store_id=p.store_id and d.offers_delivery)))
   and ($12::text[] is null or p.category=any($12)) and ($13::text[] is null or p.brand=any($13)) and ($14::text[] is null or s.city_municipality=any($14))
   and ($15::numeric is null or p.price_per_pack>=$15) and ($16::numeric is null or p.price_per_pack<=$16)
   and ($17='any' or ($17='pickup' and d.offers_pickup and (not d.offers_delivery or p.max_deliverable_qty=0)) or ($17='delivery' and d.offers_delivery and not d.offers_pickup and p.max_deliverable_qty>0) or ($17='both' and d.offers_delivery and d.offers_pickup and p.max_deliverable_qty>0))
   and ($20::boolean=false or (d.offers_delivery and p.max_deliverable_qty>0 and zone.zone_count=1))`;
      const sql = `select p.*,s.store_name,${shopColumns},extensions.similarity(lower(p.name),lower($1)) as typo_score
        ${source}
        ${eligible}
        and ($1='' or p.product_id in (
          select search.product_id from canvas_private.product_search_documents search
            where search.document @@ to_tsquery('simple',$4)
          union
          select search.product_id from canvas_private.product_search_documents search
            where search.search_text like $21 escape '!'
          union
          select fuzzy.product_id from public.product fuzzy
            join canvas_private.product_search_documents document using(product_id)
            where lower(fuzzy.name) OPERATOR(extensions.%) $1
              and extensions.similarity(lower(fuzzy.name),$1)>=0.65
              and ($22='' or document.document @@ to_tsquery('simple',$22))
        ))
        order by case when $8='latest' then p.created_at end desc,
          case when $8='price_asc' then p.price_per_pack end asc,
          case when $8='price_desc' then p.price_per_pack end desc,
          case when $8='name' then p.name end asc,p.product_id`;
      const find = async (query: string) => {
        const values = [...parameters];
        values[0] = query;
        values[3] = searchExpression(query, synonyms);
        const escaped = query.replaceAll('!', '!!').replaceAll('%', '!%').replaceAll('_', '!_');
        const requiredWords = tokens(query).filter(term => !/\d/u.test(term)).join(" ");
        return (await pool.query(sql, [...values, '%' + escaped + '%', searchExpression(requiredWords, synonyms)])).rows;
      };
      let effectiveQuery = normalizedQuery;
      let suggestion: string | null = null;
      const queryTerms = spellingLookups(b.q);
      if (queryTerms.length) {
        const prefixes = [...new Set(tokens(b.q)
          .filter(term => term.length >= 4 && term.length <= 100 && !/\d/u.test(term))
          .map(term => [...term][0]! + "%"))];
        const prefixConditions = prefixes.map((_, index) => `v.term like $${22 + index}`).join(" or ");
        const vocabulary = (await pool.query(
          `select v.term,count(distinct v.product_id)::int as frequency
           ${source} join canvas_private.product_search_terms v on v.product_id=p.product_id
           ${eligible} and $1::text<>'' and $4::text is not null and $8::text is not null
           and (v.term=any($21::text[]) or v.term OPERATOR(extensions.%) any($21::text[]) or ${prefixConditions})
           group by v.term order by v.term`,
          [...parameters, queryTerms, ...prefixes],
        )).rows;
        suggestion = correctQuery(b.q, vocabulary, synonyms);
      }
      let rows = await find(suggestion ?? normalizedQuery);
      if (suggestion && rows.length) effectiveQuery = suggestion;
      else if (suggestion) {
        suggestion = null;
        rows = await find(normalizedQuery);
      }
      // Rank the complete eligible result set before slicing a page.
      const ranked = rank(
        effectiveQuery,
        rows.map((p) => ({
          id: p.product_id,
          text: p.description,
          fields: {
            name: p.name, brand: p.brand, category: p.category, itemType: p.item_type,
            specifications: JSON.stringify(p.specifications), store: p.store_name,
          },
        })),
        synonyms,
      );
      const scores = new Map(ranked.map((p) => [p.id, p.score]));
      rows.sort((a, b2) =>
        b.sort === "latest"
          ? new Date(b2.created_at).getTime() - new Date(a.created_at).getTime() || a.product_id.localeCompare(b2.product_id)
          : b.sort === "price_asc"
          ? Number(cents(a.price_per_pack) - cents(b2.price_per_pack)) || a.product_id.localeCompare(b2.product_id)
          : b.sort === "price_desc"
            ? Number(cents(b2.price_per_pack) - cents(a.price_per_pack)) || a.product_id.localeCompare(b2.product_id)
            : b.sort === "name"
              ? a.name.localeCompare(b2.name) ||
                a.product_id.localeCompare(b2.product_id)
              : scores.get(b2.product_id)! - scores.get(a.product_id)! ||
                b2.typo_score - a.typo_score ||
                a.product_id.localeCompare(b2.product_id),
      );
      const next = offset + b.limit < rows.length ? offset + b.limit : null;
      res.json({
        items: rows.slice(offset, offset + b.limit).map(withImages),
        nextCursor: next === null ? null : pageCursor(next, filterHash),
        candidateLimit: null,
        total: rows.length,
        search: {
          version: SEARCH_VERSION,
          query: b.q,
          effectiveQuery,
          suggestion,
          synonyms: rows.length ? appliedSynonyms(effectiveQuery, synonyms) : [],
        },
        synonymDataset: process.env.CANVAS_SYNONYM_DATASET_VERSION ?? null,
      });
    }),
  );
  r.get(
    "/buyer/products/:id",
    wrap(async (req, res) => {
      const buyer = await actorFor(pool, req, "buyer");
      const p = (
        await pool.query(
          `select p.*,s.store_name,${shopColumns} from public.product p join public.store s using(store_id) ${shopJoins.replaceAll('$18', '$5').replaceAll('$19', '$6')} where p.product_id=$1 and s.is_published and canvas_private.supplier_agreements(s.supplier_id,$2,$3,$4) and p.status in ('active','out_of_stock')`,
          [uuid.parse(req.params.id), ...policyVersions(), uuid.optional().parse(req.query.addressId) ?? null, buyer.id],
        )
      ).rows[0];
      if (!p) throw new ApiError(404, "NOT_FOUND", "Product unavailable.");
      res.json(withImages(p));
    }),
  );
  r.get(
    "/buyer/stores/:id",
    wrap(async (req, res) => {
      await actorFor(pool, req, "buyer");
      const id = uuid.parse(req.params.id);
      const s = (
        await pool.query(
          `select store_id,store_name,province,city_municipality,barangay,street,contact_number,description,logo_path,banner_path,case when exists(select 1 from public.business_permit p where p.supplier_id=s.supplier_id and p.is_current and p.expiry_date>=(clock_timestamp() at time zone 'Asia/Manila')::date) then 'recorded_current' else 'expired_or_missing' end as permit_status from public.store s where store_id=$1 and is_published and canvas_private.supplier_agreements(s.supplier_id,$2,$3,$4)`,
          [id, ...policyVersions()],
        )
      ).rows[0];
      if (!s) throw new ApiError(404, "NOT_FOUND", "Store unavailable.");
      res.json({
        ...s,
        logo_url: s.logo_path ? authClient().storage.from("catalog-images").getPublicUrl(s.logo_path).data.publicUrl : null,
        banner_url: s.banner_path ? authClient().storage.from("catalog-images").getPublicUrl(s.banner_path).data.publicUrl : null,
        hours: (
          await pool.query(
            "select day_of_week,is_closed,opening_time,closing_time from public.store_hours where store_id=$1",
            [id],
          )
        ).rows,
        fulfillment: (
          await pool.query(
            "select lead_time_days,offers_delivery,offers_pickup from public.delivery_settings where store_id=$1",
            [id],
          )
        ).rows[0],
      });
    }),
  );
  r.get(
    "/supplier/store",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      res.json(
        (
          await pool.query("select * from public.store where supplier_id=$1", [
            a.id,
          ])
        ).rows[0] ?? null,
      );
    }),
  );
  r.patch(
    "/supplier/store",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const b = address
        .extend({
          storeName: z.string().trim().min(3).max(80),
          contactNumber: mobile,
          description: z.string().trim().max(500),
          logoPath: z.string().max(255).optional(),
          bannerPath: z.string().max(255).optional(),
          isPublished: z.boolean(),
        })
        .strict()
        .parse(req.body);
      res.json(
        await transaction(pool, async (c) => {
          await location(c, b);
          const s = (
            await c.query(
              "select * from public.store where supplier_id=$1 for update",
              [a.id],
            )
          ).rows[0];
          must(s, "STORE_MISSING", "Registration Store is required.");
          if (b.bannerPath)
            must((await c.query("select 1 from canvas_private.uploads where owner_id=$1 and path=$2 and kind='banner'", [a.id, b.bannerPath])).rowCount,
              "FILE_INVALID", "Upload an owned banner first.");
          if (b.logoPath)
            must(
              (
                await c.query(
                  "select 1 from canvas_private.uploads where owner_id=$1 and path=$2 and kind='logo'",
                  [a.id, b.logoPath],
                )
              ).rowCount,
              "FILE_INVALID",
              "Upload an owned logo first.",
            );
          if (b.isPublished) {
            must(
              (
                await c.query(
                  "select 1 from public.business_permit where supplier_id=$1 and is_current",
                  [a.id],
                )
              ).rowCount,
              "PERMIT_REQUIRED",
              "A current permit record is required.",
            );
            const d = (
              await c.query(
                "select * from public.delivery_settings where store_id=$1",
                [s.store_id],
              )
            ).rows[0];
            must(
              d && (d.offers_pickup || d.offers_delivery),
              "SETUP_REQUIRED",
              "Configure fulfillment first.",
            );
            if (d.offers_delivery)
              must(
                (
                  await c.query(
                    "select 1 from public.delivery_zone where settings_id=$1",
                    [d.settings_id],
                  )
                ).rowCount,
                "COVERAGE_REQUIRED",
                "Configure delivery zones first.",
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
                "Accept current agreements first.",
              );
            }
          }
          const out = (
            await c.query(
              "update public.store set store_name=$2,province=$3,city_municipality=$4,barangay=$5,street=$6,contact_number=$7,description=$8,logo_path=$9,is_published=$10,banner_path=$11 where store_id=$1 returning *",
              [
                s.store_id,
                b.storeName,
                b.province,
                b.cityMunicipality,
                b.barangay,
                b.street,
                b.contactNumber,
                b.description,
                b.logoPath === undefined ? s.logo_path : b.logoPath || null,
                b.isPublished,
                b.bannerPath === undefined ? s.banner_path : b.bannerPath || null,
              ],
            )
          ).rows[0];
          await audit(c, {
            actor: a.id,
            action: "store_updated",
            storeId: s.store_id,
          });
          return out;
        }),
      );
    }),
  );
  r.put(
    "/supplier/store/fulfillment",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const b = z
        .object({
          leadTimeDays: z.number().int().min(0).max(14),
          offersDelivery: z.boolean(),
          offersPickup: z.boolean(),
          zones: z
            .array(
              z
                .object({
                  name: z.string().trim().min(2).max(50),
                  serviceAreas: z
                    .array(z.string().min(1).max(100))
                    .min(1)
                    .max(200),
                  fee: money.refine((v) => cents(v) <= 1000000n),
                })
                .strict(),
            )
            .max(20),
        })
        .strict()
        .parse(req.body);
      must(
        b.offersDelivery || b.offersPickup,
        "FULFILLMENT_REQUIRED",
        "Enable delivery or pickup.",
      );
      must(
        !b.offersDelivery || b.zones.length,
        "COVERAGE_REQUIRED",
        "Add a delivery zone.",
      );
      const areas = b.zones.flatMap((v) => v.serviceAreas);
      must(
        new Set(areas).size === areas.length &&
          new Set(b.zones.map((v) => v.name.toLowerCase())).size ===
            b.zones.length,
        "OVERLAPPING_ZONES",
        "Service areas and zone names must be unique.",
      );
      res.json(
        await transaction(pool, async (c) => {
          const s = (
            await c.query(
              "select store_id from public.store where supplier_id=$1 for update",
              [a.id],
            )
          ).rows[0];
          must(s, "STORE_MISSING", "Registration Store required.");
          if (areas.length) {
            const v = process.env.CANVAS_LOCATION_DATASET_VERSION;
            if (!v)
              throw new ApiError(
                503,
                "LOCATION_DATASET_PENDING",
                "Delivery coverage dataset unavailable.",
              );
            for (const city of areas)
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
          }
          const d = (
            await c.query(
              `insert into public.delivery_settings(store_id,lead_time_days,offers_delivery,offers_pickup) values($1,$2,$3,$4) on conflict(store_id) do update set lead_time_days=excluded.lead_time_days,offers_delivery=excluded.offers_delivery,offers_pickup=excluded.offers_pickup returning *`,
              [s.store_id, b.leadTimeDays, b.offersDelivery, b.offersPickup],
            )
          ).rows[0];
          // Keep historical zone rows; only active zones participate in new quotes.
          await c.query(
            "update public.delivery_zone set is_active=false where settings_id=$1",
            [d.settings_id],
          );
          for (const zone of b.zones)
            await c.query(
              `insert into public.delivery_zone(settings_id,zone_name,service_areas,delivery_fee,is_active) values($1,$2,$3,$4,true) on conflict(settings_id,lower(zone_name)) do update set service_areas=excluded.service_areas,delivery_fee=excluded.delivery_fee,is_active=true`,
              [d.settings_id, zone.name, zone.serviceAreas, zone.fee],
            );
          await audit(c, {
            actor: a.id,
            action: "fulfillment_updated",
            storeId: s.store_id,
          });
          return d;
        }),
      );
    }),
  );
  r.get(
    "/supplier/products",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      res.json({
        items: (
          await pool.query(
            "select p.*, (select count(distinct oi.order_id)::int from public.order_item oi join public.orders o using(order_id) where oi.product_id=p.product_id and o.store_id=p.store_id and o.order_status not in ('completed','cancelled','declined')) as open_order_count from public.product p join public.store s using(store_id) where s.supplier_id=$1 order by p.created_at desc limit 100",
            [a.id],
          )
        ).rows,
      });
    }),
  );
  const saveProduct = (update: boolean) =>
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const parsed = update
        ? product
            .partial()
            .extend({
              expectedStock: z.number().int().min(0).max(100000).optional(),
              countryOfOrigin: z.string().min(1).max(56).optional(),
              status: z.enum(["active", "inactive", "out_of_stock"]).optional(),
            })
            .parse(req.body)
        : { ...product.parse(req.body), expectedStock: undefined };
      const { expectedStock, ...input } = parsed;
      const id = update ? uuid.parse(req.params.id) : null;
      const out = await transaction(pool, async (c) => {
        const s = (
          await c.query(
            "select * from public.store where supplier_id=$1 for share",
            [a.id],
          )
        ).rows[0];
        must(s, "STORE_MISSING", "Registration Store required.");
        must(
          s.province &&
            s.city_municipality &&
            s.barangay &&
            s.street &&
            s.contact_number,
          "STORE_SETUP_REQUIRED",
          "Complete Store setup before adding products.",
        );
        must(
          (
            await c.query(
              "select 1 from public.delivery_settings where store_id=$1",
              [s.store_id],
            )
          ).rowCount,
          "FULFILLMENT_REQUIRED",
          "Configure Store fulfillment first.",
        );
        const old = id
          ? (
              await c.query(
                "select * from public.product where product_id=$1 and store_id=$2 and status<>'removed' for update",
                [id, s.store_id],
              )
            ).rows[0]
          : null;
        if (id) must(old, "PRODUCT_UNAVAILABLE", "Owned product required.");
        if (id && input.stock !== undefined && expectedStock !== old.stock)
          throw new ApiError(
            409,
            "STALE_STOCK",
            "Inventory changed. Refresh the product before saving stock.",
          );
        const b = product.parse({
          ...(old
            ? {
                name: old.name,
                category: old.category,
                itemType: old.item_type,
                specifications: old.specifications,
                saleUnit: old.sale_unit,
                brand: old.brand,
                countryOfOrigin: old.country_of_origin,
                piecesPerPack: old.pieces_per_pack,
                description: old.description,
                imagePaths: old.image_paths,
                pricePerPack: old.price_per_pack,
                stock: old.stock,
                maxDeliverableQty: old.max_deliverable_qty,
                status: old.status,
              }
            : {}),
          ...input,
        });
        b.brand = await canonicalBrand(c, a.id, b.brand);
        await catalog(c, b);
        must(
          new Set(b.imagePaths).size === b.imagePaths.length,
          "DUPLICATE_IMAGE",
          "Each image can appear once.",
        );
        for (const path of b.imagePaths)
          must(
            (
              await c.query(
                "select 1 from canvas_private.uploads where owner_id=$1 and path=$2 and kind='product'",
                [a.id, path],
              )
            ).rowCount,
            "FILE_INVALID",
            "Upload an owned product image first.",
          );
        const fields = {
          name: b.name,
          category: b.category,
          item_type: b.itemType,
          specifications: b.specifications,
          sale_unit: b.saleUnit,
          brand: b.brand,
          country_of_origin: b.countryOfOrigin,
          pieces_per_pack: b.piecesPerPack,
          description: b.description,
          image_paths: b.imagePaths,
          price_per_pack: b.pricePerPack,
          stock: b.stock,
          max_deliverable_qty: b.maxDeliverableQty,
          status: b.status,
        };
        const keys = Object.keys(fields),
          values = Object.values(fields);
        let p;
        if (id) {
          p = (
            await c.query(
              `update public.product set ${keys.map((k, i) => `${k}=$${i + 3}`).join(",")} where product_id=$1 and store_id=$2 and status<>'removed' returning *`,
              [id, s.store_id, ...values],
            )
          ).rows[0];
          must(p, "PRODUCT_UNAVAILABLE", "Owned active record required.");
        } else
          p = (
            await c.query(
              `insert into public.product(store_id,${keys.join(",")}) values($1,${keys.map((_, i) => "$" + (i + 2)).join(",")}) returning *`,
              [s.store_id, ...values],
            )
          ).rows[0];
        if (old && b.stock !== old.stock) {
          const delta = b.stock - old.stock;
          await c.query(
            "insert into canvas_private.inventory_movements(product_id,quantity,kind) values($1,$2,'adjust')",
            [p.product_id, delta],
          );
          await audit(c, {actor: a.id, action: "inventory_adjusted", productId: p.product_id, delta});
        }
        await audit(c, {
          actor: a.id,
          action: "product_saved",
          productId: p.product_id,
        });
        return p;
      });
      res.status(update ? 200 : 201).json(out);
    });
  r.post("/supplier/products", saveProduct(false));
  r.put("/supplier/products/:id", saveProduct(true));
  r.patch("/supplier/products/:id", saveProduct(true));
  r.patch(
    "/supplier/products/:id/status",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "supplier");
      const b = z
        .object({
          status: z.enum(["active", "inactive", "out_of_stock", "removed"]),
        })
        .strict()
        .parse(req.body);
      const p = (
        await pool.query(
          `update public.product p set status=$3 from public.store s where p.store_id=s.store_id and s.supplier_id=$1 and p.product_id=$2 and p.status<>'removed' returning p.*`,
          [a.id, uuid.parse(req.params.id), b.status],
        )
      ).rows[0];
      if (!p) throw new ApiError(404, "NOT_FOUND", "Product unavailable.");
      res.json(p);
    }),
  );
  r.get(
    "/buyer/cart",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      const items = (
        await pool.query(
          `select c.*,p.name,p.price_per_pack,p.sale_unit,p.item_type,p.specifications,p.image_paths,p.stock,p.status,p.max_deliverable_qty,d.lead_time_days,d.offers_delivery,d.offers_pickup,s.is_published,s.store_id,s.store_name,(p.price_per_pack<>c.price_when_added) as price_changed from public.cart_item c join public.product p using(product_id) join public.store s using(store_id) left join public.delivery_settings d using(store_id) where c.buyer_id=$1 and c.removed_at is null order by c.created_at,c.cart_item_id`,
          [a.id],
        )
      ).rows;
      const choices = (
        await pool.query(
          "select store_id,method,address_id from canvas_private.cart_fulfillment where buyer_id=$1",
          [a.id],
        )
      ).rows;
      const groups = [...new Set(items.map((i) => i.store_id))].map((id) => ({
        storeId: id,
        storeName: items.find((i) => i.store_id === id)!.store_name,
        leadTimeDays: items.find((i) => i.store_id === id)!.lead_time_days,
        offersDelivery: items.find((i) => i.store_id === id)!.offers_delivery,
        offersPickup: items.find((i) => i.store_id === id)!.offers_pickup,
        items: items.filter((i) => i.store_id === id).map(withImages),
        fulfillment: choices.find((c) => c.store_id === id) ?? null,
      }));
      res.json({ items, groups });
    }),
  );
  r.delete('/buyer/cart/stores/:storeId', wrap(async (req, res) => {
    const buyer = await actorFor(pool, req, 'buyer');
    await pool.query('update public.cart_item c set removed_at=coalesce(c.removed_at,clock_timestamp()) from public.product p where c.product_id=p.product_id and c.buyer_id=$1 and p.store_id=$2', [buyer.id, uuid.parse(req.params.storeId)]);
    res.status(204).end();
  }));
  r.put(
    "/buyer/cart/items/:productId",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      const id = uuid.parse(req.params.productId);
      const b = z
        .object({ quantity: z.number().int().min(1).max(100000) })
        .strict()
        .parse(req.body);
      res.json(
        await transaction(pool, async (c) => {
          const p = (
            await c.query(
              `select p.* from public.product p join public.store s using(store_id) where p.product_id=$1 and p.status='active' and s.is_published for share of p`,
              [id],
            )
          ).rows[0];
          must(
            p && p.stock >= b.quantity,
            "PRODUCT_UNAVAILABLE",
            "Product or quantity unavailable.",
          );
          return (
            await c.query(
              `insert into public.cart_item(buyer_id,product_id,quantity,price_when_added) values($1,$2,$3,$4) on conflict(buyer_id,product_id) do update set quantity=excluded.quantity,removed_at=null returning *`,
              [a.id, id, b.quantity, p.price_per_pack],
            )
          ).rows[0];
        }),
      );
    }),
  );
  r.post(
    "/buyer/cart/items/:productId/remove",
    wrap(async (req, res) => {
      const a = await actorFor(pool, req, "buyer");
      await pool.query(
        "update public.cart_item set removed_at=clock_timestamp() where buyer_id=$1 and product_id=$2",
        [a.id, uuid.parse(req.params.productId)],
      );
      res.status(204).end();
    }),
  );
  return r;
}

function withImages<T extends { image_paths: string[] }>(product: T) {
  const bucket = authClient().storage.from("catalog-images");
  return { ...product, image_urls: product.image_paths.map(path => bucket.getPublicUrl(path).data.publicUrl) };
}
