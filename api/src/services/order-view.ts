import type { Actor } from "../core/security";
import { projectOrder } from "./commerce";
import { deadline, expired } from "./deadlines";
export function orderView(o: Record<string, any>, a: Actor, now = new Date()) {
  const request = o.cancellation_request ?? undefined,
    failure = o.first_delivery_failure ?? undefined,
    d = deadline(o, request, failure, o.has_qualifying_report ?? false);
  const pending = request?.status === "pending",
    actions: string[] = [];
  if (!expired(d, now)) {
    if (a.role === "buyer") {
      if (o.order_status === "awaiting_acceptance") actions.push("cancel");
      if (o.order_status === "accepted" && !request)
        actions.push("cancellation-requests");
      if (o.order_status === "awaiting_buyer_confirmation")
        actions.push("confirm-receipt");
    } else {
      if (o.order_status === "awaiting_acceptance")
        actions.push("accept", "decline");
      if (o.order_status === "accepted") {
        if (pending) actions.push("cancellation-answer");
        else actions.push("ready", "unable-to-fulfill");
      }
      if (o.order_status === "ready_for_delivery") actions.push("dispatch");
      if (o.order_status === "out_for_delivery")
        actions.push("handover", "delivery-failures", "refusal");
      if (o.order_status === "ready_for_pickup") actions.push("handover");
    }
  }
  if (
    a.role === "supplier" &&
    o.order_status === "cancelled" &&
    o.stock_deducted_at &&
    !o.stock_restored_at
  )
    actions.push("restock");
  const handover = o.delivered_at ? new Date(o.delivered_at).getTime() : null;
  const reportReasons =
    a.role === "buyer" &&
    handover !== null &&
    ["awaiting_buyer_confirmation", "completed"].includes(o.order_status)
      ? [
          ...(now.getTime() <= handover + 7 * 86400000
            ? ["wrong_item", "missing_item", "damaged_item"]
            : []),
          ...(now.getTime() <= handover + 60 * 86400000
            ? ["defective_item"]
            : []),
          ...(o.order_status === "awaiting_buyer_confirmation" &&
          !expired(d, now)
            ? ["not_received"]
            : []),
        ]
      : [];
  return {
    ...projectOrder(o, a),
    serverTime: now.toISOString(),
    deadline: d ? { kind: d.kind, at: d.at.toISOString() } : null,
    allowedActions: actions,
    ...(a.role === "buyer" ? { allowedReportReasons: reportReasons } : {}),
  };
}
