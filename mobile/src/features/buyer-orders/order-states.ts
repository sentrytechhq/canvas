import type { StatusTone } from '@/components/canvas';

/** Tracker steps for a delivery order (SCR-B-11, Figma 2725:10311) and a pickup order. */
export const DELIVERY_STEPS = [
  'Awaiting Acceptance',
  'Accepted',
  'Ready for delivery',
  'Out for delivery',
  'Awaiting buyer confirmation',
  'Completed',
] as const;
export const PICKUP_STEPS = ['Awaiting Acceptance', 'Accepted', 'Ready for pickup', 'Completed'] as const;

/** What the bottom action bar offers in a state. */
export type OrderAction = 'none' | 'browse' | 'cancel' | 'ask-cancel' | 'confirm-receipt' | 'report';

export type OrderView = {
  key: string;
  /** Label on the "Sample states (demo only)" picker. */
  label: string;
  chip: { label: string; tone: StatusTone };
  /** Last step reached on the tracker. */
  reached: string;
  /** A stop that ends the tracker early (Cancelled, Declined). */
  stop?: string;
  banner?: { tone: StatusTone; title: string; message: string };
  pickup?: boolean;
  paid?: boolean;
  actions: OrderAction[];
  /** Ready-by line on the delivery card. */
  readyBy?: string;
  /** Delivered: show the "Did you receive your order?" card (B5.3). */
  askReceipt?: boolean;
  /** A problem report on this order (B5.3, B7.1). */
  report?: { id: string; status: string };
};

const READY_BY = 'Ready by Thu, Oct 15, 10:00 AM (2-day lead time plus 24 hours grace, from acceptance)';

/** B5.1 Order status tracking: the normal path of a delivery order. */
export const B5_1_STATES: OrderView[] = [
  {
    key: 'default',
    label: 'Awaiting Acceptance',
    chip: { label: 'Awaiting Acceptance', tone: 'info' },
    reached: 'Awaiting Acceptance',
    banner: {
      tone: 'info',
      title: 'Waiting for the supplier',
      message: 'ABC Hardware Store has 24 hours to accept or decline. You can cancel until then.',
    },
    actions: ['cancel'],
  },
  {
    key: 'accepted',
    label: 'Accepted',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 'Accepted',
    banner: {
      tone: 'info',
      title: 'The supplier accepted this order',
      message: 'You can ask the supplier to cancel until it is Ready for delivery. You can ask only once per order.',
    },
    readyBy: READY_BY,
    actions: ['ask-cancel'],
  },
  {
    key: 'ready',
    label: 'Ready for delivery',
    chip: { label: 'Ready for delivery', tone: 'info' },
    reached: 'Ready for delivery',
    readyBy: READY_BY,
    actions: [],
  },
  {
    key: 'out',
    label: 'Out for delivery',
    chip: { label: 'Out for delivery', tone: 'info' },
    reached: 'Out for delivery',
    banner: {
      tone: 'info',
      title: 'Out for delivery',
      message:
        'Your order left ABC Hardware Store on Oct 14, 9:00 AM and is on its way. Prepare the exact cash amount: ₱9,050.00.',
    },
    readyBy: READY_BY,
    actions: [],
  },
];

/** B5.2 Order cancellation: direct cancel before acceptance, and Ask to cancel after it (cash only). */
export const B5_2_STATES: OrderView[] = [
  {
    key: 'cancelled-buyer',
    label: 'Cancelled by you',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 'Awaiting Acceptance',
    stop: 'Cancelled',
    banner: { tone: 'neutral', title: 'You cancelled this order', message: 'You pay cash, so there is nothing to refund.' },
    actions: ['browse'],
  },
  {
    key: 'request-sent',
    label: 'Cancel request sent',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 'Accepted',
    banner: {
      tone: 'info',
      title: 'Cancel request sent',
      message: 'Waiting for ABC Hardware Store. The ready-by deadline is paused until the supplier answers.',
    },
    readyBy: 'Ready-by paused while the supplier answers your cancel request',
    actions: [],
  },
  {
    key: 'request-declined',
    label: 'Cancel request declined',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 'Accepted',
    banner: {
      tone: 'warning',
      title: 'The supplier declined your cancel request',
      message: 'Your order continues and the ready-by deadline resumes.',
    },
    readyBy: READY_BY,
    actions: [],
  },
  {
    key: 'cancelled-request',
    label: 'Cancelled after request',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 'Accepted',
    stop: 'Cancelled',
    banner: { tone: 'neutral', title: 'Cancelled: you asked to cancel', message: 'You pay cash, so there is nothing to refund.' },
    actions: ['browse'],
  },
  {
    key: 'same-moment',
    label: 'Accepted at the same moment',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 'Accepted',
    banner: {
      tone: 'info',
      title: 'Accepted at the same moment',
      message: 'You cancelled while the supplier accepted. The first valid action stood, so this order is Accepted.',
    },
    readyBy: READY_BY,
    actions: ['ask-cancel'],
  },
];

