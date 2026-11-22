import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { ActionBar, Banner, Button, Card, Divider, EmptyState, Icon, InfoRow, Screen, StatusChip } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import type { Order } from '@/features/live-order';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { moneyCents, showMoney } from '@/utils/order-computation';
import { ProcessStatus } from '@/components/canvas/process-status';

export { ConnectedDeliveryScreen as LiveCheckoutScreen } from './connected-delivery';
export { ConnectedReviewScreen as LiveReviewScreen } from './connected-review';

type ConfirmedOrder = Pick<Order, 'order_id' | 'order_number' | 'store_name' | 'order_status' | 'payment_status' | 'total_amount' | 'delivery_fee'> & {
  payment_method: string;
};

export function LiveConfirmationScreen() {
  const { checkoutId } = useLocalSearchParams<{ checkoutId: string }>();
  const result = useCanvasData<{ orders: ConfirmedOrder[] }>(
    checkoutId ? '/buyer/checkouts/' + encodeURIComponent(checkoutId) : null,
    { retainOnRefresh: true },
  );
  const orders = result.data?.orders ?? [];
  const multiple = orders.length > 1;
  const total = orders.reduce((sum, order) => sum + (moneyCents(order.total_amount) ?? 0n), 0n);
  const methods = [...new Set(orders.map(order => label(order.payment_method)))];
  const statuses = [...new Set(orders.map(order => label(order.payment_status)))];
  const viewOrders = () => router.dismissTo({ pathname: '/(buyer)/(tabs)/orders', params: { refresh: checkoutId } });

  return (
    <Screen title="Order confirmation" onBack={viewOrders}
      footer={<ActionBar>
        <Button label="View my orders" fullWidth onPress={viewOrders} />
        <Button label="Continue shopping" type="secondary" fullWidth onPress={() => router.dismissTo('/home')} />
      </ActionBar>}>
      {result.loading ? <ProcessStatus message="Loading your saved orders…" /> : null}
      {result.error ? <Banner tone="error" title="Could not load your order confirmation" message={result.error}>
        <Button label="Retry" type="secondary" onPress={result.reload} />
      </Banner> : null}
      {orders.length ? <>
        <View style={styles.hero}>
          <View style={styles.successIcon}><Icon name="check" size={28} color={CanvasColors.statusSuccessText} /></View>
          <Text style={styles.heading} accessibilityRole="header">
            {multiple ? 'Thank you, we received your orders' : 'Thank you, we received your order'}
          </Text>
          <Text style={[styles.muted, styles.center]}>
            {multiple ? `${orders.length} orders were placed, one for each supplier. ` : 'Your order was placed. '}
            This summary is for your records. Your official receipt comes from the supplier.
          </Text>
        </View>
        {orders.map(order => <ConfirmedOrderCard key={order.order_id} order={order} />)}
        <Card title="Payment">
          <InfoRow label="Method" value={methods.join(' / ')} />
          <InfoRow label="Status" value={statuses.join(' / ')} />
          <Divider />
          <InfoRow label="Total" value={showMoney(total)} strong />
        </Card>
        <Card title="What happens next">
          <NextStep active text="Each supplier accepts or declines your order." />
          <NextStep text="We notify you as soon as they respond." />
          <NextStep text="Track every order in My orders." />
          <Text style={styles.muted}>To make changes after placing an order, follow the cancellation rules and place a new order.</Text>
        </Card>
      </> : !result.loading && !result.error ? <EmptyState icon="receipt_long" title="No orders to show" message="Open My orders to see your saved orders." /> : null}
    </Screen>
  );
}

function ConfirmedOrderCard({ order }: { order: ConfirmedOrder }) {
  const details = useCanvasData<Order>('/buyer/orders/' + encodeURIComponent(order.order_id), { retainOnRefresh: true });
  return (
    <Card title={order.store_name} titleAside={<StatusChip label={label(order.order_status)} tone="info" />}>
      <Text style={styles.muted}>Order {order.order_number}</Text>
      {details.loading ? <Text style={styles.muted}>Loading items…</Text> : null}
      {details.error ? <Banner tone="error" title="Could not load order items">
        <Button label="Retry items" type="secondary" onPress={details.reload} />
      </Banner> : null}
      {details.data?.items?.map(item => (
        <View key={item.order_item_id}>
          <InfoRow label={item.product_name} value={showMoney(moneyCents(item.line_total))} />
          <Text style={styles.muted}>
            {item.quantity}{item.unit ? ' ' + item.unit : ''}
            {item.price_per_pack != null ? ' · ' + showMoney(moneyCents(item.price_per_pack)) + ' / pack' : ''}
          </Text>
        </View>
      ))}
      <Divider />
      <InfoRow label="Delivery fee" value={showMoney(moneyCents(order.delivery_fee))} />
      <InfoRow label="Supplier total" value={showMoney(moneyCents(order.total_amount))} strong />
    </Card>
  );
}

function label(value: string) {
  return value.replace(/[_-]/g, ' ').replace(/^./, character => character.toUpperCase());
}

function NextStep({ active = false, text }: { active?: boolean; text: string }) {
  return (
    <View style={styles.step}>
      <View style={[styles.dot, active && styles.activeDot]} />
      <Text style={[styles.muted, styles.stepText]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: 8, paddingVertical: 12 },
  successIcon: { width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: CanvasColors.statusSuccessBorder, backgroundColor: CanvasColors.statusSuccessBg, alignItems: 'center', justifyContent: 'center' },
  heading: { ...CanvasType.heading, color: CanvasColors.textPrimary, textAlign: 'center' },
  center: { textAlign: 'center' },
  muted: { ...CanvasType.helper, color: CanvasColors.textSecondary },
  step: { flexDirection: 'row', gap: 10 },
  stepText: { flex: 1 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 6, backgroundColor: CanvasColors.borderControl },
  activeDot: { backgroundColor: CanvasColors.brandOrange },
});
