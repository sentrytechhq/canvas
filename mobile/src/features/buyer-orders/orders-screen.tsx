import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
  Banner,
  Button,
  DemoStatePicker,
  EmptyState,
  OrderCard,
  Screen,
  SkeletonCard,
  StatusTabs,
} from '@/components/canvas';
import { formatPeso } from '@/utils/format';

import { SAMPLE_ORDERS } from './sample-data';

/** Tabs follow the tracker status names (spec B5.1 gap 1: the sticker sheet still has old names). */
const TABS = [
  { key: 'all', label: 'All' },
  { key: 'awaiting', label: 'Awaiting Acceptance' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'ready', label: 'Ready' },
  { key: 'out', label: 'Out for delivery' },
  { key: 'confirm', label: 'Awaiting buyer confirmation' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'declined', label: 'Declined' },
] as const;
type TabKey = (typeof TABS)[number]['key'];

const STATES = [
  { key: 'list', label: 'Orders' },
  { key: 'empty', label: 'Empty' },
  { key: 'loading', label: 'Loading' },
  { key: 'error', label: 'Cannot load' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

const TAB_STATUS: Record<Exclude<TabKey, 'all'>, string[]> = {
  awaiting: ['Awaiting Acceptance'],
  accepted: ['Accepted'],
  ready: ['Ready for delivery', 'Ready for pickup'],
  out: ['Out for delivery'],
  confirm: ['Awaiting buyer confirmation'],
  completed: ['Completed'],
  cancelled: ['Cancelled'],
  declined: ['Declined'],
};

/**
 * SCR-B-10 Orders. B5.1 Default (Figma 2513:18024): status tabs and one card per supplier order;
 * a card opens SCR-B-11 in that order's state. B5.5: Empty (2513:18116), Loading (2513:18130)
 * and Cannot load (2513:18144).
 */
export function BuyerOrdersScreen() {
  const params = useLocalSearchParams<{ status?: TabKey }>();
  const [tab, setTab] = useState<TabKey>(params.status ?? 'all');
  const [state, setState] = useState<StateKey>('list');

  const orders = tab === 'all' ? SAMPLE_ORDERS : SAMPLE_ORDERS.filter((o) => TAB_STATUS[tab].includes(o.status));

  return (
    <Screen
      title="Orders"
      header={
        <>
          <DemoStatePicker states={STATES} value={state} onChange={setState} />
          <StatusTabs tabs={TABS} value={tab} onChange={setTab} />
        </>
      }>
      {state === 'loading' ? (
        <>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </>
      ) : state === 'error' ? (
        <>
          <Banner tone="error" title="Cannot load your orders" message="Your orders are safe. Check your connection and try again." />
          <EmptyState
            icon="refresh"
            title="Orders did not load"
            message="Nothing was lost. Try again in a moment."
            actionLabel="Try again"
            onAction={() => setState('list')}
          />
        </>
      ) : state === 'empty' || orders.length === 0 ? (
        <EmptyState
          icon="receipt_long"
          title="No orders yet"
          message="Orders you place will show here."
          actionLabel="Browse products"
          onAction={() => router.navigate('/home')}
        />
      ) : (
        orders.map((order) => (
          <OrderCard
            key={order.id}
            title={order.supplier}
            subtitle={`Order ${order.id} · ${order.placed}`}
            amount={formatPeso(order.items.reduce((s, i) => s + i.total, 0) + order.deliveryFee)}
            method={order.fulfillment === 'pickup' ? 'Cash on pickup' : 'Cash on delivery'}
            status={{ label: order.status, tone: order.statusTone }}
            payment={
              order.paid ? { label: 'Paid', tone: 'success' } : { label: 'Unpaid', tone: 'neutral' }
            }
            onPress={() => router.push({ pathname: '/order/[orderId]', params: { orderId: order.id } })}
          />
        ))
      )}
      {state === 'list' && tab !== 'all' && orders.length === 0 ? (
        <Button label="Show all orders" type="tertiary" onPress={() => setTab('all')} />
      ) : null}
    </Screen>
  );
}
