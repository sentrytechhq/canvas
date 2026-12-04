import { describe, it, expect } from "vitest";
import { deadline, expired } from "../src/services/deadlines";
describe("authoritative deadline rules", () => {
  const start = "2026-11-18T00:00:00Z";
  it("accepts equality and expires strictly afterward", () => {
    const d = deadline({
      order_status: "awaiting_acceptance",
      placed_at: start,
    })!;
    expect(expired(d, d.at)).toBe(false);
    expect(expired(d, new Date(d.at.getTime() + 1))).toBe(true);
  });
  it("pending request supersedes paused preparation", () => {
    expect(
      deadline(
        { order_status: "accepted", ready_by_deadline: start },
        { status: "pending", requested_at: start },
      )?.kind,
    ).toBe("cancellation");
  });
  it("dispatch does not restart delivery and failure starts one retry", () => {
    const o = {
      order_status: "out_for_delivery",
      ready_at: start,
      out_for_delivery_at: "2026-11-20T00:00:00Z",
    };
    expect(deadline(o)?.at.toISOString()).toBe("2026-11-21T00:00:00.000Z");
    expect(
      deadline(o, undefined, {
        occurred_at: "2026-11-19T00:00:00Z",
        failure_side: "buyer",
      })?.at.toISOString(),
    ).toBe("2026-11-22T00:00:00.000Z");
  });
  it("report extends completion from the same handover", () => {
    const o = {
      order_status: "awaiting_buyer_confirmation",
      delivered_at: start,
    };
    expect(deadline(o)?.at.toISOString()).toBe("2026-11-21T00:00:00.000Z");
    expect(deadline(o, undefined, undefined, true)?.at.toISOString()).toBe(
      "2026-11-25T00:00:00.000Z",
    );
  });
  it("pickup expires after seven days", () => {
    expect(
      deadline({
        order_status: "ready_for_pickup",
        ready_at: start,
      })?.at.toISOString(),
    ).toBe("2026-11-25T00:00:00.000Z");
  });
});
