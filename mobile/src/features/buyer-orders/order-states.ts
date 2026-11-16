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
      message: 'ABC Hardware Store has 24 hours to accept or decline.',
    },
    actions: [],
  },
  {
    key: 'accepted',
    label: 'Accepted',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 'Accepted',
    readyBy: READY_BY,
    actions: [],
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

export const ORDER_STATES: OrderView[] = [...B5_1_STATES, ...B5_4_STATES];

export function stateView(key: string | undefined) {
  return ORDER_STATES.find((s) => s.key === key) ?? ORDER_STATES[0];
}
