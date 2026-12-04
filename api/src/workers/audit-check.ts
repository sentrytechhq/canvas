import "dotenv/config";
import { createHash } from "node:crypto";
import { createPool } from "../core/db";
async function main() {
  const pool = createPool();
  try {
    const rows = (
      await pool.query(
        "select sequence,previous_hash,hash,payload from canvas_private.audit_events order by sequence",
      )
    ).rows;
    let previous = "0".repeat(64),
      sequence = 0n;
    for (const e of rows) {
      sequence++;
      const hash = createHash("sha256")
        .update(previous + "\n" + e.payload)
        .digest("hex");
      if (
        BigInt(e.sequence) !== sequence ||
        e.previous_hash !== previous ||
        e.hash !== hash
      )
        throw new Error("Audit chain mismatch.");
      previous = e.hash;
    }
    const head = (
      await pool.query(
        "select sequence,hash from canvas_private.audit_head where id=true",
      )
    ).rows[0];
    if (BigInt(head.sequence) !== sequence || head.hash !== previous)
      throw new Error("Audit head mismatch.");
    console.log(
      JSON.stringify({
        valid: true,
        events: rows.length,
        checkpoint: { sequence: sequence.toString(), hash: previous },
      }),
    );
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error("Audit verification failed.");
  process.exitCode = 1;
});
