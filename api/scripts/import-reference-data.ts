import "dotenv/config";
import { readFileSync } from "node:fs";
import { createPool } from "../src/core/db";
import { importReferenceData, parseReferenceData, referenceDigest } from "../src/services/reference-data";

async function main() {
  const [file, ...flags] = process.argv.slice(2);
  if (!file || flags.some(flag => flag !== "--apply-canvas-dev")) {
    throw new Error("Provide a dataset JSON path, optionally followed by --apply-canvas-dev.");
  }
  const input = parseReferenceData(JSON.parse(readFileSync(file, "utf8")));
  if (!flags.includes("--apply-canvas-dev")) {
    console.log(JSON.stringify({ kind: input.kind, version: input.version, rows: input.rows.length,
      sha256: referenceDigest(input), applied: false }));
    return;
  }
  if (new URL(process.env.SUPABASE_URL!).hostname !== "qxjmhxhavbjpgxuvolga.supabase.co") {
    throw new Error("Only canvas-dev is supported.");
  }
  const databaseUrl = new URL(process.env.DATABASE_URL!);
  if (!databaseUrl.hostname.includes("qxjmhxhavbjpgxuvolga") &&
      !decodeURIComponent(databaseUrl.username).endsWith(".qxjmhxhavbjpgxuvolga")) {
    throw new Error("Database connection must identify canvas-dev.");
  }
  const pool = createPool();
  try {
    console.log(JSON.stringify(await importReferenceData(pool, input)));
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error("Reference data import failed. Check dataset validation, version conflicts and canvas-dev connectivity.");
  process.exitCode = 1;
});
