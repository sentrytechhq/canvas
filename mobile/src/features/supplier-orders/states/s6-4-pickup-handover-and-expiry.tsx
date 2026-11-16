import { CashForm } from '../cash-form';
import type { OrderStateDef } from '../types';

/**
 * S6.4 Pickup handover and expiry (AC-S-112, AC-S-113). Ready for pickup is drawn (Figma 2513:24881,
 * in S5.4); the handover form, the handed-over result and the 7-day expiry are not drawn (spec gaps 1-2)
 * and follow the frame text.
 */
export const S6_4_STATES: OrderStateDef[] = [
  {
    key: 'pickup-handover',
    component: 'S6.4',
    label: 'Record cash and hand over',
    chip: { label: 'Ready for pickup', tone: 'info' },
    reached: 3,
    pickup: true,
    banner: {
      tone: 'info',
      title: 'Hand over after payment',
      message: 'Hand over the goods only after you collect the full amount due and record it.',
    },
    body: ({ go }) => <CashForm pickup buttonLabel="Record cash and hand over" onSaved={() => go('pickup-handed')} />,
  },
  {
    key: 'pickup-handed',
    component: 'S6.4',
    label: 'Handed over',
    chip: { label: 'Awaiting buyer confirmation', tone: 'info' },
    reached: 4,
    pickup: true,
    payment: { label: 'Paid', tone: 'success' },
    banner: {
      tone: 'success',
      title: 'Goods handed over',
      message: 'Cash recorded and goods handed over. The buyer will confirm receipt.',
    },
  },
  {
    key: 'pickup-expired',
    component: 'S6.4',
    label: 'Cancelled: not collected',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 3,
    pickup: true,
    banner: {
      tone: 'error',
      title: 'Cancelled: not collected',
      message: 'The buyer did not collect the order within 7 days from Ready for pickup, so it was cancelled. Nothing was paid.',
    },
  },
];
