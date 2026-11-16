import { Button } from '@/components/canvas';

import type { OrderStateDef } from '../types';

/**
 * S5.3 Cancellation request (AC-S-114 to AC-S-117). Only the request frame is drawn
 * (Figma 2513:24457); the accepted and declined results follow its text (spec gap 1).
 */
export const S5_3_STATES: OrderStateDef[] = [
  {
    key: 'cancel-request',
    component: 'S5.3',
    label: 'Cancellation request',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 2,
    banner: {
      tone: 'warning',
      title: 'Cancellation request from the buyer',
      message: 'The buyer asked to cancel this accepted order before it is Ready. Accept or decline the request.',
    },
    actions: ({ go }) => (
      <>
        <Button label="Accept cancellation" fullWidth onPress={() => go('cancel-accepted')} />
        <Button label="Decline request" type="secondary" fullWidth onPress={() => go('cancel-declined')} />
      </>
    ),
  },
  {
    key: 'cancel-accepted',
    component: 'S5.3',
    label: 'Cancellation accepted',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 2,
    banner: {
      tone: 'neutral',
      title: 'Order cancelled at the buyer’s request',
      message: 'You accepted the cancellation. The buyer has been told. Nothing was paid.',
    },
  },
  {
    key: 'cancel-declined',
    component: 'S5.3',
    label: 'Cancellation declined',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 2,
    banner: {
      tone: 'info',
      title: 'Cancellation request declined',
      message: 'The order stays Accepted. The buyer has been told. Prepare the order as usual.',
    },
  },
];
