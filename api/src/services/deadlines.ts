export type Deadline = {
  at: Date;
  kind:
    | "response"
    | "cancellation"
    | "preparation"
    | "delivery"
    | "retry"
    | "pickup"
    | "completion";
  side: "supplier" | "buyer" | "none";
};
const after = (value: string | Date, hours: number) =>
  new Date(new Date(value).getTime() + hours * 3600000);
export function deadline(
  o: Record<string, any>,
  request?: Record<string, any>,
  failure?: Record<string, any>,
  reported = false,
): Deadline | undefined {
  if (request?.status === "pending")
    return {
      at: after(request.requested_at, 24),
      kind: "cancellation",
      side: "none",
    };
  switch (o.order_status) {
    case "awaiting_acceptance":
      return { at: after(o.placed_at, 24), kind: "response", side: "supplier" };
    case "accepted":
      return {
        at: new Date(o.ready_by_deadline),
        kind: "preparation",
        side: "supplier",
      };
    case "ready_for_delivery":
    case "out_for_delivery":
      return failure
        ? {
            at: after(failure.occurred_at, 72),
            kind: "retry",
            side: failure.failure_side === "buyer" ? "buyer" : "supplier",
          }
        : { at: after(o.ready_at, 72), kind: "delivery", side: "supplier" };
    case "ready_for_pickup":
      return { at: after(o.ready_at, 168), kind: "pickup", side: "buyer" };
    case "awaiting_buyer_confirmation":
      return {
        at: after(o.delivered_at, reported ? 168 : 72),
        kind: "completion",
        side: "none",
      };
    default:
      return undefined;
  }
}
export function expired(d: Deadline | undefined, now: Date) {
  return !!d && now.getTime() > d.at.getTime();
}
