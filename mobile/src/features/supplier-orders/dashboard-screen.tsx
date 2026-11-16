import { router, useLocalSearchParams } from 'expo-router';
import { useState, type ReactNode } from 'react';

import { Banner, OrderCard, Screen, StatusTabs } from '@/components/canvas';
import { formatPeso } from '@/utils/format';

import { OrderStateLinks } from './state-links';

const TABS = [
  { key: 'awaiting', label: 'Awaiting Acceptance' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'ready', label: 'Ready for delivery' },
  { key: 'out', label: 'Out for delivery' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
] as const;
export type DashboardTab = (typeof TABS)[number]['key'];

/** Fake completed orders (Figma 2513:23403). */
const COMPLETED = [
  { id: 'CNV-1031', buyer: 'Ana Villanueva', date: 'Oct 9, 2026', total: 2150 },
  { id: 'CNV-1028', buyer: 'Carlo Mendoza', date: 'Oct 8, 2026', total: 5600 },
];

type DashboardProps = {
  /** Top bar action, e.g. the notifications bell (S8.1). */
  topAction?: ReactNode;
};

/**
 * SCR-S-07 Orders, supplier dashboard (tab root). S7.1 part: the Completed tab with order cards
 * that open the closed order (AC-S-120, AC-S-121; Figma 2513:23403). The other tabs belong to S5.1;
 * until then they list the order details states to preview.
 */
export function SupplierDashboardScreen({ topAction }: DashboardProps) {
  const params = useLocalSearchParams<{ status?: DashboardTab }>();
  const [tab, setTab] = useState<DashboardTab>(params.status ?? 'completed');

  return (
    <Screen title="Orders" topAction={topAction} header={<StatusTabs tabs={TABS} value={tab} onChange={setTab} />}>
      {tab === 'completed' ? (
        COMPLETED.map((order) => (
          <OrderCard
            key={order.id}
            title={order.buyer}
            subtitle={`Order #${order.id} · ${order.date}`}
            amount={formatPeso(order.total)}
            method="Cash on delivery"
            status={{ label: 'Completed', tone: 'success' }}
            payment={{ label: 'Paid', tone: 'success' }}
            onPress={() => router.push({ pathname: '/seller-order/[orderId]', params: { orderId: order.id, state: 'completed' } })}
          />
        ))
      ) : (
        <>
          <Banner tone="neutral" title="Placeholder" message="This tab comes with S5.1. Preview the order states below." />
          <OrderStateLinks />
        </>
      )}
    </Screen>
  );
}
