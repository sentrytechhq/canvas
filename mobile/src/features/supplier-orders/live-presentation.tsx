import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, InfoRow, StatusChip, type StatusTone } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import type { Order } from '../live-order';
import { OrderItemsBreakdown, OrderPaymentBreakdown } from '../order-computation';

// Original SVG exported from Figma 2743:17454 / receipt. Keep independent of platform symbols.
const RECEIPT = require('../../../assets/images/supplier-orders/empty-receipt.svg');

export const SUPPLIER_ORDER_TABS = [
  { key: 'awaiting_acceptance', label: 'Awaiting Acceptance' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'ready_for_pickup', label: 'Ready for pickup' },
  { key: 'ready_for_delivery', label: 'Ready for delivery' },
  { key: 'out_for_delivery', label: 'Out for delivery' },
  { key: 'awaiting_buyer_confirmation', label: 'Delivered' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'declined', label: 'Declined' },
  { key: 'all', label: 'All' },
  { key: 'history', label: 'Previous orders' },
] as const;
export type SupplierOrderTab = (typeof SUPPLIER_ORDER_TABS)[number]['key'];

export function supplierStatus(value: string) {
  return SUPPLIER_ORDER_TABS.find(tab => tab.key === value)?.label ?? value.replaceAll('_', ' ');
}

function tone(status: string): StatusTone {
  if (status === 'completed') return 'success';
  if (status === 'declined') return 'error';
  if (status === 'cancelled') return 'neutral';
  return 'info';
}

