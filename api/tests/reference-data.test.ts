import { describe, expect, it } from "vitest";
import type { Pool } from "pg";
import { importReferenceData, parseReferenceData, referenceDigest } from "../src/services/reference-data";
import { catalog } from "../src/services/datasets";

const dictionary = {
  kind: "synonyms", version: "TEST-ONLY", owner: "Controlled test",
  frozenOn: "2026-11-18",
  sources: [{ title: "Isolated test fixture", reference: "test fixture", retrievedOn: "2026-11-18" }],
  rows: [{ term: "semento", synonyms: ["cement"] }],
};

describe("reference dataset integrity", () => {
  it("enforces positive numeric specifications with at most two decimals", async () => {
    const { vi } = await import("vitest");
    vi.stubEnv("CANVAS_CATALOG_DATASET_VERSION", "TEST-ONLY");
    const pool = { query: async () => ({ rows: [{ sale_units: ["piece"], required_specs: ["size"],
      allowed_specs: ["size"], field_rules: { size: { type: "number", minimum: 0, maximum: 100 },
        $countryOfOrigin: { values: ["Philippines"] } } }] }) } as unknown as Pool;
    const input = { category: "TEST", itemType: "TEST", saleUnit: "piece", countryOfOrigin: "Philippines" };
    try {
      await expect(catalog(pool, { ...input, specifications: { size: 0.29 } })).resolves.toBeUndefined();
      await expect(catalog(pool, { ...input, specifications: { size: 0 } })).rejects.toThrow();
      await expect(catalog(pool, { ...input, specifications: { size: 1.001 } })).rejects.toThrow();
    } finally {
      vi.unstubAllEnvs();
    }
  });
  it("rejects missing provenance, duplicate keys and empty installations", () => {
    expect(() => parseReferenceData({ ...dictionary, sources: [] })).toThrow();
    expect(() => parseReferenceData({ ...dictionary, rows: [] })).toThrow();
    expect(() => parseReferenceData({ ...dictionary, rows: [...dictionary.rows, ...dictionary.rows] })).toThrow();
  });
  it("binds the digest to content and provenance independent of object key order", () => {
    expect(referenceDigest(dictionary)).toBe(referenceDigest({ ...dictionary, rows: [{ synonyms: ["cement"], term: "semento" }] }));
    expect(referenceDigest(dictionary)).not.toBe(referenceDigest({ ...dictionary, owner: "Different owner" }));
  });
  it("requires complete numeric boundaries and origin definitions", () => {
    const catalog = { ...dictionary, kind: "catalog", rows: [{ category: "TEST", item_type: "TEST",
      required_specs: ["size"], allowed_specs: ["size"], sale_units: ["piece"],
      field_rules: { size: { type: "number", unit: "mm", minimum: 10, maximum: 1 },
        $countryOfOrigin: { type: "enum", values: ["Philippines"] } } }] };
    expect(() => parseReferenceData(catalog)).toThrow();
    catalog.rows[0].field_rules.size.maximum = 20;
    expect(parseReferenceData(catalog).kind).toBe("catalog");
  });
  it("reuses identical installed rows and rolls back changed versions", async () => {
    const queries: string[] = [];
    let rows = dictionary.rows;
    const client = { query: async (sql: string) => {
      queries.push(sql);
      return { rows: sql.startsWith("select term") ? rows : [] };
    }, release: () => {} };
    const pool = { connect: async () => client } as unknown as Pool;
    expect((await importReferenceData(pool, dictionary)).alreadyInstalled).toBe(true);
    expect(queries).toContain("COMMIT");
    queries.length = 0;
    rows = [{ term: "semento", synonyms: ["different"] }];
    await expect(importReferenceData(pool, dictionary)).rejects.toThrow("different rows");
    expect(queries).toContain("ROLLBACK");
    expect(queries.some(query => query.startsWith("insert"))).toBe(false);
  });
});
