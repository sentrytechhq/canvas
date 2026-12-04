import { createHash } from "node:crypto";
import type { Pool } from "pg";
import { z } from "zod";
import { transaction } from "../core/db";

const label = z.string().trim().min(1).max(100);
const spec = z.string().trim().min(1).max(100);
const unique = (values: string[]) => new Set(values).size === values.length;
const rule = z.discriminatedUnion("type", [
  z.object({ type: z.literal("number"), unit: label, minimum: z.number().positive(), maximum: z.number().positive() }).strict()
    .refine(value => value.minimum <= value.maximum, "Numeric bounds must be ordered."),
  z.object({ type: z.literal("enum"), values: z.array(z.string().trim().min(1).max(50)).min(1).refine(unique) }).strict(),
  z.object({ type: z.literal("choice"), values: z.array(z.string().trim().min(1).max(50)).refine(unique) }).strict(),
]);
const locationRow = z.object({
  province: label, city_municipality: label, barangay: label,
  province_code: z.string().regex(/^\d{10}$/),
  city_code: z.string().regex(/^\d{10}$/),
  barangay_code: z.string().regex(/^\d{10}$/),
}).strict();
const catalogRow = z.object({
  category: label.max(50), item_type: label.max(50),
  required_specs: z.array(spec).max(30).refine(unique),
  allowed_specs: z.array(spec).max(30).refine(unique),
  sale_units: z.array(label.max(30)).min(1).refine(unique),
  field_rules: z.record(spec, rule),
}).strict().superRefine((value, context) => {
  const keys = Object.keys(value.field_rules);
  if (value.required_specs.some(key => !value.allowed_specs.includes(key)) ||
      value.allowed_specs.some(key => !keys.includes(key)) ||
      keys.some(key => key !== "$countryOfOrigin" && !value.allowed_specs.includes(key)) ||
      value.field_rules.$countryOfOrigin?.type !== "enum") {
    context.addIssue({ code: "custom", message: "Complete specification and origin definitions are required." });
  }
});
const synonymRow = z.object({
  term: z.string().regex(/^[\p{L}\p{N}]+$/u).max(100),
  synonyms: z.array(label).min(1).refine(unique),
}).strict().refine(value => value.term === value.term.toLowerCase() && !value.synonyms.includes(value.term),
  "Use normalized lookup tokens and omit self references.");
const metadata = {
  version: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/),
  owner: label,
  frozenOn: z.iso.date(),
  sources: z.array(z.object({
    title: label, reference: z.string().trim().min(1).max(1000),
    retrievedOn: z.iso.date(), sha256: z.string().regex(/^[a-f0-9]{64}$/).optional(),
  }).strict()).min(1),
};
const dataset = z.discriminatedUnion("kind", [
  z.object({ ...metadata, kind: z.literal("locations"), rows: z.array(locationRow).min(1).max(50000) }).strict(),
  z.object({ ...metadata, kind: z.literal("catalog"), rows: z.array(catalogRow).min(1).max(10000) }).strict(),
  z.object({ ...metadata, kind: z.literal("synonyms"), rows: z.array(synonymRow).min(1).max(10000) }).strict(),
]);

export function parseReferenceData(input: unknown) {
  const value = dataset.parse(input);
  const keys = value.rows.map(row => {
    if ("barangay" in row) return JSON.stringify([row.province, row.city_municipality, row.barangay]);
    if ("category" in row) return JSON.stringify([row.category, row.item_type]);
    return row.term;
  });
  if (!unique(keys)) throw new Error("Duplicate dataset keys.");
  if (value.kind === "locations" && !unique(value.rows.map(row => row.barangay_code))) {
    throw new Error("Duplicate PSGC barangay codes.");
  }
  return value;
}

function canonical(value: unknown): string {
  if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
  if (value !== null && typeof value === "object") {
    return "{" + Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
      .map(([key, item]) => JSON.stringify(key) + ":" + canonical(item)).join(",") + "}";
  }
  return JSON.stringify(value);
}

function normalizedRows(rows: unknown[]) {
  return rows.map(canonical).sort();
}

export function referenceDigest(input: unknown) {
  return createHash("sha256").update(canonical(parseReferenceData(input))).digest("hex");
}

export async function importReferenceData(pool: Pool, input: unknown) {
  const value = parseReferenceData(input);
  const tables = { locations: "locations", catalog: "catalog_rules", synonyms: "search_synonyms" } as const;
  const columns = {
    locations: "province text, city_municipality text, barangay text",
    catalog: "category text, item_type text, required_specs text[], allowed_specs text[], sale_units text[], field_rules jsonb",
    synonyms: "term text, synonyms text[]",
  } as const;
  const names = columns[value.kind].split(", ").map(column => column.split(" ")[0]).join(", ");
  const rows = value.rows.map(row => "barangay" in row
    ? { province: row.province, city_municipality: row.city_municipality, barangay: row.barangay } : row);
  return transaction(pool, async client => {
    await client.query("select pg_advisory_xact_lock(hashtext($1))", ["reference:" + value.kind + ":" + value.version]);
    const existing = await client.query(`select ${names} from canvas_private.${tables[value.kind]} where dataset_version=$1`, [value.version]);
    if (existing.rows.length) {
      if (JSON.stringify(normalizedRows(existing.rows)) !== JSON.stringify(normalizedRows(rows))) {
        throw new Error("Dataset version already contains different rows. Use a new version.");
      }
      return { version: value.version, rows: rows.length, alreadyInstalled: true, sha256: referenceDigest(value) };
    }
    await client.query(
      `insert into canvas_private.${tables[value.kind]} (dataset_version, ${names})
       select $1, ${names} from jsonb_to_recordset($2::jsonb) as r(${columns[value.kind]})`,
      [value.version, JSON.stringify(rows)],
    );
    return { version: value.version, rows: rows.length, alreadyInstalled: false, sha256: referenceDigest(value) };
  });
}
