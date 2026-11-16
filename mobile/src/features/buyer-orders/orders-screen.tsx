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

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'awaiting', label: 'Awaiting Acceptance' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
] as const;
type TabKey = (typeof TABS)[number]['key'];

const STATES = [
  { key: 'list', label: 'Orders' },
  { key: 'empty', label: 'Empty' },
  { key: 'loading', label: 'Loading' },
  { key: 'error', label: 'Cannot load' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

const TAB_STATUS: Record<Exclude<TabKey, 'all'>, string> = {
  awaiting: 'Awaiting Acceptance',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

/**
 * SCR-B-10 Orders (B5.5 Order history): Empty (Figma 2513:18116), Loading (2513:18130)
 * and Cannot load (2513:18144). The default list with every status belongs to B5.1;
 * a short sample list is shown so old orders can open SCR-B-11 (AC-B-176, AC-B-177).
 */
export function BuyerOrdersScreen() {
  const params = useLocalSearchParams<{ status?: TabKey }>();
  const [tab, setTab] = useState<TabKey>(params.status ?? 'all');
  const [state, setState] = useState<StateKey>('list');

  const orders = tab === 'all' ? SAMPLE_ORDERS : SAMPLE_ORDERS.filter((o) => o.status === TAB_STATUS[tab]);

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
              order.status === 'Completed' ? { label: 'Paid', tone: 'success' } : { label: 'Unpaid', tone: 'neutral' }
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
