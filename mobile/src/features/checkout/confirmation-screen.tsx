import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  DemoStatePicker,
  Divider,
  Icon,
  InfoRow,
  Screen,
  StatusChip,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

/** Fake placed orders, one per supplier (Figma 2513:17817 sample). */
const PLACED = [
  {
    supplier: 'ABC Hardware Store',
    orderNo: 'CN-10241',
    items: [
      { name: 'Cement', detail: '10 packs · ₱340.00 / pack', total: 3400 },
      { name: 'Steel Bar Grade 40', detail: '20 packs · ₱270.00 / pack', total: 5400 },
    ],
    deliveryFee: 250,
  },
  {
    supplier: 'BuildMart Supply',
    orderNo: 'CN-10242',
    items: [{ name: 'Plywood 1/2 inch', detail: '5 packs · ₱650.00 / pack', total: 3250 }],
    deliveryFee: 200,
  },
];

const STATES = [
  { key: 'placed', label: 'Default' },
  { key: 'none', label: 'None created' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

/**
 * SCR-B-09 Order confirmation (B4.6): Default (Figma 2513:17817) and None created (2513:17987).
 * Checkout screens are removed from history, so there is no back arrow (navigation.md 1.6).
 */
export function ConfirmationScreen() {
  const [state, setState] = useState<StateKey>('placed');
  const supplierTotal = (o: (typeof PLACED)[number]) => o.items.reduce((sum, i) => sum + i.total, 0) + o.deliveryFee;
  const grandTotal = PLACED.reduce((sum, o) => sum + supplierTotal(o), 0);

  if (state === 'none') {
    return (
      <Screen
        title="Order confirmation"
        header={<DemoStatePicker states={STATES} value={state} onChange={setState} />}
        footer={
          <ActionBar>
            <Button label="Back to cart" fullWidth onPress={() => router.replace('/carts')} />
          </ActionBar>
        }>
        <Banner
          tone="error"
          title="Something went wrong"
          message="None of your orders were created. Your cart is unchanged and nothing was charged."
        />
        <View style={styles.hero}>
          <View style={[styles.illustration, styles.illustrationError]}>
            <Icon name="error" size={64} color={CanvasColors.statusErrorBorder} />
          </View>
          <Text style={[CanvasType.heading, styles.center]} accessibilityRole="header">
            Your orders were not placed
          </Text>
          <Text style={[CanvasType.bodySmall, styles.muted, styles.center]}>
            Go back to your cart and try again.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen
      title="Order confirmation"
      header={<DemoStatePicker states={STATES} value={state} onChange={setState} />}
      footer={
        <ActionBar>
          <Button label="View my orders" fullWidth onPress={() => router.replace('/orders')} />
          <Button label="Continue shopping" type="secondary" fullWidth onPress={() => router.replace('/home')} />
        </ActionBar>
      }>
      <View style={styles.hero}>
        <View style={styles.illustration} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Icon name="check_circle" size={72} color={CanvasColors.statusSuccessBorder} />
        </View>
        <Text style={[CanvasType.heading, styles.center]} accessibilityRole="header">
          Thank you, your order was placed
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted, styles.center]}>
          Pay in cash when it arrives. The seller will confirm it soon.
        </Text>
      </View>

      {PLACED.map((order) => (
        <Card key={order.orderNo} title={order.supplier} titleAside={<StatusChip label="Awaiting Acceptance" tone="info" />}>
          <Text style={[CanvasType.helper, styles.muted]}>Order {order.orderNo}</Text>
          {order.items.map((item) => (
            <View key={item.name}>
              <InfoRow label={item.name} value={formatPeso(item.total)} />
              <Text style={[CanvasType.helper, styles.muted]}>{item.detail}</Text>
            </View>
          ))}
          <Divider />
          <InfoRow label="Delivery fee" value={formatPeso(order.deliveryFee)} />
          <InfoRow label="Supplier total" value={formatPeso(supplierTotal(order))} strong />
        </Card>
      ))}

      <Card title="Payment">
        <InfoRow label="Method" value="Cash on delivery" />
        <InfoRow label="Status" value="Unpaid" />
        <Divider />
        <InfoRow label="Total" value={formatPeso(grandTotal)} strong />
      </Card>

      <Card title="What happens next">
        <NextStep active text="Each supplier accepts or declines your order." />
        <NextStep text="We notify you as soon as they respond." />
        <NextStep text="Track every order in My orders." />
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          Orders cannot be edited after Place Order; you can cancel under the cancellation rules and place a new order.
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>This is an order summary, not an official receipt.</Text>
      </Card>
    </Screen>
  );
}

function NextStep({ text, active = false }: { text: string; active?: boolean }) {
  return (
    <View style={styles.step}>
      <View style={[styles.stepDot, active && styles.stepDotActive]} />
      <Text style={[CanvasType.bodySmall, styles.muted, styles.stepText]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  illustration: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: CanvasColors.statusSuccessBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  illustrationError: {
    backgroundColor: CanvasColors.statusErrorBg,
  },
  center: {
    textAlign: 'center',
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    backgroundColor: CanvasColors.borderControl,
  },
  stepDotActive: {
    backgroundColor: CanvasColors.brandOrange,
  },
  stepText: {
    flex: 1,
  },
});
