import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  DemoStatePicker,
  Divider,
  InfoRow,
  Screen,
  StatusChip,
  type StatusTone,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { findOrder } from './sample-data';

/**
 * B5.4 states of SCR-B-11 Order details (AC-B-163, AC-B-164, AC-B-173).
 * The Default (in progress) state belongs to B5.1; it is kept simple here.
 * Replacement offer (2513:20635) is a later release and is not built.
 */
const STATES = [
  { key: 'default', label: 'Awaiting Acceptance' },
  { key: 'no-answer', label: 'Cancelled: no answer' },
  { key: 'declined', label: 'Declined' },
  { key: 'not-collected', label: 'Pickup not collected' },
] as const;
export type BuyerOrderState = (typeof STATES)[number]['key'];

type StateView = {
  chip: { label: string; tone: StatusTone };
  steps: string[];
  banner?: { title: string; message: string };
  browse?: boolean;
  pickup?: boolean;
};

function viewFor(state: BuyerOrderState, supplier: string): StateView {
  switch (state) {
    case 'no-answer':
      return {
        chip: { label: 'Cancelled', tone: 'neutral' },
        steps: ['Awaiting Acceptance', 'Cancelled'],
        banner: {
          title: 'Cancelled: no answer within 24 hours',
          message: `${supplier} did not accept or decline within 24 hours, so this order is cancelled. Nothing was paid, so there is no refund. Your orders from other suppliers are not affected.`,
        },
        browse: true,
      };
    case 'declined':
      return {
        chip: { label: 'Declined', tone: 'error' },
        steps: ['Awaiting Acceptance', 'Declined'],
        banner: {
          title: 'Declined by the supplier',
          message: 'Reason: not enough stock for the steel bars right now.',
        },
        browse: true,
      };
    case 'not-collected':
      return {
        chip: { label: 'Cancelled', tone: 'neutral' },
        steps: ['Awaiting Acceptance', 'Accepted', 'Ready for pickup', 'Cancelled'],
        banner: {
          title: 'Cancelled: not collected',
          message: 'The order was not collected by Oct 21, 7 days after it was Ready for pickup, so it is cancelled. Nothing was paid.',
        },
        browse: true,
        pickup: true,
      };
    default:
      return {
        chip: { label: 'Awaiting Acceptance', tone: 'info' },
        steps: ['Awaiting Acceptance'],
      };
  }
}

export function BuyerOrderDetailsScreen() {
  const params = useLocalSearchParams<{ orderId?: string; state?: BuyerOrderState }>();
  const order = findOrder(params.orderId);
  const [state, setState] = useState<BuyerOrderState>(params.state ?? 'default');
  const view = viewFor(state, order.supplier);
  const itemsTotal = order.items.reduce((sum, i) => sum + i.total, 0);
  const fee = view.pickup ? 0 : order.deliveryFee;

  return (
    <Screen
      title="Order details"
      onBack={() => router.back()}
      header={<DemoStatePicker states={STATES} value={state} onChange={setState} />}
      footer={
        view.browse ? (
          <ActionBar>
            <Button label="Browse products" fullWidth onPress={() => router.navigate('/home')} />
          </ActionBar>
        ) : undefined
      }>
      {view.banner ? <Banner tone="error" title={view.banner.title} message={view.banner.message} /> : null}

      <Card title={order.supplier}>
        <Text style={[CanvasType.helper, styles.muted]}>
          Order {order.id} · Placed {order.placed}
        </Text>
        <View style={styles.chips}>
          <StatusChip label={view.chip.label} tone={view.chip.tone} />
          <StatusChip label="Unpaid" tone="neutral" />
        </View>
      </Card>

      <Card title="Order status">
        {view.steps.map((step, index) => (
          <View key={step} style={styles.step}>
            <View style={styles.stepMarker}>
              <View style={styles.stepDot} />
              {index < view.steps.length - 1 ? <View style={styles.stepLine} /> : null}
            </View>
            <Text style={[CanvasType.bodySmall, styles.stepText]}>{step}</Text>
          </View>
        ))}
      </Card>

      <Card title="Items">
        {order.items.map((item) => (
          <View key={item.name}>
            <InfoRow label={item.name} value={formatPeso(item.total)} />
            <Text style={[CanvasType.helper, styles.muted]}>{item.detail}</Text>
          </View>
        ))}
        <Divider />
        <InfoRow label={view.pickup ? 'Pickup' : 'Delivery fee'} value={view.pickup ? 'No fee' : formatPeso(fee)} />
        <InfoRow label="Total" value={formatPeso(itemsTotal + fee)} strong />
      </Card>

      <Card title="Supplier">
        <Text style={[CanvasType.bodySmall, styles.strong]}>{order.supplier}</Text>
        <Text style={[CanvasType.helper, styles.muted]}>{order.supplierCity}</Text>
      </Card>

      <Card title={view.pickup ? 'Pickup' : 'Delivery information'}>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Juan Dela Cruz · 0917 123 4567</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          {view.pickup
            ? `Pick up at ${order.supplier}, ${order.supplierCity}`
            : 'Blk 4 Lot 12, Sampaguita St., San Jose, Antipolo City, Rizal'}
        </Text>
      </Card>

      <Card title="Payment">
        <InfoRow label="Method" value={view.pickup ? 'Cash on pickup' : 'Cash on delivery'} />
        <InfoRow label="Status" aside={<StatusChip label="Unpaid" tone="neutral" />} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  chips: {
    flexDirection: 'row',
    gap: 8,
  },
  step: {
    flexDirection: 'row',
    gap: 12,
    minHeight: 32,
  },
  stepMarker: {
    alignItems: 'center',
    width: 14,
  },
  stepDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: CanvasColors.brandOrange,
    marginTop: 3,
  },
  stepLine: {
    flex: 1,
    width: 2,
    backgroundColor: CanvasColors.textPrimary,
  },
  stepText: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
});
