import { location } from './datasets';
import type { Pool, PoolClient } from "pg";
import { randomUUID } from "node:crypto";
import { transaction } from "../core/db";
import { ApiError, requireCondition as must } from "../core/errors";
import { fingerprint } from "../core/crypto";
import { cents, decimal, validateCash } from "../core/money";
import { audit } from "../core/audit";
import type { Actor } from "../core/security";
import { deadline, expired } from "./deadlines";
import { supplierAgreements } from "./agreements";
import { orderNotice, type NoticeEvent } from './notifications';
type Db = PoolClient;
type Row = Record<string, any>;
const terminal = new Set(["completed", "cancelled", "declined"]);
export async function getOrder(c: Db, actor: Actor, id: string): Promise<Row> {
  const { rows } = await c.query(
    `select o.*,s.supplier_id from public.orders o join public.store s using(store_id) where o.order_id=$1 for update of o`,
    [id],
  );
  const o = rows[0];
  if (
    !o ||
    (actor.role === "buyer"
      ? o.buyer_id !== actor.id
      : o.supplier_id !== actor.id)
  )
    throw new ApiError(404, "NOT_FOUND", "Order unavailable.");
  return o;
}
export function projectOrder(o: Row, actor: Actor) {
  const copy = { ...o };
  if (actor.role === "supplier" && terminal.has(copy.order_status)) {
    delete copy.recipient_name;
    delete copy.recipient_mobile;
    delete copy.delivery_address_copy;
    delete copy.address_id;
  }
  return copy;
}
export async function once(
  c: Db,
  actor: Actor,
  operation: string,
  key: string,
  payload: unknown,
) {
  must(
    typeof key === "string" && key.length >= 8 && key.length <= 64,
    "REQUEST_KEY",
    "An 8–64 character request key is required.",
  );
  const hash = fingerprint(payload);
  await c.query(
    "insert into canvas_private.request_idempotency(user_id,operation,key,payload_hash) values($1,$2,$3,$4) on conflict do nothing",
    [actor.id, operation, key, hash],
  );
  const { rows } = await c.query(
    "select *,created_at<clock_timestamp()-interval '24 hours' as replay_expired from canvas_private.request_idempotency where user_id=$1 and operation=$2 and key=$3 for update",
    [actor.id, operation, key],
  );
  if (rows[0].payload_hash !== hash)
    throw new ApiError(
      409,
      "KEY_REUSED",
      "Request key belongs to a different payload.",
    );
  if (rows[0].replay_expired)
    throw new ApiError(
      410,
      "REQUEST_KEY_EXPIRED",
      "Use current records to review the outcome. This request key cannot be reused.",
    );
  return rows[0].result;
}
export async function saved(
  c: Db,
  actor: Actor,
  operation: string,
  key: string,
  result: unknown,
) {
  await c.query(
    "update canvas_private.request_idempotency set result=$4 where user_id=$1 and operation=$2 and key=$3",
    [actor.id, operation, key, result],
  );
  return result;
}
export async function event(
  c: Db,
  o: Row,
  actor: Actor | null,
  type: string,
  key: string,
  details: Row = {},
) {
  await c.query(
    `insert into public.order_event(order_id,event_type,actor_id,actor_role,event_key,from_status,to_status,reason_code,attempt_number,failure_side,occurred_at)
 values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,clock_timestamp())`,
    [
      o.order_id,
      type,
      actor?.id ?? null,
      actor?.role ?? "system",
      key,
      details.from ?? null,
      details.to ?? null,
      details.reason ?? null,
      details.attempt ?? null,
      details.side ?? "none",
    ],
  );
  await audit(c, {
    actor: actor?.id ?? "system",
    action: type,
    orderId: o.order_id,
    eventKey: key,
  });
}
export async function notice(c: Db, o: Row, key: string, event: NoticeEvent = {type: key.startsWith('report:') ? 'problem_reported' : 'status_changed'}) {
  await orderNotice(c,o,key,event);
}
export async function restore(c: Db, o: Row) {
  must(
    o.stock_deducted_at && !o.stock_restored_at,
    "RESTOCK_INELIGIBLE",
    "No unrestored deduction exists.",
  );
  const { rows } = await c.query(
    "select * from public.order_item where order_id=$1 order by product_id",
    [o.order_id],
  );
  for (const i of rows) {
    await c.query(
      "select product_id from public.product where product_id=$1 for update",
      [i.product_id],
    );
    await c.query(
      `insert into canvas_private.inventory_movements(product_id,order_id,quantity,kind) values($1,$2,$3,'restore')`,
      [i.product_id, o.order_id, i.quantity],
    );
    await c.query(
      "update public.product set stock=stock+$2 where product_id=$1",
      [i.product_id, i.quantity],
    );
  }
  await c.query(
    "update public.orders set stock_restored_at=clock_timestamp() where order_id=$1",
    [o.order_id],
  );
}
export async function settle(c: Db, o: Row, now: Date) {
  const request = (
    await c.query(
      "select * from public.cancellation_request where order_id=$1 for update",
      [o.order_id],
    )
  ).rows[0];
  const failure = (
    await c.query(
      "select occurred_at,failure_side from public.order_event where order_id=$1 and event_type='delivery_failed' and attempt_number=1",
      [o.order_id],
    )
  ).rows[0];
  const reported =
    (
      await c.query(
        "select 1 from public.problem_report where order_id=$1 and created_at<= $2::timestamptz + interval '72 hours' limit 1",
        [o.order_id, o.delivered_at],
      )
    ).rowCount! > 0;
  const d = deadline(o, request, failure, reported);
  if (!expired(d, now)) return { changed: false, deadline: d };
  const before = o.order_status;
  if (d!.kind === "completion") {
    await c.query(
      "update public.orders set order_status='completed',completed_at=$2,completion_type='auto_completed' where order_id=$1",
      [o.order_id, d!.at],
    );
    o = { ...o, order_status: "completed" };
  } else {
    if (d!.kind === "cancellation") {
      await restore(c, o);
      await c.query(
        "update public.cancellation_request set status='auto_accepted',answered_at=$2 where order_id=$1",
        [o.order_id, d!.at],
      );
    }
    await c.query(
      "update public.orders set order_status='cancelled',cancelled_at=$2,status_reason=$3,failure_side=$4 where order_id=$1",
      [
        o.order_id,
        d!.at,
        d!.kind === "cancellation"
          ? "cancellation_auto_accepted"
          : `${d!.kind}_expired`,
        d!.side,
      ],
    );
    o = { ...o, order_status: "cancelled" };
  }
  const key = `expiry:${d!.kind}:${d!.at.toISOString()}`;
  await event(c, o, null, "status_changed", key, {
    from: before,
    to: o.order_status,
  });
  await notice(c, o, key, {type: 'deadline_expired', deadline: d!.kind});
  return { changed: true, deadline: d };
}
export async function place(
  pool: Pool,
  actor: Actor,
  key: string,
  body: {
    groups: {
      storeId: string;
      fulfillment: "delivery" | "pickup";
      addressId?: string;
      deliveryAddress?: {street: string; barangay: string; cityMunicipality: string; province: string};
      notes?: string;
      landmark?: string;
      items: { productId: string; quantity: number }[];
      expectedTotal: string;
    }[];
    termsVersion: string;
    privacyVersion: string;
  },
) {
  if (actor.role !== "buyer")
    throw new ApiError(403, "ROLE_DENIED", "Buyer access required.");
  return transaction(pool, async (c) => {
    const prior = await once(c, actor, "place", key, body);
    if (prior) return prior;
    if (
      !process.env.CANVAS_TERMS_VERSION ||
      !process.env.CANVAS_PRIVACY_VERSION
    )
      throw new ApiError(
        503,
        "POLICY_NOT_CONFIGURED",
        "Checkout agreements are unavailable.",
      );
    must(
      body.termsVersion === process.env.CANVAS_TERMS_VERSION &&
        body.privacyVersion === process.env.CANVAS_PRIVACY_VERSION,
      "AGREEMENT_VERSION",
      "Review current agreements.",
    );
    must(
      new Set(body.groups.map((g) => g.storeId)).size === body.groups.length,
      "DUPLICATE_STORE",
      "One group per Store is required.",
    );
    for (const [type, version] of [
      ["terms", body.termsVersion],
      ["privacy_notice", body.privacyVersion],
    ]) {
      const accepted = await c.query(
        "select 1 from public.terms_acceptance where buyer_id=$1 and document_type=$2 and version=$3",
        [actor.id, type, version],
      );
      must(
        accepted.rowCount,
        "AGREEMENT_REQUIRED",
        "Required version has not been accepted.",
      );
    }
    const buyer = (
      await c.query("select * from public.buyer where buyer_id=$1", [actor.id])
    ).rows[0];
    const checkoutId = randomUUID(),
      results: Row[] = [];
    // Serialize product locks across all groups to avoid reversed multi-Store lock order.
    const ids = [
      ...new Set(body.groups.flatMap((g) => g.items.map((i) => i.productId))),
    ].sort();
    await c.query(
      "select product_id from public.product where product_id=any($1::uuid[]) order by product_id for update",
      [ids],
    );
    for (const g of body.groups) {
      const s = (
        await c.query(
          "select s.*,d.* from public.store s join public.delivery_settings d using(store_id) where s.store_id=$1 for share of s,d",
          [g.storeId],
        )
      ).rows[0];
      must(s?.is_published, "STORE_UNAVAILABLE", "Store is unavailable.");
      await supplierAgreements(c, s.supplier_id);
      must(
        g.fulfillment === "delivery" ? s.offers_delivery : s.offers_pickup,
        "FULFILLMENT_UNAVAILABLE",
        "Fulfillment is unavailable.",
      );
      let fee = "0.00",
        address: Row | undefined;
      if (g.fulfillment === "delivery") {
        if (g.deliveryAddress) await location(c, g.deliveryAddress);
        address = g.deliveryAddress ? {...g.deliveryAddress, city_municipality: g.deliveryAddress.cityMunicipality} : (
          await c.query(
            "select * from public.delivery_address where address_id=$1 and buyer_id=$2 and archived_at is null",
            [g.addressId, actor.id],
          )
        ).rows[0];
        must(address, "ADDRESS_REQUIRED", "Choose an owned address.");
        const zone = (
          await c.query(
            "select delivery_fee from public.delivery_zone where settings_id=$1 and is_active and $2=any(service_areas)",
            [s.settings_id, address.city_municipality],
          )
        ).rows;
        must(
          zone.length === 1,
          "DELIVERY_UNAVAILABLE",
          "Coverage and a configured fee are required.",
        );
        fee = zone[0].delivery_fee;
      }
      must(
        new Set(g.items.map((i) => i.productId)).size === g.items.length,
        "DUPLICATE_ITEM",
        "Duplicate lines are not permitted.",
      );
      const items: Row[] = [];
      let subtotal = 0n;
      for (const i of g.items) {
        const p = (
          await c.query(
            "select * from public.product where product_id=$1 and store_id=$2",
            [i.productId, g.storeId],
          )
        ).rows[0];
        must(
          p && p.status === "active" && p.stock >= i.quantity,
          "ITEM_UNAVAILABLE",
          "A product is unavailable or has insufficient stock.",
        );
        must(
          g.fulfillment !== "delivery" || p.max_deliverable_qty >= i.quantity,
          "DELIVERY_CAP",
          "Quantity exceeds delivery capacity.",
        );
        subtotal += cents(p.price_per_pack) * BigInt(i.quantity);
        items.push({ ...p, quantity: i.quantity });
      }
      const total = decimal(subtotal + cents(fee));
      must(
        cents(g.expectedTotal) === cents(total),
        "QUOTE_CHANGED",
        "Review changed prices or fees before placing.",
      );
      const id = randomUUID(),
        number = "CNV-" + id.replaceAll("-", "").slice(0, 24);
      const { rows } = await c.query(
        `insert into public.orders(order_id,buyer_id,store_id,address_id,checkout_id,idempotency_key,order_number,fulfillment_method,recipient_name,recipient_mobile,delivery_address_copy,store_name,lead_time_days,subtotal,delivery_fee,total_amount,terms_version,privacy_notice_version,placed_at)
   values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,clock_timestamp()) returning *`,
        [
          id,
          actor.id,
          g.storeId,
          address?.address_id ?? null,
          checkoutId,
          key,
          number,
          g.fulfillment,
          buyer.full_name,
          buyer.mobile_number,
          address ? JSON.stringify({...address, ...(g.landmark ? {landmark: g.landmark} : {})}) : null,
          s.store_name,
          s.lead_time_days,
          decimal(subtotal),
          fee,
          total,
          body.termsVersion,
          body.privacyVersion,
        ],
      );
      const o = { ...rows[0], supplier_id: s.supplier_id };
      for (const i of items)
        await c.query(
          `insert into public.order_item(order_id,product_id,product_name,specifications,quantity,price_per_pack,line_total) values($1,$2,$3,$4,$5,$6,$7)`,
          [
            id,
            i.product_id,
            i.name,
            {
              product_specs: i.specifications,
              sale_unit: i.sale_unit,
              pieces_per_pack: i.pieces_per_pack,
            },
            i.quantity,
            i.price_per_pack,
            decimal(cents(i.price_per_pack) * BigInt(i.quantity)),
          ],
        );
      await c.query(
        "insert into public.payment(order_id,payment_method,amount_due) values($1,$2,$3)",
        [
          id,
          g.fulfillment === "delivery" ? "cash_on_delivery" : "cash_on_pickup",
          total,
        ],
      );
      await event(c, o, actor, "placed", "placed");
      if (g.notes) {
        await c.query("insert into public.order_event(order_id,event_type,actor_id,actor_role,event_key,details) values($1,'order_note',$2,'buyer','checkout-note',$3)", [o.order_id, actor.id, g.notes]);
        await audit(c, {actor: actor.id, action: 'order_note', orderId: o.order_id});
      }
      await notice(c, o, "placed");
      results.push(o);
    }
    // Consume only purchased quantities. Other suppliers and quantities added
    // concurrently remain in the cart. Idempotent replays return above this step.
    await c.query(
      `update public.cart_item c
       set removed_at=case when c.quantity<=p.quantity then clock_timestamp() else null end,
           quantity=greatest(1,c.quantity-p.quantity)
       from jsonb_to_recordset($2::jsonb) as p(product_id uuid,quantity integer)
       where c.buyer_id=$1 and c.product_id=p.product_id and c.removed_at is null`,
      [actor.id, JSON.stringify(body.groups.flatMap(g => g.items.map(i => ({product_id: i.productId, quantity: i.quantity}))))],
    );
    return saved(c, actor, "place", key, { checkoutId, orders: results });
  });
}
export async function action(
  pool: Pool,
  actor: Actor,
  id: string,
  kind: string,
  key: string,
  input: Row = {},
) {
  return transaction(pool, async (c) => {
    const prior = await once(c, actor, `${kind}:${id}`, key, input);
    if (prior)
      return projectOrder(
        { ...prior, ...(await getOrder(c, actor, id)) },
        actor,
      );
    let o = await getOrder(c, actor, id);
    // Observe eligibility time after the inventory locks needed by stock-affecting decisions.
    if (["accept", "decline", "cancellation-answer", "restock"].includes(kind))
      await c.query(
        "select product_id from public.product where product_id in (select product_id from public.order_item where order_id=$1) order by product_id for update",
        [id],
      );
    const now = (await c.query("select clock_timestamp() as now")).rows[0]
      .now as Date;
    const elapsed = await settle(c, o, now);
    if (elapsed.changed)
      return saved(c, actor, `${kind}:${id}`, key, {
        ...projectOrder(await getOrder(c, actor, id), actor),
        code: "DEADLINE_EXPIRED",
        actionApplied: false,
      });
    const before = o.order_status;
    const request = (
      await c.query(
        "select * from public.cancellation_request where order_id=$1 for update",
        [id],
      )
    ).rows[0];
    const pending = request?.status === "pending";
    let type = "status_changed";
    let details: Row = {};
    const set = async (fields: Row) => {
      const names = Object.keys(fields);
      await c.query(
        `update public.orders set ${names.map((n, i) => `${n}=$${i + 2}`).join(",")} where order_id=$1`,
        [id, ...Object.values(fields)],
      );
      o = { ...o, ...fields };
    };
    const supplier = () =>
      must(
        actor.role === "supplier",
        "ROLE_DENIED",
        "Supplier action required.",
      );
    const buyer = () =>
      must(actor.role === "buyer", "ROLE_DENIED", "Buyer action required.");
    const timely = (d: Date) =>
      must(now <= new Date(d), "DEADLINE_EXPIRED", "Deadline has expired.");
    if (kind === "accept" || kind === "decline") {
      supplier();
      must(
        before === "awaiting_acceptance",
        "STATE_CONFLICT",
        "Order is no longer awaiting acceptance.",
      );
      timely(new Date(new Date(o.placed_at).getTime() + 86400000));
      const lines = (
        await c.query(
          "select * from public.order_item where order_id=$1 order by product_id",
          [id],
        )
      ).rows;
      if (kind === "accept") {
        for (const i of lines) {
          const p = (
            await c.query(
              "select stock from public.product where product_id=$1 for update",
              [i.product_id],
            )
          ).rows[0];
          must(
            p.stock >= i.quantity,
            "STOCK_SHORT",
            "Whole order cannot be supplied.",
          );
        }
        for (const i of lines) {
          await c.query(
            "update public.product set stock=stock-$2 where product_id=$1",
            [i.product_id, i.quantity],
          );
          await c.query(
            "insert into canvas_private.inventory_movements(product_id,order_id,quantity,kind) values($1,$2,$3,'deduct')",
            [i.product_id, id, -i.quantity],
          );
        }
        await set({
          order_status: "accepted",
          accepted_at: now,
          stock_deducted_at: now,
          ready_by_deadline: new Date(
            now.getTime() + (o.lead_time_days + 1) * 86400000,
          ),
        });
      } else {
        must(
          typeof input.reason === "string" && input.reason.trim().length > 0,
          "REASON_REQUIRED",
          "Decline reason required.",
        );
        if (input.reason === "out_of_stock") {
          must(
            Array.isArray(input.shortLines) && input.shortLines.length,
            "SHORT_LINES_REQUIRED",
            "Identify short lines.",
          );
          for (const s of input.shortLines) {
            const i = lines.find((i) => i.order_item_id === s.orderItemId);
            must(
              i &&
                Number.isInteger(s.stock) &&
                s.stock >= 0 &&
                s.stock < i.quantity,
              "INVALID_SHORT_STOCK",
              "Invalid short-stock correction.",
            );
            await c.query(
              "update public.product set stock=$2 where product_id=$1",
              [i.product_id, s.stock],
            );
            await c.query(
              "update public.order_item set stock_entered=$2 where order_item_id=$1",
              [i.order_item_id, s.stock],
            );
          }
        }
        await set({
          order_status: "declined",
          declined_at: now,
          status_reason: input.reason,
        });
      }
    } else if (kind === "cancel") {
      buyer();
      must(
        before === "awaiting_acceptance",
        "STATE_CONFLICT",
        "Direct cancellation requires Awaiting Acceptance.",
      );
      timely(new Date(new Date(o.placed_at).getTime() + 86400000));
      await set({
        order_status: "cancelled",
        cancelled_at: now,
        status_reason: "buyer_cancelled",
      });
    } else if (kind === "cancellation-requests") {
      buyer();
      must(
        before === "accepted" && !request,
        "REQUEST_INELIGIBLE",
        "One request is allowed before Ready.",
      );
      timely(o.ready_by_deadline);
      await c.query(
        `insert into public.cancellation_request(order_id,reason,ready_by_remaining,requested_at) values($1,$2,$3::timestamptz-$4::timestamptz,$4)`,
        [id, input.reason ?? null, o.ready_by_deadline, now],
      );
      type = "cancellation_requested";
    } else if (kind === "cancellation-answer") {
      supplier();
      must(
        pending && before === "accepted",
        "REQUEST_INELIGIBLE",
        "No pending request.",
      );
      timely(new Date(new Date(request.requested_at).getTime() + 86400000));
      must(
        ["accept", "decline"].includes(input.answer),
        "INVALID_ANSWER",
        "Accept or decline required.",
      );
      await c.query(
        "update public.cancellation_request set status=$2,answered_at=$3 where order_id=$1",
        [id, input.answer === "accept" ? "accepted" : "declined", now],
      );
      if (input.answer === "accept") {
        await restore(c, o);
        await set({
          order_status: "cancelled",
          cancelled_at: now,
          status_reason: "cancellation_accepted",
        });
      } else
        await c.query(
          "update public.orders set ready_by_deadline=$2::timestamptz+(select ready_by_remaining from public.cancellation_request where order_id=$1) where order_id=$1",
          [id, now],
        );
      type = "cancellation_answered";
    } else if (kind === "ready" || kind === "unable-to-fulfill") {
      supplier();
      must(
        before === "accepted" && !pending,
        "STATE_CONFLICT",
        "Preparation action unavailable.",
      );
      timely(o.ready_by_deadline);
      if (kind === "ready")
        await set({
          order_status:
            o.fulfillment_method === "delivery"
              ? "ready_for_delivery"
              : "ready_for_pickup",
          ready_at: now,
        });
      else {
        must(input.reason, "REASON_REQUIRED", "Reason required.");
        await set({
          order_status: "cancelled",
          cancelled_at: now,
          status_reason: input.reason,
          failure_side: "supplier",
        });
      }
    } else if (kind === "dispatch") {
      supplier();
      must(
        before === "ready_for_delivery" && !pending,
        "STATE_CONFLICT",
        "Dispatch unavailable.",
      );
      timely(new Date(new Date(o.ready_at).getTime() + 72 * 3600000));
      await set({ order_status: "out_for_delivery", out_for_delivery_at: now });
    } else if (
      kind === "handover" ||
      kind === "delivery-failures" ||
      kind === "refusal"
    ) {
      supplier();
      must(
        before === "out_for_delivery" ||
          (kind === "handover" && before === "ready_for_pickup"),
        "STATE_CONFLICT",
        "Fulfillment action unavailable.",
      );
      const failed = (
        await c.query(
          "select * from public.order_event where order_id=$1 and event_type='delivery_failed' order by attempt_number desc limit 1",
          [id],
        )
      ).rows[0];
      timely(
        new Date(
          new Date(failed?.occurred_at ?? o.ready_at).getTime() +
            (o.fulfillment_method === "pickup" ? 168 : 72) * 3600000,
        ),
      );
      if (kind === "handover") {
        must(
          typeof input.cashReceived === "string" &&
            typeof input.changeGiven === "string",
          "CASH_REQUIRED",
          "Enter received cash and change.",
        );
        if (
          cents(input.cashReceived) - cents(input.changeGiven) <
          cents(o.total_amount)
        ) {
          must(
            cents(input.changeGiven) <= cents(input.cashReceived),
            "INVALID_CHANGE",
            "Change exceeds received cash.",
          );
          if (o.fulfillment_method === "pickup") {
            type = "pickup_payment_short";
            details = { reason: "payment_short", side: "buyer" };
          } else {
            type = "delivery_failed";
            details = {
              attempt: failed ? 2 : 1,
              reason: "payment_short",
              side: "buyer",
            };
            if (failed)
              await set({
                order_status: "cancelled",
                cancelled_at: now,
                status_reason: "second_delivery_failure",
                failure_side: "buyer",
              });
          }
          await event(c, o, actor, type, `handover:${key}`, details);
          await notice(c, o, `handover:${key}`, {type, reason: details.reason});
          return saved(c, actor, `handover:${id}`, key, {
            ...projectOrder(o, actor),
            cashAccepted: false,
            code: "PAYMENT_SHORT",
          });
        }
        validateCash(input.cashReceived, input.changeGiven, o.total_amount);
        await c.query(
          "insert into public.cash_collection(order_id,cash_received,change_given,collected_at) values($1,$2,$3,$4)",
          [id, input.cashReceived, input.changeGiven, now],
        );
        await c.query(
          "update public.payment set status='paid',paid_at=$2 where order_id=$1",
          [id, now],
        );
        await set({
          order_status: "awaiting_buyer_confirmation",
          delivered_at: now,
        });
        type = "cash_collected";
      } else if (kind === "refusal") {
        await set({
          order_status: "cancelled",
          cancelled_at: now,
          status_reason: "buyer_refused",
          failure_side: "buyer",
        });
        type = "delivery_refused";
      } else {
        must(
          [
            "not_home_or_unreachable",
            "payment_short",
            "vehicle_problem",
            "weather_or_road",
            "goods_damaged",
            "other",
          ].includes(input.reason),
          "INVALID_REASON",
          "Choose a supported reason.",
        );
        const attempt = failed ? 2 : 1;
        type = "delivery_failed";
        details = {
          attempt,
          reason: input.reason,
          side: ["payment_short", "not_home_or_unreachable"].includes(
            input.reason,
          )
            ? "buyer"
            : "supplier",
        };
        if (attempt === 2)
          await set({
            order_status: "cancelled",
            cancelled_at: now,
            status_reason: "second_delivery_failure",
            failure_side: details.side,
          });
      }
    } else if (kind === "restock") {
      supplier();
      must(
        before === "cancelled",
        "STATE_CONFLICT",
        "Restock is only available for eligible cancelled orders.",
      );
      await restore(c, o);
      type = "stock_restored";
    } else if (kind === "confirm-receipt") {
      buyer();
      must(
        before === "awaiting_buyer_confirmation",
        "STATE_CONFLICT",
        "Receipt confirmation unavailable.",
      );
      await set({
        order_status: "completed",
        completed_at: now,
        completion_type: "buyer_confirmed",
      });
    } else throw new ApiError(404, "UNKNOWN_ACTION", "Action unavailable.");
    await event(c, o, actor, type, `${kind}:${key}`, {
      ...details,
      from: before,
      to: o.order_status,
    });
    await notice(c, o, `${kind}:${key}`, {type, reason: details.reason, answer: input.answer});
    const latest = await getOrder(c, actor, id);
    return saved(
      c,
      actor,
      `${kind}:${id}`,
      key,
      input ? projectOrder(latest, actor) : latest,
    );
  });
}
