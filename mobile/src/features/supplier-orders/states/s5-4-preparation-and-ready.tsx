import { Button } from '@/components/canvas';

import type { OrderStateDef } from '../types';

/** S5.4 Preparation and ready status (AC-S-109 to AC-S-111, AC-S-117). */
export const S5_4_STATES: OrderStateDef[] = [
  {
    key: 'accepted',
    component: 'S5.4',
    label: 'Accepted, preparing',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 2,
    actions: ({ go }) => (
      <>
        <Button label="Mark Ready for delivery" fullWidth onPress={() => go('ready-delivery')} />
        <Button label="Unable to fulfill" type="secondary" fullWidth onPress={() => go('unable')} />
      </>
    ),
  },
  {
    // Figma 2516:12173: packed at the store; Out for delivery when it leaves.
    key: 'ready-delivery',
    component: 'S5.4',
    label: 'Ready for delivery',
    chip: { label: 'Ready for delivery', tone: 'info' },
    reached: 3,
    banner: {
      tone: 'info',
      title: 'Ready for delivery',
      message: 'The order is packed at the store. Select Out for delivery when it leaves the store.',
    },
    actions: ({ go }) => <Button label="Mark Out for delivery" fullWidth onPress={() => go('out-for-delivery')} />,
  },
  {
    // Figma 2513:23796 (AC-S-110): the action is refused because the status changed elsewhere.
    key: 'changed-elsewhere',
    component: 'S5.4',
    label: 'Status changed elsewhere',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 1,
    banner: {
      tone: 'error',
      title: 'Action not done',
      message: 'This order was cancelled by the buyer, so it can no longer be accepted. Only valid actions are shown.',
    },
  },
  {
    // Figma 2513:24881 (AC-S-112): pickup order is ready; hand over only after payment.
    key: 'pickup-ready',
    component: 'S5.4',
    label: 'Ready for pickup',
    chip: { label: 'Ready for pickup', tone: 'info' },
    reached: 3,
    pickup: true,
    banner: {
      tone: 'info',
      title: 'Hand over after payment',
      message:
        'Hand over the goods only after you collect the full amount due and record it. The order then shows Awaiting buyer confirmation. If the buyer cannot pay in full, there is no hand-over.',
    },
    actions: ({ go }) => <Button label="Record cash and hand over" fullWidth onPress={() => go('pickup-handover')} />,
  },
];
