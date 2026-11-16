import { router } from 'expo-router';

import { Button } from '@/components/canvas';

import type { OrderStateDef } from '../types';

/** S6.1 Dispatch, delivery and privacy (AC-S-100, AC-S-126 to AC-S-129, AC-S-138). */
export const S6_1_STATES: OrderStateDef[] = [
  {
    // Figma 2513:23661: the order has left the store.
    key: 'out-for-delivery',
    component: 'S6.1',
    label: 'Out for delivery',
    chip: { label: 'Out for delivery', tone: 'info' },
    reached: 4,
    actions: ({ go, toast }) => (
      <>
        <Button
          label="Mark as Delivered"
          fullWidth
          onPress={() => toast('Record the cash collected first. An Unpaid order cannot be marked Delivered.')}
        />
        <Button label="Record cash collected" type="secondary" fullWidth onPress={() => go('cash-record')} />
        <Button label="Record failed attempt" type="tertiary" fullWidth onPress={() => go('failed-sheet')} />
      </>
    ),
  },
  {
    // Figma 2513:23730 (AC-S-129): no proof of delivery is asked.
    key: 'delivered',
    component: 'S6.1',
    label: 'Delivered',
    chip: { label: 'Delivered', tone: 'success' },
    reached: 5,
    payment: { label: 'Paid', tone: 'success' },
    banner: {
      tone: 'success',
      title: 'Delivered',
      message: 'Delivered Oct 14, 3:10 PM. The buyer will confirm receipt.',
    },
  },
  {
    // Figma 2513:24392 (AC-S-127, AC-S-100): buyer phone and address hidden after completion.
    key: 'completed',
    component: 'S6.1',
    label: 'Completed, contact hidden',
    chip: { label: 'Completed', tone: 'success' },
    reached: 6,
    payment: { label: 'Paid', tone: 'success' },
    hideContact: true,
    actions: ({ orderId }) => (
      <Button
        label="View problem report"
        type="secondary"
        fullWidth
        onPress={() => router.push({ pathname: '/seller-order/[orderId]/report', params: { orderId } })}
      />
    ),
  },
];
