/** Opt-in search acceptance. Uses real catalog data and an explicit auth double.
 * All work is rolled back. One test creates uncommitted LED fixture products.
 */
import "../src/core/environment";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import express from "express";
import request from "supertest";
import type { Pool, PoolClient } from "pg";
import { createPool } from "../src/core/db";
import { marketplaceRouter } from "../src/routes/marketplace";
import { contractAliases } from "../src/routes/aliases";

vi.mock("../src/core/http", async original => ({
  ...await original<typeof import("../src/core/http")>(),
  actorFor: vi.fn(async () => ({
    id: "10000000-0000-4000-8000-000000000001", role: "buyer",
    sessionId: "search-readonly-check", token: "",
  })),
}));

const enabled = process.env.CANVAS_VERIFY_SEARCH === "canvas-dev";
describe.skipIf(!enabled)("SEA-01 through SEA-04 live acceptance", () => {
  let pool: Pool;
  let client: PoolClient;
  const app = express();
  const samples: { query: string; milliseconds: number; total: number }[] = [];
  const check = (name: string, run: () => Promise<void>) => it(name, run, 60000);
  let lastSearch: { sql: string; values: unknown[] } | undefined;
  async function search(query: Record<string, string>) {
    const started = performance.now();
    const response = await request(app).get("/catalog/products").query({ limit: "100", ...query });
    samples.push({
      query: query.q ?? "", milliseconds: Math.round(performance.now() - started),
      total: response.body.total ?? 0,
    });
    return response;
  }
  beforeAll(async () => {
    expect(new URL(process.env.SUPABASE_URL!).hostname).toBe("qxjmhxhavbjpgxuvolga.supabase.co");
    pool = createPool();
    client = await pool.connect();
    await client.query("begin transaction isolation level repeatable read");
    const db = {
      query: async (sql: string, values?: unknown[]) => {
        if (sql.includes("as typo_score")) lastSearch = { sql, values: values! };
        return client.query(sql, values);
      },
    } as unknown as Pool;
    app.use(contractAliases, marketplaceRouter(db));
    app.use((error: any, _req: any, res: any, _next: any) =>
      res.status(error.status ?? 500).json({ error: error.message }));
  });
  afterAll(async () => {
    console.log("SEARCH_ACCEPTANCE_TIMINGS", JSON.stringify(samples));
    if (client) { await client.query("rollback"); client.release(); }
    await pool?.end();
  });

  check("SEA-01 indexes cover every existing product and stay server-only", async () => {
    const result = await client.query(
      "select (select count(*)::int from public.product) as products,(select count(*)::int from canvas_private.product_search_documents) as documents,has_table_privilege('anon','canvas_private.product_search_documents','select') as exposed",
    );
    expect(result.rows[0].documents).toBe(result.rows[0].products);
    expect(result.rows[0].exposed).toBe(false);
  });

  check("SEA-01 uses matching full-text and vocabulary indexes", async () => {
    await client.query("set local enable_seqscan=off");
    const textPlan = await client.query(
      "explain (analyze,buffers,format json) select product_id from canvas_private.product_search_documents where document @@ to_tsquery('simple','led & bulb')",
    );
    const wordPlan = await client.query(
      "explain (analyze,buffers,format json) select term from canvas_private.product_search_terms where term operator(extensions.%) 'cemnt'",
    );
    const prefixPlan = await client.query(
      "explain (analyze,buffers,format json) select term from canvas_private.product_search_terms where term like 'ce%'",
    );
    await client.query("set local enable_seqscan=on");
    expect(JSON.stringify(textPlan.rows)).toContain("product_search_document_gin");
    expect(JSON.stringify(wordPlan.rows)).toContain("product_search_terms_trigram");
    expect(JSON.stringify(prefixPlan.rows)).toContain("product_search_terms_prefix");
    console.log("SEARCH_INDEX_EXECUTION_MS", JSON.stringify({
      fullText: textPlan.rows[0]["QUERY PLAN"][0]["Execution Time"],
      vocabulary: wordPlan.rows[0]["QUERY PLAN"][0]["Execution Time"],
      prefix: prefixPlan.rows[0]["QUERY PLAN"][0]["Execution Time"],
    }));
  });

  check("SEA-01 filters LED bulb results and sorts prices before paging", async () => {
    await client.query("savepoint led_fixtures");
    try {
      for (const price of [150, 80, 120]) {
        await client.query(
          `insert into public.product(product_id,store_id,name,category,item_type,specifications,sale_unit,brand,pieces_per_pack,description,image_paths,price_per_pack,stock,max_deliverable_qty,status,country_of_origin)
           select gen_random_uuid(),p.store_id,'LED Bulb search fixture','Search Fixture Lighting',p.item_type,p.specifications,p.sale_unit,p.brand,p.pieces_per_pack,
             'Uncommitted fixture for LED bulb search acceptance',p.image_paths,$1,10,10,'active',p.country_of_origin
           from public.product p join public.store s using(store_id) where s.is_published and p.status='active' limit 1`, [price],
        );
      }
    const first = await search({ q: "led bulb" });
    expect(first.status, JSON.stringify(first.body.error)).toBe(200);
    expect(first.body.items.length).toBeGreaterThan(0);
    const category = first.body.items[0].category;
    const filtered = await search({ q: "led bulb", category, sort: "price_asc" });
    expect(filtered.status).toBe(200);
    expect(filtered.body.items.every((row: any) => row.category === category)).toBe(true);
    const prices = filtered.body.items.map((row: any) => Number(row.price_per_pack));
    expect(prices).toEqual([80, 120, 150]);
    } finally { await client.query("rollback to savepoint led_fixtures"); }
  });

  check("SEA-02 returns cement products and a correction for cemnt", async () => {
    const response = await search({ q: "cemnt" });
    expect(response.status, JSON.stringify(response.body.error)).toBe(200);
    expect(response.body.search.suggestion).toBe("cement");
    expect(response.body.search.effectiveQuery).toBe("cement");
    expect(response.body.items.some((row: any) => /cement/i.test(row.name))).toBe(true);
    expect(response.body.search.version).toBe("sea-v3");
  });

  check("SEA-02 corrects the two-error searches reported from the phone", async () => {
    for (const q of ["cemt", "caemnt"]) {
      const response = await search({q});
      expect(response.status, JSON.stringify(response.body.error)).toBe(200);
      expect(response.body.search.suggestion, q).toBe("cement");
      expect(response.body.items.some((row: any) => /cement/i.test(row.name)), q).toBe(true);
    }
  });

  check("SEA-01 corrections preserve category, price, and store restrictions", async () => {
    const all = await search({q: "cement"});
    const product = all.body.items[0];
    const filtered = await search({
      q: "cemt", category: product.category, storeId: product.store_id,
      minPrice: product.price_per_pack, maxPrice: product.price_per_pack, sort: "price_asc",
    });
    expect(filtered.status).toBe(200);
    expect(filtered.body.total).toBeGreaterThan(0);
    expect(filtered.body.items.every((row: any) => row.category === product.category
      && row.store_id === product.store_id && Number(row.price_per_pack) === Number(product.price_per_pack))).toBe(true);
    const excluded = await search({q: "cemt", category: "Paints and Coatings"});
    expect(excluded.status).toBe(200);
    expect(excluded.body.items).toEqual([]);
    expect(excluded.body.search.suggestion).toBeNull();
  });

  check("SEA-02 handles swapped letters and retains filters when accepting a correction", async () => {
    const swapped = await search({ q: "ceemnt" });
    expect(swapped.status).toBe(200);
    expect(swapped.body.search.suggestion).toBe("cement");
    const category = swapped.body.items[0].category;
    const typo = await search({ q: "cemnt", category, sort: "price_asc" });
    const accepted = await search({ q: "cement", category, sort: "price_asc" });
    expect(typo.body.items.map((row: any) => row.product_id))
      .toEqual(accepted.body.items.map((row: any) => row.product_id));
    expect(accepted.body.search.suggestion).toBeNull();
  });

  check("SEA-02 retains long product-name and store-name typo behavior", async () => {
    const product = await search({ q: "Hafele Door Closer 489.30.00l" });
    expect(product.status).toBe(200);
    expect(product.body.items.some((row: any) => row.name === "Hafele Door Closer 489.30.001")).toBe(true);
    const store = await search({ q: "BuilderHnt" });
    expect(store.status).toBe(200);
    expect(store.body.items.some((row: any) => /BuilderHunt/i.test(row.store_name))).toBe(true);
  });

  check("SEA-03 ranks white paint and keeps ties stable on repeated searches", async () => {
    const first = await search({ q: "white paint" });
    const second = await search({ q: "white paint" });
    expect(first.status).toBe(200);
    expect(first.body.total).toBeGreaterThan(0);
    expect(first.body.items[0].name.toLowerCase()).toContain("white");
    expect(first.body.items[0].category.toLowerCase()).toContain("paint");
    expect(first.body.items.map((row: any) => row.product_id))
      .toEqual(second.body.items.map((row: any) => row.product_id));
    expect(lastSearch!.sql).not.toMatch(/limit\s+500/i);
    expect(first.body.candidateLimit).toBeNull();
  });

  check("SEA-03 applies field weighting through the API, including repeated descriptions", async () => {
    await client.query("savepoint ranking_fixtures");
    try {
      for (const [name, description] of [
        ["White Paint", "Suitable for interior walls"],
        ["Brush", "white paint ".repeat(40)],
      ]) {
        await client.query(
          `insert into public.product(product_id,store_id,name,category,item_type,specifications,sale_unit,brand,pieces_per_pack,description,image_paths,price_per_pack,stock,max_deliverable_qty,status,country_of_origin)
           select gen_random_uuid(),p.store_id,$1,'Search Accuracy Fixture',p.item_type,'{}'::jsonb,p.sale_unit,'Generic',p.pieces_per_pack,
             $2,p.image_paths,100,10,10,'active',p.country_of_origin
           from public.product p join public.store s using(store_id) where s.is_published and p.status='active' limit 1`,
          [name, description],
        );
      }
      const response = await search({q: "white paint", category: "Search Accuracy Fixture"});
      expect(response.status).toBe(200);
      expect(response.body.total).toBe(2);
      expect(response.body.items[0].name).toBe("White Paint");
    } finally {
      await client.query("rollback to savepoint ranking_fixtures");
    }
  });

  check("SEA-03 returns complete nonduplicated pages with price ties", async () => {
    const all = await search({ q: "cement", sort: "price_asc" });
    const seen: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await search({ q: "cement", sort: "price_asc", limit: "2", ...(cursor ? {cursor} : {}) });
      expect(page.status).toBe(200);
      seen.push(...page.body.items.map((row: any) => row.product_id));
      cursor = page.body.nextCursor ?? undefined;
      expect(seen.length).toBeLessThanOrEqual(all.body.total);
    } while (cursor);
    expect(seen).toEqual(all.body.items.map((row: any) => row.product_id));
    expect(new Set(seen).size).toBe(seen.length);
  });

  check("SEA-04 returns the visible semento expansion and the same cement matches", async () => {
    const response = await search({ q: "semento" });
    expect(response.status).toBe(200);
    expect(response.body.synonymDataset).toBe("canvas-search-synonyms-v2");
    expect(response.body.search.synonyms).toContainEqual({term: "semento", alternatives: ["cement"]});
    expect(response.body.items.some((row: any) => /cement/i.test(row.name))).toBe(true);
  });

  check("SEA-04 keeps all six BuilderHunt mappings working", async () => {
    for (const q of ["pinto", "pintuan", "bintana", "doorknob", "doorcloser", "doorstopper"]) {
      const response = await search({ q });
      expect(response.status).toBe(200);
      expect(response.body.total, q).toBeGreaterThan(0);
      expect(response.body.search.synonyms.some((row: any) => row.term === q)).toBe(true);
    }
  });

  check("all algorithms preserve mixed terms, normalization, and useful empty states", async () => {
    for (const q of ["semento holcim", "SEMENTO, HOLCIM!", "ＳＥＭＥＮＴＯ holcim"]) {
      const response = await search({ q });
      expect(response.status).toBe(200);
      expect(response.body.total).toBeGreaterThan(0);
      expect(response.body.items.every((row: any) => /holcim/i.test(row.name))).toBe(true);
    }
    for (const q of ["unrelatedzzzz", "cement nonexistentzzzz", "' | & ! : *"]) {
      const response = await search({ q });
      expect(response.status).toBe(200);
      expect(response.body.items, q).toEqual([]);
      expect(response.body.search.suggestion).toBeNull();
    }
    const conflicting = await search({q: "white red paint"});
    expect(conflicting.status).toBe(200);
    expect(conflicting.body.items.every((row: any) =>
      /white/i.test(JSON.stringify(row)) && /red/i.test(JSON.stringify(row)))).toBe(true);
  });

  check("pagination rejects a cursor reused with different filters", async () => {
    const first = await search({ q: "cement", limit: "1" });
    expect(first.body.nextCursor).toBeTruthy();
    const changed = await search({ q: "paint", limit: "1", cursor: first.body.nextCursor });
    expect(changed.status).toBe(422);
  });

  check("SEA-01 search documents follow product edits and store renames", async () => {
    await client.query("savepoint search_sync");
    try {
      const product = (await client.query("select product_id,store_id from public.product order by product_id limit 1")).rows[0];
      const marker = "searchsyncverification";
      await client.query("update public.product set name=$2 where product_id=$1", [product.product_id, marker]);
      const word = await client.query(
        "select 1 from canvas_private.product_search_terms where product_id=$1 and term=$2",
        [product.product_id, marker],
      );
      expect(word.rowCount).toBe(1);
      await client.query("update public.store set store_name=$2 where store_id=$1", [product.store_id, "Search Store Verification"]);
      const document = (await client.query(
        "select search_text from canvas_private.product_search_documents where product_id=$1",
        [product.product_id],
      )).rows[0];
      expect(document.search_text).toContain(marker);
      expect(document.search_text).toContain("search store verification");
    } finally {
      await client.query("rollback to savepoint search_sync");
    }
  });

  check("records an end-to-end query plan using the ordinary planner", async () => {
    await search({ q: "cemnt" });
    const plan = await client.query("explain (analyze,buffers,format json) " + lastSearch!.sql, lastSearch!.values);
    const details = plan.rows[0]["QUERY PLAN"][0];
    expect(Number.isFinite(details["Execution Time"])).toBe(true);
    console.log("SEARCH_ROUTE_PLAN", JSON.stringify({
      executionMilliseconds: details["Execution Time"],
      planningMilliseconds: details["Planning Time"],
      indexes: JSON.stringify(details).match(/"Index Name":"[^"]+"/g),
    }));
  });
});
