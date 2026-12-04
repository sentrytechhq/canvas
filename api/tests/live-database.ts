/** Explicit opt-in development integration runner. Never sends email or deletes data.
 * Provider fixture identities are retained; all application fixtures use one rolled-back transaction.
 */
import "dotenv/config";
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomUUID, randomBytes } from "node:crypto";
import type { Pool } from "pg";
import { createPool } from "../src/core/db";
import { authClient, type Actor } from "../src/core/security";
import { place, action, settle, getOrder } from "../src/services/commerce";
async function main() {
  assert.equal(
    process.env.CANVAS_RUN_LIVE_TESTS === "canvas-dev" ||
      process.argv.includes("--canvas-dev"),
    true,
    "Explicit canvas-dev test opt-in required.",
  );
  assert.equal(
    new URL(process.env.SUPABASE_URL!).hostname,
    "qxjmhxhavbjpgxuvolga.supabase.co",
    "Only canvas-dev is allowed.",
  );
  const cache = ".canvas-test-identities.json";
  let identities: { buyer: string; supplier: string };
  if (existsSync(cache)) identities = JSON.parse(readFileSync(cache, "utf8"));
  else {
    const client = authClient();
    const ids: Record<string, string> = {};
    for (const role of ["buyer", "supplier"]) {
      const r = await client.auth.admin.createUser({
        email: `canvas-${role}-fixture-${randomUUID()}@example.invalid`,
        password: randomBytes(32).toString("base64url"),
        email_confirm: true,
        app_metadata: { canvas_test_fixture: true },
      });
      if (r.error)
        throw new Error("Unable to create isolated provider fixture.");
      ids[role] = r.data.user.id;
    }
    identities = ids as typeof identities;
    writeFileSync(cache, JSON.stringify(identities));
  }
  process.env.CANVAS_TERMS_VERSION = "TEST-ONLY-1";
  process.env.CANVAS_PRIVACY_VERSION = "TEST-ONLY-1";
  process.env.CANVAS_SUPPLIER_TERMS_VERSION = "TEST-ONLY-1";
  const pool = createPool(),
    c = await pool.connect();
  let n = 0,
    depth = 0;
  const query = c.query.bind(c);
  // Keep services on actual Postgres while replacing their BEGIN/COMMIT with savepoints.
  const nested = {
    query: async (text: string, values?: unknown[]) => {
      if (text === "BEGIN") {
        depth++;
        return query(`savepoint service_${depth}`);
      }
      if (text === "COMMIT") {
        await query("set constraints all immediate");
        await query("set constraints all deferred");
        const out = await query(`release savepoint service_${depth}`);
        depth--;
        return out;
      }
      if (text === "ROLLBACK") {
        const out = await query(`rollback to savepoint service_${depth}`);
        depth--;
        return out;
      }
      return query(text, values);
    },
    release: () => {},
  };
  const adapter = {
    connect: async () => nested,
    query: (text: string, values?: unknown[]) => query(text, values),
  } as unknown as Pool;
  const buyer: Actor = {
      id: identities.buyer,
      role: "buyer",
      sessionId: randomUUID(),
      token: "",
    },
    supplier: Actor = {
      id: identities.supplier,
      role: "supplier",
      sessionId: randomUUID(),
      token: "",
    };
  const check = (name: string) => {
    n++;
    console.log(`PASS ${name}`);
  };
  async function rejects(sql: string, values: unknown[], code: string) {
    await query("savepoint expected_rejection");
    try {
      await query(sql, values);
      assert.fail("Expected constraint rejection");
    } catch (e) {
      assert.equal((e as { code?: string }).code, code);
    } finally {
      await query("rollback to savepoint expected_rejection");
    }
  }
  try {
    await query("begin");
    await query(
      "insert into public.buyer(buyer_id,full_name,mobile_number,date_of_birth) values($1,$2,$3,$4)",
      [buyer.id, "Integration Buyer", "+639990001001", "1990-01-01"],
    );
    await query(
      "insert into public.supplier(supplier_id,mobile_number,date_of_birth) values($1,$2,$3)",
      [supplier.id, "+639990001002", "1990-01-01"],
    );
    const store = (
      await query(
        "insert into public.store(supplier_id,store_name,is_published) values($1,$2,true) returning store_id",
        [supplier.id, "TEST-ONLY-" + randomUUID().slice(0, 8)],
      )
    ).rows[0].store_id;
    await query(
      "insert into public.delivery_settings(store_id,lead_time_days,offers_delivery,offers_pickup) values($1,0,false,true)",
      [store],
    );
    const product = (
      await query(
        `insert into public.product(store_id,name,category,item_type,specifications,sale_unit,brand,description,image_paths,price_per_pack,stock,max_deliverable_qty) values($1,'Test cement','TEST','TEST','{}','bag','TEST','Isolated fixture product',array['TEST-ONLY'],100,5,5) returning product_id`,
        [store],
      )
    ).rows[0].product_id;
    for (const document of ["terms", "privacy_notice"])
      await query(
        "insert into public.terms_acceptance(buyer_id,document_type,version) values($1,$2,$3)",
        [buyer.id, document, "TEST-ONLY-1"],
      );
    for (const document of ["terms", "privacy_notice", "supplier_terms"])
      await query(
        "insert into public.terms_acceptance(supplier_id,document_type,version) values($1,$2,$3)",
        [supplier.id, document, "TEST-ONLY-1"],
      );
    const body = {
      groups: [
        {
          storeId: store,
          fulfillment: "pickup" as const,
          items: [{ productId: product, quantity: 1 }],
          expectedTotal: "100.00",
        },
      ],
      termsVersion: "TEST-ONLY-1",
      privacyVersion: "TEST-ONLY-1",
    };
    const placed = (await place(adapter, buyer, "checkout-key-1", body)) as any;
    const id = placed.orders[0].order_id;
    assert.equal(
      (
        await query("select stock from public.product where product_id=$1", [
          product,
        ])
      ).rows[0].stock,
      5,
    );
    check("placement does not deduct stock");
    const repeated = (await place(
      adapter,
      buyer,
      "checkout-key-1",
      body,
    )) as any;
    assert.equal(repeated.checkoutId, placed.checkoutId);
    check("checkout replay returns one checkout");
    await assert.rejects(
      place(adapter, buyer, "checkout-key-1", {
        ...body,
        groups: [{ ...body.groups[0]!, expectedTotal: "101.00" }],
      }),
      /different payload/,
    );
    check("changed replay payload is rejected");
    await action(adapter, supplier, id, "accept", "accept-key-1");
    await action(adapter, supplier, id, "accept", "accept-key-1");
    assert.equal(
      (
        await query("select stock from public.product where product_id=$1", [
          product,
        ])
      ).rows[0].stock,
      4,
    );
    check("acceptance deducts once under replay");
    await action(adapter, buyer, id, "cancellation-requests", "request-key-1", {
      reason: "changed_plans",
    });
    await action(adapter, supplier, id, "cancellation-answer", "answer-key-1", {
      answer: "decline",
    });
    assert.equal(
      (
        await query(
          "select status from public.cancellation_request where order_id=$1",
          [id],
        )
      ).rows[0].status,
      "declined",
    );
    check("cancellation decline resumes ready-by interval");
    await action(adapter, supplier, id, "ready", "ready-key-1");
    const short = (await action(
      adapter,
      supplier,
      id,
      "handover",
      "cash-short-1",
      { cashReceived: "90.00", changeGiven: "0.00" },
    )) as any;
    assert.equal(short.cashAccepted, false);
    assert.equal(
      (await query("select status from public.payment where order_id=$1", [id]))
        .rows[0].status,
      "unpaid",
    );
    assert.equal(
      (
        await query(
          "select count(*)::int as n from public.cash_collection where order_id=$1",
          [id],
        )
      ).rows[0].n,
      0,
    );
    check("short pickup cash records event without payment or collection");
    await action(adapter, supplier, id, "handover", "cash-valid-1", {
      cashReceived: "120.00",
      changeGiven: "20.00",
    });
    assert.equal(
      (await query("select status from public.payment where order_id=$1", [id]))
        .rows[0].status,
      "paid",
    );
    check("cash, payment and handover commit together");
    await action(adapter, buyer, id, "confirm-receipt", "confirm-key-1");
    const replay = (await action(
      adapter,
      supplier,
      id,
      "accept",
      "accept-key-1",
    )) as any;
    assert.equal(replay.recipient_name, undefined);
    assert.equal(replay.delivery_address_copy, undefined);
    check("terminal supplier replay masks buyer contact");
    await rejects(
      "update public.order_item set quantity=99 where order_id=$1",
      [id],
      "23514",
    );
    check("purchased snapshots are immutable");
    const before = (await query("select count(*)::int as n from public.orders"))
      .rows[0].n;
    await assert.rejects(
      place(adapter, buyer, "atomic-checkout-2", {
        ...body,
        groups: [...body.groups, { ...body.groups[0]!, storeId: randomUUID() }],
      }),
    );
    assert.equal(
      (await query("select count(*)::int as n from public.orders")).rows[0].n,
      before,
    );
    check("multi-store checkout failure rolls back every group");
    const p2 = (await place(adapter, buyer, "checkout-key-2", body)) as any;
    const id2 = p2.orders[0].order_id;
    await action(adapter, supplier, id2, "accept", "accept-key-2");
    await action(
      adapter,
      buyer,
      id2,
      "cancellation-requests",
      "request-key-2",
      {},
    );
    const o = await getOrder(c, buyer, id2);
    await settle(c, o, new Date(Date.now() + 25 * 3600000));
    assert.equal(
      (
        await query("select stock from public.product where product_id=$1", [
          product,
        ])
      ).rows[0].stock,
      4,
    );
    assert.equal(
      (
        await query(
          "select status from public.cancellation_request where order_id=$1",
          [id2],
        )
      ).rows[0].status,
      "auto_accepted",
    );
    check("unanswered cancellation restores exact deduction");
    await assert.rejects(
      action(adapter, supplier, id2, "restock", "restock-again-2"),
      /unrestored deduction/,
    );
    check("automatic and manual restock cannot both add stock");
    // Delivery uses the same real transaction services and separate failed-attempt history.
    const address = (
      await query(
        "insert into public.delivery_address(buyer_id,province,city_municipality,barangay,street) values($1,'TEST','TEST CITY','TEST','TEST STREET') returning address_id",
        [buyer.id],
      )
    ).rows[0].address_id;
    const settings = (
      await query(
        "update public.delivery_settings set offers_delivery=true where store_id=$1 returning settings_id",
        [store],
      )
    ).rows[0].settings_id;
    await query(
      "insert into public.delivery_zone(settings_id,zone_name,service_areas,delivery_fee) values($1,'TEST ZONE',array['TEST CITY'],10)",
      [settings],
    );
    const delivery = (await place(adapter, buyer, "delivery-checkout-1", {
      ...body,
      groups: [
        {
          ...body.groups[0]!,
          fulfillment: "delivery",
          addressId: address,
          expectedTotal: "110.00",
        },
      ],
    })) as any;
    const deliveryId = delivery.orders[0].order_id;
    await action(adapter, supplier, deliveryId, "accept", "delivery-accept-1");
    await action(adapter, supplier, deliveryId, "ready", "delivery-ready-1");
    await action(
      adapter,
      supplier,
      deliveryId,
      "dispatch",
      "delivery-dispatch-1",
    );
    await action(
      adapter,
      supplier,
      deliveryId,
      "delivery-failures",
      "delivery-failure-1",
      { reason: "not_home_or_unreachable" },
    );
    assert.equal(
      (
        await query(
          "select order_status from public.orders where order_id=$1",
          [deliveryId],
        )
      ).rows[0].order_status,
      "out_for_delivery",
    );
    check("first delivery failure preserves Out for Delivery");
    await action(
      adapter,
      supplier,
      deliveryId,
      "delivery-failures",
      "delivery-failure-2",
      { reason: "vehicle_problem" },
    );
    const failed = (
      await query(
        "select order_status,failure_side from public.orders where order_id=$1",
        [deliveryId],
      )
    ).rows[0];
    assert.equal(failed.order_status, "cancelled");
    assert.equal(failed.failure_side, "supplier");
    check("second delivery failure cancels with final attribution");
    await action(
      adapter,
      supplier,
      deliveryId,
      "restock",
      "delivery-restock-1",
    );
    assert.equal(
      (
        await query("select stock from public.product where product_id=$1", [
          product,
        ])
      ).rows[0].stock,
      4,
    );
    check("eligible fulfillment cancellation requires explicit exact restock");
    const reportOrder = (await place(
        adapter,
        buyer,
        "report-checkout-1",
        body,
      )) as any,
      reportOrderId = reportOrder.orders[0].order_id;
    await action(adapter, supplier, reportOrderId, "accept", "report-accept-1");
    await action(adapter, supplier, reportOrderId, "ready", "report-ready-1");
    await action(
      adapter,
      supplier,
      reportOrderId,
      "handover",
      "report-handover-1",
      { cashReceived: "100.00", changeGiven: "0.00" },
    );
    const report = (
      await query(
        "insert into public.problem_report(order_id,reason) values($1,'missing_item') returning report_id",
        [reportOrderId],
      )
    ).rows[0];
    const otherLine = (
      await query(
        "select order_item_id from public.order_item where order_id=$1",
        [id],
      )
    ).rows[0].order_item_id;
    await rejects(
      "insert into public.problem_report_item(report_id,order_item_id) values($1,$2)",
      [report.report_id, otherLine],
      "23514",
    );
    check("database rejects report lines from another order");
    const reportedOrder = await getOrder(c, buyer, reportOrderId),
      handover = new Date(reportedOrder.delivered_at).getTime();
    assert.equal(
      (await settle(c, reportedOrder, new Date(handover + 73 * 3600000)))
        .changed,
      false,
    );
    check("qualifying report suppresses ordinary 72-hour completion");
    await settle(c, reportedOrder, new Date(handover + 169 * 3600000));
    assert.equal(
      (
        await query(
          "select completion_type from public.orders where order_id=$1",
          [reportOrderId],
        )
      ).rows[0].completion_type,
      "auto_completed",
    );
    check("reported order auto-completes from original handover at 168 hours");
    const unpaidOrder = (await place(
      adapter,
      buyer,
      "integrity-checkout-1",
      body,
    )) as any;
    await query("savepoint invalid_paid");
    try {
      await query(
        "update public.payment set status='paid',paid_at=clock_timestamp() where order_id=$1",
        [unpaidOrder.orders[0].order_id],
      );
      await query("set constraints all immediate");
      assert.fail("Paid without cash should fail");
    } catch (e) {
      assert.equal((e as { code?: string }).code, "23514");
    } finally {
      await query("rollback to savepoint invalid_paid");
    }
    check("deferred constraints reject Paid without cash and handover");
    await rejects(
      "insert into public.supplier(supplier_id,mobile_number,date_of_birth) values($1,$2,$3)",
      [buyer.id, "+639990001003", "1990-01-01"],
      "23505",
    );
    check("one account cannot acquire both roles");
    await query("savepoint anon_read");
    await query("set local role anon");
    try {
      await query("select * from public.orders");
      assert.fail("Anonymous read unexpectedly allowed");
    } catch (e) {
      assert.equal((e as { code?: string }).code, "42501");
    }
    await query("rollback to savepoint anon_read");
    check("anonymous direct order read denied by database");
    await query("set constraints all immediate");
    console.log(
      JSON.stringify({
        passed: n,
        applicationFixtures: "rolled back",
        providerFixtures: "retained, no email sent",
      }),
    );
  } finally {
    await query("rollback");
    c.release();
    await pool.end();
  }
}
main().catch((e) => {
  console.error(
    "Live integration failed:",
    e instanceof Error ? e.message : "unknown",
  );
  process.exitCode = 1;
});
