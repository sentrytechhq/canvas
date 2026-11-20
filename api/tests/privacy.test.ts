import { it, expect } from "vitest";
import { projectOrder } from "../src/services/commerce";
const actor = {
  id: "s",
  sessionId: "session",
  token: "not-real",
  role: "supplier" as const,
};
it("masks all terminal supplier contact projections without modifying stored snapshot", () => {
  const order = {
    order_status: "completed",
    recipient_name: "private",
    recipient_mobile: "private",
    delivery_address_copy: "private",
    address_id: "private",
    order_number: "safe",
  };
  const result = projectOrder(order, actor);
  expect(result).toEqual({ order_status: "completed", order_number: "safe" });
  expect(order.recipient_name).toBe("private");
});
it("keeps active fulfillment contact and buyer own snapshot", () => {
  expect(
    projectOrder({ order_status: "accepted", recipient_name: "owner" }, actor)
      .recipient_name,
  ).toBe("owner");
  expect(
    projectOrder(
      { order_status: "completed", recipient_name: "owner" },
      { ...actor, role: "buyer" },
    ).recipient_name,
  ).toBe("owner");
});
