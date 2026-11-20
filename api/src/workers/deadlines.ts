import type { Pool } from "pg";
import { transaction } from "../core/db";
import { settle } from "../services/commerce";
import { fingerprint } from "../core/crypto";
import { deadlineMessage } from '../services/notifications';
export async function sweep(pool: Pool) {
  const candidates = (
    await pool.query(
      `select order_id from public.orders where order_status not in ('cancelled','declined','completed') order by placed_at,order_id`,
    )
  ).rows;
  let changed = 0,
    reminders = 0;
  for (const { order_id } of candidates)
    await transaction(pool, async (c) => {
      const o = (
        await c.query(
          "select o.*,s.supplier_id from public.orders o join public.store s using(store_id) where o.order_id=$1 for update of o skip locked",
          [order_id],
        )
      ).rows[0];
      if (!o) return;
      const now = (await c.query("select clock_timestamp() as now")).rows[0]
        .now as Date;
      const outcome = await settle(c, o, now);
      if (outcome.changed) {
        changed++;
        return;
      }
      const d = outcome.deadline;
      if (!d || d.at.getTime() - now.getTime() > 12 * 3600000) return;
      const roles = ['buyer','supplier'] as const;
      for (const role of roles) {
        const key = fingerprint({
          id: order_id,
          role,
          type: d.kind,
          at: d.at.toISOString(),
        });
        const result = await c.query(
          `insert into public.notification(${role}_id,order_id,event_type,order_status,message,event_key) values($1,$2,'deadline_reminder',$3,$4,$5) on conflict(event_key) do nothing`,
          [
            o[role + "_id"],
            order_id,
            o.order_status,
            `Order ${o.order_number}. ${deadlineMessage(d.kind,role)}`,
            key,
          ],
        );
        reminders += result.rowCount ?? 0;
      }
    });
  const permits = (
    await pool.query(
      `select permit_id,supplier_id,expiry_date,expiry_date<(clock_timestamp() at time zone 'Asia/Manila')::date as expired from public.business_permit where is_current and expiry_date<=(clock_timestamp() at time zone 'Asia/Manila')::date+30`,
    )
  ).rows;
  for (const p of permits) {
    const kind = p.expired ? "permit_expired" : "permit_reminder";
    await pool.query(
      `insert into public.notification(supplier_id,permit_id,event_type,message,event_key) values($1,$2,$3,$4,$5) on conflict(event_key) do nothing`,
      [
        p.supplier_id,
        p.permit_id,
        kind,
        p.expired
          ? "Your current business permit has expired."
          : "Your current business permit expires within 30 days.",
        fingerprint({ id: p.permit_id, kind }),
      ],
    );
  }
  return {
    scanned: candidates.length,
    changed,
    reminders,
    permits: permits.length,
  };
}
