import { router } from 'expo-router';

import { Button } from '@/components/canvas';

import type { OrderStateDef } from '../types';

/**
 * S5.1 Order intake: the Pending order (Figma 2513:23524) with Accept and Decline (AC-S-093).
 * What Accept and Decline do belongs to S5.2.
 */
export const S5_1_STATES: OrderStateDef[] = [
  {
    key: 'pending',
    component: 'S5.1',
    label: 'Awaiting Acceptance',
    chip: { label: 'Awaiting Acceptance', tone: 'info' },
    reached: 1,
    banner: {
      tone: 'info',
      title: 'New order · Accept or decline within 24 hours',
      message: 'If you do not answer by Oct 13, 10:00 AM, the order is cancelled automatically.',
    },
    actions: ({ go, orderId }) => (
      <>
        <Button label="Accept order" fullWidth onPress={() => go('accepted')} />
        <Button
          label="Decline"
          type="secondary"
          fullWidth
          onPress={() => router.push({ pathname: '/seller-order/[orderId]/decline', params: { orderId } })}
        />
      </>
    ),
  },
];
