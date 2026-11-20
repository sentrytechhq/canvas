import { createHash } from "node:crypto";
import type { PoolClient } from "pg";
import { canonical } from "./crypto";
export async function audit(
  client: PoolClient,
  event: Record<string, unknown>,
): Promise<void> {
  const { rows } = await client.query(
    "select sequence,hash from canvas_private.audit_head where id=true for update",
  );
  const head = rows[0];
  const sequence = (BigInt(head.sequence) + 1n).toString();
  const payload = canonical({ ...event, sequence });
  const hash = createHash("sha256")
    .update(head.hash + "\n" + payload)
    .digest("hex");
  await client.query(
    "insert into canvas_private.audit_events(sequence,previous_hash,hash,payload) values($1,$2,$3,$4)",
    [sequence, head.hash, hash, payload],
  );
  await client.query(
    "update canvas_private.audit_head set sequence=$1,hash=$2 where id=true",
    [sequence, hash],
  );
}