function date(value?: string) {
  return value ? new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

function address(value: string) {
  try {
    const parsed: unknown = JSON.parse(value);
    if (parsed && typeof parsed === 'object') {
      const fields = parsed as Record<string, unknown>;
      return ['street', 'barangay', 'city_municipality', 'province'].map(key => fields[key]).filter(part => typeof part === 'string' && part.length).join(', ');
    }
  } catch { /* Earlier snapshots may already contain formatted text. */ }
  return value;
}

export function SupplierOrderEmpty({ filtered }: { filtered: boolean }) {
  return <View style={styles.empty}>
    <View style={styles.circle}>
      <Image source={RECEIPT} style={styles.receipt} accessibilityLabel="" />
    </View>
    <Text style={[CanvasType.title, styles.emptyTitle]} accessibilityRole="header">{filtered ? 'No orders here' : 'No orders yet'}</Text>
    <Text style={[CanvasType.bodySmall, styles.emptyMessage]}>{filtered ? 'This tab has no orders. New orders come with a notification.' : 'New orders will show here with a notification.'}</Text>
  </View>;
}

export function SupplierOrderRows({ orders, onOpen }: { orders: Order[]; onOpen: (order: Order) => void }) {
  return <View style={styles.group}>
    {orders.map((order, index) => <Pressable key={order.order_id} accessibilityRole="button" accessibilityLabel={`Open order ${order.order_number}`}
      onPress={() => onOpen(order)} style={({ pressed }) => [styles.entry, index > 0 && styles.separator, pressed && styles.pressed]}>
      <View style={styles.row}>
        <Text style={[CanvasType.sectionTitle, styles.name]}>{order.recipient_name || order.order_number}</Text>
        <StatusChip label={supplierStatus(order.order_status)} tone={tone(order.order_status)} />
      </View>
      <Text style={[CanvasType.helper, styles.muted]}>Order #{order.order_number}{order.placed_at ? ` · ${date(order.placed_at)}` : ''}</Text>
      <View style={styles.row}>
        <Text style={[CanvasType.sectionTitle, styles.amount]}>{formatPeso(Number(order.total_amount))}</Text>
        <Text style={[CanvasType.helper, styles.method]}>{order.fulfillment_method === 'pickup' ? 'Cash on pickup' : 'Cash on delivery'}</Text>
        <StatusChip label={order.payment_status === 'paid' ? 'Paid' : 'Unpaid'} tone={order.payment_status === 'paid' ? 'success' : 'neutral'} />
      </View>
    </Pressable>)}
  </View>;
}

export function SupplierOrderSummary({ order }: { order: Order }) {
  const pickup = order.fulfillment_method === 'pickup';
  const steps = pickup
    ? ['Awaiting Acceptance', 'Accepted', 'Ready for pickup', 'Completed']
    : ['Awaiting Acceptance', 'Accepted', 'Ready for delivery', 'Out for delivery', 'Delivered', 'Completed'];
  const statuses = pickup
    ? ['awaiting_acceptance', 'accepted', 'ready_for_pickup', 'completed']
    : ['awaiting_acceptance', 'accepted', 'ready_for_delivery', 'out_for_delivery', 'awaiting_buyer_confirmation', 'completed'];
  const reached = statuses.indexOf(order.order_status);
  return <>
    <View style={styles.row}>
      <Text style={[CanvasType.helper, styles.date]}>{date(order.placed_at)}</Text>
      <StatusChip label={supplierStatus(order.order_status)} tone={tone(order.order_status)} />
    </View>
    <View style={styles.tracker} accessibilityLabel={`Order status: ${supplierStatus(order.order_status)}`}>
      {steps.map((step, index) => <View key={step} style={styles.step}>
        <View style={[styles.track, index <= reached && styles.trackDone]} />
        <Text style={styles.stepLabel}>{step}</Text>
      </View>)}
    </View>
    <OrderItemsBreakdown order={order} />
    <Card title={pickup ? 'Pickup' : 'Delivery'}>
      {order.recipient_name ? <Text style={[CanvasType.bodySmall, styles.text]}>{order.recipient_name}</Text> : null}
      {order.recipient_mobile ? <Text style={[CanvasType.bodySmall, styles.muted]}>{order.recipient_mobile}</Text> : null}
      {order.delivery_address_copy ? <Text style={[CanvasType.bodySmall, styles.muted]}>{address(order.delivery_address_copy)}</Text> : null}
      {pickup ? <InfoRow label="Store" value={order.store_name} /> : null}
      {!order.recipient_name && ['completed', 'cancelled', 'declined'].includes(order.order_status)
        ? <Text style={[CanvasType.bodySmall, styles.muted]}>Contact details are hidden now that the order is closed.</Text> : null}
      {order.deadline ? <InfoRow label="Deadline" value={new Date(order.deadline.at).toLocaleString()} /> : null}
    </Card>
    <OrderPaymentBreakdown order={order} />
  </>;
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', paddingTop: 24, paddingBottom: 24, gap: 16 },
  circle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#F0EEEB', alignItems: 'center', justifyContent: 'center' },
  receipt: { width: 32, height: 32 },
  emptyTitle: { color: CanvasColors.textPrimary, textAlign: 'center', lineHeight: 28 },
  emptyMessage: { color: CanvasColors.textSecondary, textAlign: 'center' },
  group: { borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 8, overflow: 'hidden', backgroundColor: CanvasColors.surfaceDefault },
  entry: { padding: 20, gap: 10 },
  separator: { borderTopWidth: 1, borderTopColor: CanvasColors.borderSubtle },
  pressed: { backgroundColor: CanvasColors.bgPrimary },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flex: 1, color: CanvasColors.textPrimary },
  amount: { color: CanvasColors.textPrimary },
  method: { flex: 1, color: CanvasColors.textSecondary },
  muted: { color: CanvasColors.textSecondary },
  text: { color: CanvasColors.textPrimary },
  date: { flex: 1, color: CanvasColors.textSecondary },
  tracker: { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingVertical: 20, borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 8, backgroundColor: CanvasColors.surfaceDefault },
  step: { flex: 1, gap: 8 },
  track: { height: 4, borderRadius: 2, backgroundColor: CanvasColors.borderSubtle },
  trackDone: { backgroundColor: CanvasColors.brandOrange },
  stepLabel: { ...CanvasType.helper, fontSize: 10, lineHeight: 12, textAlign: 'center', color: CanvasColors.textSecondary },
});