/** B5.3 Delivery confirmation: Delivered, confirm receipt, Completed (with or without a report). */
export const B5_3_STATES: OrderView[] = [
  {
    key: 'delivered',
    label: 'Delivered',
    chip: { label: 'Awaiting buyer confirmation', tone: 'warning' },
    reached: 'Awaiting buyer confirmation',
    paid: true,
    askReceipt: true,
    actions: ['confirm-receipt'],
  },
  {
    key: 'report-recorded',
    label: 'Report submitted',
    chip: { label: 'Awaiting buyer confirmation', tone: 'warning' },
    reached: 'Awaiting buyer confirmation',
    paid: true,
    banner: {
      tone: 'info',
      title: 'Problem report recorded',
      message: 'This order now completes automatically on Oct 21, 3:10 PM (7 days after delivery) unless you confirm earlier.',
    },
    report: { id: 'RP-20318', status: 'Submitted' },
    actions: ['confirm-receipt'],
  },
  {
    key: 'completed-after-report',
    label: 'Completed after report',
    chip: { label: 'Completed', tone: 'success' },
    reached: 'Completed',
    paid: true,
    banner: { tone: 'success', title: 'Order Completed', message: 'Your problem report stays Submitted. It is recorded for this test prototype.' },
    report: { id: 'RP-20318', status: 'Submitted' },
    actions: [],
  },
  {
    key: 'completed',
    label: 'Completed',
    chip: { label: 'Completed', tone: 'success' },
    reached: 'Completed',
    paid: true,
    banner: {
      tone: 'success',
      title: 'Order Completed',
      message: 'You confirmed that you received this order on Oct 15. You can report a problem until Oct 21 (7 days after delivery).',
    },
    actions: ['report'],
  },
  {
    key: 'completed-old',
    label: 'Delivered over 60 days ago',
    chip: { label: 'Completed', tone: 'success' },
    reached: 'Completed',
    paid: true,
    banner: {
      tone: 'neutral',
      title: 'Order Completed',
      message: 'Delivered on Aug 1, 2026. Problem reports close 60 days after delivery, so Report a problem is not offered.',
    },
    actions: [],
  },
];

/** B5.4 states built in the 30% (kept as they were). */
export const B5_4_STATES: OrderView[] = [
  {
    key: 'no-answer',
    label: 'Cancelled: no answer',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 'Awaiting Acceptance',
    stop: 'Cancelled',
    banner: {
      tone: 'error',
      title: 'Cancelled: no answer within 24 hours',
      message:
        'ABC Hardware Store did not accept or decline within 24 hours, so this order is cancelled. Nothing was paid, so there is no refund. Your orders from other suppliers are not affected.',
    },
    actions: ['browse'],
  },
  {
    key: 'declined',
    label: 'Declined',
    chip: { label: 'Declined', tone: 'error' },
    reached: 'Awaiting Acceptance',
    stop: 'Declined',
    banner: { tone: 'error', title: 'Declined by the supplier', message: 'Reason: not enough stock for the steel bars right now.' },
    actions: ['browse'],
  },
  {
    key: 'not-collected',
    label: 'Pickup not collected',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 'Ready for pickup',
    stop: 'Cancelled',
    pickup: true,
    banner: {
      tone: 'error',
      title: 'Cancelled: not collected',
      message:
        'The order was not collected by Oct 21, 7 days after it was Ready for pickup, so it is cancelled. Nothing was paid.',
    },
    actions: ['browse'],
  },
];

export const ORDER_STATES: OrderView[] = [...B5_1_STATES, ...B5_2_STATES, ...B5_3_STATES, ...B5_4_STATES];

export function stateView(key: string | undefined) {
  return ORDER_STATES.find((s) => s.key === key) ?? ORDER_STATES[0];
}
