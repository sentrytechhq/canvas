import { location } from './datasets';
import type { Pool } from "pg";
import { transaction } from "../core/db";
import { requireCondition as must } from "../core/errors";
import type { Actor } from "../core/security";
import { cents, decimal } from "../core/money";
import { supplierAgreements } from "./agreements";
export async function quote(
  pool: Pool,
  a: Actor,
  groups: {
    storeId: string;
    fulfillment: "delivery" | "pickup";
    addressId?: string;
      deliveryAddress?: {street: string; barangay: string; cityMunicipality: string; province: string};
    items: { productId: string; quantity: number }[];
  }[],
) {
  must(a.role === "buyer", "ROLE_DENIED", "Buyer access required.");
  must(
    new Set(groups.map((g) => g.storeId)).size === groups.length,
    "DUPLICATE_STORE",
    "One group per Store.",
  );
  return transaction(pool, async (c) => {
    const results = [];
    for (const g of groups) {
      const s = (
        await c.query(
          "select s.*,d.* from public.store s join public.delivery_settings d using(store_id) where s.store_id=$1 for share of s,d",
          [g.storeId],
        )
      ).rows[0];
      must(s?.is_published, "STORE_UNAVAILABLE", "Store unavailable.");
      await supplierAgreements(c, s.supplier_id);
      must(
        g.fulfillment === "delivery" ? s.offers_delivery : s.offers_pickup,
        "FULFILLMENT_UNAVAILABLE",
        "Choose an offered fulfillment method.",
      );
      let fee = "0.00";
      if (g.fulfillment === "delivery") {
        if (g.deliveryAddress) await location(c, g.deliveryAddress);
        const address = g.deliveryAddress ? {city_municipality: g.deliveryAddress.cityMunicipality} : (
          await c.query(
            "select city_municipality from public.delivery_address where address_id=$1 and buyer_id=$2 and archived_at is null",
            [g.addressId, a.id],
          )
        ).rows[0];
        must(address, "ADDRESS_REQUIRED", "Choose an owned delivery address.");
        const zones = (
          await c.query(
            "select delivery_fee from public.delivery_zone where settings_id=$1 and is_active and $2=any(service_areas)",
            [s.settings_id, address.city_municipality],
          )
        ).rows;
        must(
          zones.length === 1,
          "DELIVERY_UNAVAILABLE",
          "No unambiguous configured delivery fee.",
        );
        fee = zones[0].delivery_fee;
      }
      must(
        new Set(g.items.map((i) => i.productId)).size === g.items.length,
        "DUPLICATE_ITEM",
        "Duplicate lines are not permitted.",
      );
      let subtotal = 0n;
      const items = [];
      for (const item of g.items) {
        const p = (
          await c.query(
            "select * from public.product where product_id=$1 and store_id=$2",
            [item.productId, g.storeId],
          )
        ).rows[0];
        must(
          p && p.status === "active" && p.stock >= item.quantity,
          "ITEM_UNAVAILABLE",
          "Product or stock unavailable.",
        );
        must(
          g.fulfillment !== "delivery" ||
            item.quantity <= p.max_deliverable_qty,
          "DELIVERY_CAP",
          "Quantity exceeds the delivery cap.",
        );
        const line = cents(p.price_per_pack) * BigInt(item.quantity);
        subtotal += line;
        items.push({
          productId: p.product_id,
          name: p.name,
          quantity: item.quantity,
          price: p.price_per_pack,
          lineTotal: decimal(line),
        });
      }
      results.push({
        storeId: g.storeId,
        storeName: s.store_name,
        fulfillment: g.fulfillment,
        paymentMethod:
          g.fulfillment === "delivery" ? "cash_on_delivery" : "cash_on_pickup",
        items,
        subtotal: decimal(subtotal),
        deliveryFee: fee,
        total: decimal(subtotal + cents(fee)),
        leadTimeDays: s.lead_time_days,
      });
    }
    return {
      groups: results,
      quotedAt: (await c.query("select clock_timestamp() as now")).rows[0].now,
      reservation: false,
    };
  });
}
