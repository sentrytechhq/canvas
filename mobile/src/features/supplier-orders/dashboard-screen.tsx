import { router, useLocalSearchParams } from 'expo-router';
import { useState, type ReactNode } from 'react';

import { DemoStatePicker, EmptyState, OrderCard, Screen, SkeletonCard, StatusTabs, type StatusTone } from '@/components/canvas';
import { formatPeso } from '@/utils/format';

import { declinedOrders } from './declined-orders';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'awaiting', label: 'Awaiting Acceptance' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'ready-pickup', label: 'Ready for pickup' },
  { key: 'ready', label: 'Ready for delivery' },
  { key: 'out', label: 'Out for delivery' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'declined', label: 'Declined' },
] as const;
export type DashboardTab = (typeof TABS)[number]['key'];

const STATES = [
  { key: 'list', label: 'Orders' },
  { key: 'loading', label: 'Loading' },
  { key: 'none', label: 'No orders yet' },
] as const;

type SupplierOrderRow = {
  id: string;
  buyer: string;
  date: string;
  total: number;
  tab: Exclude<DashboardTab, 'all'>;
  status: { label: string; tone: StatusTone };
  paid?: boolean;
  pickup?: boolean;
  /** SCR-S-08 sample state this card opens. */
  state: string;
};

/**
 * Fake orders. Awaiting samples follow Figma 2513:23358 (Juan Dela Cruz ₱3,420.00, Maria Santos
 * ₱8,150.00, Pedro Reyes ₱1,280.00); Maria Santos shows Unpaid here because a cash order awaiting
 * acceptance cannot be paid. Completed samples come from S7.1 (2513:23403).
 */
const ORDERS: SupplierOrderRow[] = [
  { id: 'CNV-1042', buyer: 'Juan Dela Cruz', date: 'Oct 12, 2026', total: 3420, tab: 'awaiting', status: { label: 'Awaiting Acceptance', tone: 'info' }, state: 'pending' },
  { id: 'CNV-1041', buyer: 'Maria Santos', date: 'Oct 12, 2026', total: 8150, tab: 'awaiting', status: { label: 'Awaiting Acceptance', tone: 'info' }, state: 'pending' },
  { id: 'CNV-1039', buyer: 'Pedro Reyes', date: 'Oct 11, 2026', total: 1280, tab: 'awaiting', status: { label: 'Awaiting Acceptance', tone: 'info' }, state: 'pending' },
  { id: 'CNV-1037', buyer: 'Liza Ramos', date: 'Oct 11, 2026', total: 4560, tab: 'accepted', status: { label: 'Accepted', tone: 'info' }, state: 'accepted' },
  { id: 'CNV-1036', buyer: 'Ramon Cruz', date: 'Oct 10, 2026', total: 2300, tab: 'ready-pickup', status: { label: 'Ready for pickup', tone: 'info' }, pickup: true, state: 'pickup-ready' },
  { id: 'CNV-1035', buyer: 'Grace Lim', date: 'Oct 10, 2026', total: 6720, tab: 'ready', status: { label: 'Ready for delivery', tone: 'info' }, state: 'ready-delivery' },
  { id: 'CNV-1033', buyer: 'Jose Bautista', date: 'Oct 9, 2026', total: 3940, tab: 'out', status: { label: 'Out for delivery', tone: 'info' }, state: 'out-for-delivery' },
  { id: 'CNV-1031', buyer: 'Ana Villanueva', date: 'Oct 9, 2026', total: 2150, tab: 'completed', status: { label: 'Completed', tone: 'success' }, paid: true, state: 'completed' },
  { id: 'CNV-1028', buyer: 'Carlo Mendoza', date: 'Oct 8, 2026', total: 5600, tab: 'completed', status: { label: 'Completed', tone: 'success' }, paid: true, state: 'completed' },
  { id: 'CNV-1025', buyer: 'Nina Garcia', date: 'Oct 7, 2026', total: 1890, tab: 'cancelled', status: { label: 'Cancelled', tone: 'neutral' }, state: 'auto-cancel' },
  { id: 'CNV-1020', buyer: 'Tess Navarro', date: 'Oct 6, 2026', total: 2480, tab: 'declined', status: { label: 'Declined', tone: 'error' }, state: 'declined' },
];

type DashboardProps = {
  /** Top bar action, e.g. the notifications bell (S8.1). */
  topAction?: ReactNode;
};

/**
 * SCR-S-07 Orders, supplier dashboard (tab root). S5.1: status tabs and one card per order
 * (Figma 2513:23358), Loading (2513:23437), Empty tab (2513:23450) and No orders yet (2743:17430).
 * Figma has no "All" tab; the spec lists one, so it is kept first. S7.1 built the Completed tab.
 */
export function SupplierDashboardScreen({ topAction }: DashboardProps) {
  const params = useLocalSearchParams<{ status?: DashboardTab }>();
  const [tab, setTab] = useState<DashboardTab>(params.status ?? 'all');
  const [demo, setDemo] = useState<(typeof STATES)[number]['key']>('list');

  const declined = declinedOrders.useValue();
  // S5.2: an order declined on SCR-S-09 moves to the Declined tab.
  const all = ORDERS.map((o) =>
    declined[o.id] !== undefined
      ? { ...o, tab: 'declined' as const, status: { label: 'Declined', tone: 'error' as const }, state: 'declined' }
      : o,
  );
  const rows = demo === 'none' ? [] : tab === 'all' ? all : all.filter((o) => o.tab === tab);

  return (
    <Screen
      title="Orders"
      topAction={topAction}
      header={
        <>
          <DemoStatePicker states={STATES} value={demo} onChange={setDemo} />
          <StatusTabs tabs={TABS} value={tab} onChange={setTab} />
        </>
      }>
      {demo === 'loading' ? (
        <>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </>
      ) : demo === 'none' ? (
        <EmptyState
          icon="receipt_long"
          title="No orders yet"
          message="When a buyer orders from your store, it shows here and you get a notification."
          actionLabel="Check your store"
          onAction={() => router.navigate('/seller-store')}
        />
      ) : rows.length === 0 ? (
        <EmptyState icon="receipt_long" title="No orders here" message="This tab has no orders. New orders come with a notification." />
      ) : (
        rows.map((order) => (
          <OrderCard
            key={order.id}
            title={order.buyer}
            subtitle={`Order #${order.id} · ${order.date}`}
            amount={formatPeso(order.total)}
            method={order.pickup ? 'Cash on pickup' : 'Cash on delivery'}
            status={order.status}
            payment={order.paid ? { label: 'Paid', tone: 'success' } : { label: 'Unpaid', tone: 'neutral' }}
            onPress={() => router.push({ pathname: '/seller-order/[orderId]', params: { orderId: order.id, state: order.state } })}
          />
        ))
      )}
    </Screen>
  );
}
