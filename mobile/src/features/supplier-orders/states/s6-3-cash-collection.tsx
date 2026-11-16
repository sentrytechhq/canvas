import { Button } from '@/components/canvas';

import { CashForm } from '../cash-form';
import type { OrderStateDef } from '../types';

/** S6.3 Cash collection (AC-S-132 to AC-S-134). */
export const S6_3_STATES: OrderStateDef[] = [
  {
    // Figma 2513:23928: "Cash amount differs" shows when the typed amount does not match.
    key: 'cash-record',
    component: 'S6.3',
    label: 'Record cash collected',
    chip: { label: 'Out for delivery', tone: 'info' },
    reached: 4,
    body: ({ go, toast }) => (
      <CashForm
        buttonLabel="Record cash collected"
        onSaved={() => {
          toast('Cash recorded. The order is Paid.');
          go('cash-recorded');
        }}
      />
    ),
  },
  {
    key: 'cash-recorded',
    component: 'S6.3',
    label: 'Cash recorded, Paid',
    chip: { label: 'Out for delivery', tone: 'info' },
    reached: 4,
    payment: { label: 'Paid', tone: 'success' },
    actions: ({ go }) => <Button label="Mark as Delivered" fullWidth onPress={() => go('delivered')} />,
  },
];
