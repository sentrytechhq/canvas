import { router } from 'expo-router';

import { Button } from '@/components/canvas';

import type { OrderStateDef } from '../types';

/**
 * S5.2 Accept or decline. Accept moves the Pending order to Accepted (the S5.4 'accepted' state,
 * Figma 2513:23593). Decline opens SCR-S-09 (decline-screen.tsx). Also: Two buyers, last stock
 * (2513:23853) and the declined order with its reason (2513:24078). Status changed elsewhere
 * (2513:24952) is the S5.5 'auto-cancel' state.
 */
export const S5_2_STATES: OrderStateDef[] = [
  {
    key: 'last-stock',
    component: 'S5.2',
    label: 'Two buyers, last stock',
    chip: { label: 'Awaiting Acceptance', tone: 'info' },
    reached: 1,
    banner: {
      tone: 'warning',
      title: 'Not enough stock',
      message:
        'Another order took the last Portland Cement 40 kg. You have 4 bags left and this order needs 10. You can decline it as out of stock.',
    },
    actions: ({ orderId }) => (
      <Button
        label="Decline as out of stock"
        type="destructive"
        fullWidth
        onPress={() => router.push({ pathname: '/seller-order/[orderId]/decline', params: { orderId, reason: 'Out of stock' } })}
      />
    ),
  },
  {
    key: 'declined',
    component: 'S5.2',
    label: 'Declined with a reason',
    chip: { label: 'Declined', tone: 'error' },
    reached: 1,
    banner: {
      tone: 'error',
      title: 'You declined this order',
      message: 'Reason: Out of stock. The buyer sees your reason. Nothing was paid.',
    },
  },
];
