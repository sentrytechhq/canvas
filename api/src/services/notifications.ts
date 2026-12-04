import type { Pool, PoolClient } from 'pg';
import type { Actor } from '../core/security';
import { fingerprint } from '../core/crypto';
import { pageCursor, readCursor } from '../core/pagination';
import { requireCondition as must } from '../core/errors';

type Order = Record<string, any>;
type Role = 'buyer' | 'supplier';
export type NoticeEvent = {type: string; reason?: string; answer?: string; deadline?: string};
const reasons: Record<string,string> = {
  out_of_stock: 'insufficient stock', payment_short: 'insufficient payment',
  not_home_or_unreachable: 'the buyer could not be reached', vehicle_problem: 'a vehicle problem',
  weather_or_road: 'weather or road conditions', goods_damaged: 'damaged goods',
  buyer_cancelled: 'the buyer cancelled before acceptance', second_delivery_failure: 'a second failed delivery attempt',
  buyer_refused: 'the buyer refused delivery', cancellation_accepted: 'the cancellation request was accepted',
};
function explanation(reason?: string) {return reason && reasons[reason] ? ' Reason: ' + reasons[reason] + '.' : '';}
export function deadlineMessage(kind: string, role: Role) {
  const messages: Record<string, [string,string]> = {
    response: ['The supplier has less than 12 hours to accept or decline your order.', 'Accept or decline this order within the remaining response period, less than 12 hours.'],
    preparation: ['The supplier’s preparation deadline is within 12 hours.', 'Mark this order ready before its preparation deadline, within 12 hours.'],
    delivery: ['The delivery deadline for your order is within 12 hours.', 'Complete delivery before its deadline, within 12 hours.'],
    retry: ['The redelivery deadline for your order is within 12 hours.', 'Complete the remaining delivery attempt before its deadline, within 12 hours.'],
    cancellation: ['Your cancellation request will be automatically accepted if unanswered by its deadline, within 12 hours.', 'Respond to the buyer’s cancellation request before its deadline, within 12 hours.'],
    pickup: ['Collect your order before the pickup deadline, within 12 hours.', 'The buyer’s pickup deadline is within 12 hours.'],
    completion: ['The receipt-confirmation period ends within 12 hours. Review your order details.', 'The buyer’s confirmation period ends within 12 hours.'],
  };
  return messages[kind]?.[role === 'buyer' ? 0 : 1] ?? 'An order deadline is within 12 hours. Review the order details.';
}
export function notificationMessage(o: Order, role: Role, event: NoticeEvent) {
  const buyer = role === 'buyer';
  let text: string;
  if (event.type === 'cancellation_requested') text = buyer ? 'Your cancellation request was submitted. Await the supplier’s decision.' : 'The buyer requested cancellation. Respond within 24 hours.';
  else if (event.type === 'cancellation_answered') text = event.answer === 'accept'
    ? buyer ? 'The supplier accepted your cancellation request. Your order is cancelled.' : 'Your cancellation acceptance was recorded. The order is cancelled.'
    : buyer ? 'The supplier declined your cancellation request. Order preparation continues.' : 'Your cancellation decline was recorded. Continue preparing the order.';
  else if (event.type === 'pickup_payment_short') text = buyer ? 'The recorded cash payment was insufficient. Your order is still awaiting pickup; bring the full amount before the pickup deadline.' : 'Insufficient pickup payment was recorded. The order remains ready for pickup; collect the full amount before handover.';
  else if (event.type === 'delivery_failed') text = (buyer ? 'A failed delivery attempt was recorded.' : 'Your failed delivery attempt was recorded.') + explanation(event.reason)
    + (o.order_status === 'cancelled' ? ' The order is cancelled after the second failed attempt.' : ' The order remains open for the remaining delivery attempt. Check order details for the deadline.');
  else if (event.type === 'delivery_refused') text = buyer ? 'Delivery refusal was recorded. Your order is cancelled.' : 'Buyer refusal was recorded. The order is cancelled.';
  else if (event.type === 'cash_collected') text = buyer
    ? 'Cash collection and ' + (o.fulfillment_method === 'pickup' ? 'pickup handover' : 'delivery') + ' were recorded. Confirm receipt in your order details.'
    : 'Cash collection and handover were recorded. Awaiting buyer confirmation.';
  else if (event.type === 'stock_restored') text = 'Stock restoration for this cancelled order was recorded.';
  else if (event.type === 'problem_reported') text = buyer ? 'Your order problem report was submitted. Review its progress in order details.' : 'The buyer submitted an order problem report. Review the report in order details.';
  else if (event.type === 'deadline_expired') {
    const expired: Record<string,string> = {response: 'the supplier did not respond within 24 hours', preparation: 'the preparation deadline expired', delivery: 'the delivery deadline expired', retry: 'the redelivery deadline expired', pickup: 'the pickup deadline expired', cancellation: 'the cancellation request was not answered within 24 hours'};
    text = o.order_status === 'completed' ? 'The order was automatically completed after the confirmation period ended.' : 'The order was automatically cancelled because ' + (expired[event.deadline ?? ''] ?? 'its deadline expired') + '.';
  } else {
    const statuses: Record<string,[string,string]> = {
      awaiting_acceptance: ['Your order was submitted and is awaiting supplier acceptance.', 'New order received. Accept or decline within 24 hours.'],
      accepted: ['The supplier accepted your order and will prepare it.', 'Acceptance recorded. Prepare this order before its ready-by deadline.'],
      declined: ['The supplier declined your order.' + explanation(o.status_reason), 'Your order decline was recorded.' + explanation(o.status_reason)],
      ready_for_pickup: ['Your order is ready for collection. Check the pickup deadline in order details.', 'Order marked ready for pickup. Awaiting buyer collection.'],
      ready_for_delivery: ['Your order is ready for delivery and awaiting dispatch.', 'Order marked ready for delivery. Dispatch it before the delivery deadline.'],
      out_for_delivery: ['Your order is out for delivery.', 'Dispatch recorded. Delivery is in progress.'],
      awaiting_buyer_confirmation: ['Handover was recorded. Confirm receipt in your order details.', 'Handover recorded. Awaiting buyer confirmation.'],
      completed: ['Your order is completed.', 'The order is completed.'],
      cancelled: ['Your order is cancelled.' + explanation(o.status_reason), 'The order is cancelled.' + explanation(o.status_reason)],
    };
    text = statuses[o.order_status]?.[buyer ? 0 : 1] ?? 'An update was recorded for this order. Open order details to review it.';
  }
  // Notifications outlive active orders; keep buyer identity/contact details in
  // the permission-checked order view rather than copying them into this history.
  const name = String(o.store_name || '').slice(0,55);
  const context = name ? ' Store: ' + name + '.' : '';
  return ('Order ' + o.order_number + '. ' + text + context).slice(0,300);
}
export async function orderNotice(c: PoolClient, o: Order, key: string, event: NoticeEvent) {
  const eventType = event.type === 'cancellation_requested' ? 'cancellation_request' : event.type === 'cancellation_answered' ? 'cancellation_answer' : ['cash_collected','pickup_payment_short'].includes(event.type) ? 'payment_updated' : event.type === 'problem_reported' ? 'report_submitted' : 'order_status';
  for (const role of (event.type === 'stock_restored' ? ['supplier'] : ['buyer','supplier']) as Role[]) {
    must(o[role + '_id'], 'NOTICE_RECIPIENT', 'Order notification recipient is unavailable.');
    await c.query(`insert into public.notification(${role}_id,order_id,event_type,order_status,message,event_key)
      values($1,$2,$3,$4,$5,$6) on conflict(event_key) do nothing`,
      [o[role + '_id'],o.order_id,eventType,o.order_status,notificationMessage(o,role,event),fingerprint({role,id:o.order_id,key})]);
  }
}

export async function listNotifications(pool: Pool, a: Actor, query: {limit: number; snapshot?: string; cursor?: string}) {
  const snapshot = query.snapshot ?? (await pool.query('select clock_timestamp() as now')).rows[0].now.toISOString();
  const filters = fingerprint({actor: a.id, role: a.role, limit: query.limit, snapshot});
  const offset = query.cursor ? readCursor(query.cursor, filters) : 0;
  const items = (await pool.query(`select * from public.notification where ${a.role}_id=$1 and created_at<=$2::timestamptz order by created_at desc,notification_id desc limit $3 offset $4`,[a.id,snapshot,query.limit+1,offset])).rows;
  const unreadCount = Number((await pool.query(`select count(*)::int as count from public.notification where ${a.role}_id=$1 and read_at is null`,[a.id])).rows[0].count);
  return {items:items.slice(0,query.limit),unreadCount,snapshot,nextCursor: items.length>query.limit ? pageCursor(offset+query.limit,filters) : null};
}
