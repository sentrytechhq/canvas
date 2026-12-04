import { it, expect } from "vitest";
import { orderView } from "../src/services/order-view";
import type { Actor } from "../src/core/security";
const supplier = { role: "supplier" } as Actor,
  buyer = { role: "buyer" } as Actor;
it("does not offer Ready while cancellation is pending", () => {
  const v = orderView(
    {
      order_status: "accepted",
      cancellation_request: {
        status: "pending",
        requested_at: "2026-11-18T00:00:00Z",
      },
    },
    supplier,
    new Date("2026-11-18T01:00:00Z"),
  );
  expect(v.allowedActions).toEqual(["cancellation-answer"]);
});
it("keeps post-completion defects separate from receipt confirmation", () => {
  const v = orderView(
    { order_status: "completed", delivered_at: "2026-11-01T00:00:00Z" },
    buyer,
    new Date("2026-11-18T01:00:00Z"),
  );
  expect(v.allowedReportReasons).toEqual(["defective_item"]);
  expect(v.allowedActions).toEqual([]);
});
