import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Card,
  DemoStatePicker,
  Divider,
  InfoRow,
  Screen,
  StatusChip,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { DELIVERY_STEPS, ORDER_TOTAL, PICKUP_STEPS, SAMPLE_ORDER as order } from './sample-data';
import { findOrderState, ORDER_STATES } from './states';
import type { OrderContext } from './types';

/**
 * SCR-S-08 Order details (supplier). The layout (tracker, Items, Delivery or Pickup, Payment,
 * action bar) follows Figma 2513:23661. Each state comes from states/: S5.3 to S6.4 add theirs.
 * S5.1 adds the Pending order with Accept and Decline; S5.2 what they do.
 */
export function SupplierOrderDetailsScreen() {
  const params = useLocalSearchParams<{ orderId?: string; state?: string }>();
  const [stateKey, setStateKey] = useState(params.state ?? ORDER_STATES[0]?.key ?? '');
  const toast = useToast();
  const def = findOrderState(stateKey);

  const ctx: OrderContext = {
    orderId: params.orderId ?? order.id,
    go: (key) => {
      if (ORDER_STATES.some((s) => s.key === key)) setStateKey(key);
      else toast.show('That step is built by another component.');
    },
    toast: toast.show,
  };

  if (!def) {
    return (
      <Screen title={`Order #${order.id}`} onBack={() => router.back()}>
        <Banner tone="neutral" title="No sample states yet" message="Order details states come with S5.1 to S6.4." />
      </Screen>
    );
  }

  const steps = def.pickup ? PICKUP_STEPS : DELIVERY_STEPS;
  const payment = def.payment ?? { label: 'Unpaid', tone: 'neutral' as const };
  const actions = def.actions?.(ctx);

  return (
    <Screen
      title={`Order #${ctx.orderId}`}
      onBack={() => router.back()}
      header={
        <DemoStatePicker
          states={ORDER_STATES.map((s) => ({ key: s.key, label: `${s.component} · ${s.label}` }))}
          value={def.key}
          onChange={setStateKey}
        />
      }
      footer={actions ? <ActionBar>{actions}</ActionBar> : undefined}
      overlay={<Toast message={toast.message} tone="info" bottom={actions ? 150 : 24} />}>
      {/* PLACEHOLDER S7.2: no frame exists. Accelerated timers must be labelled (NFRS-035, AC-S-118). */}
      <Banner
        tone="warning"
        title="Test build: timers can run faster"
        message="Deadlines such as the 24 hour answer time can be shortened for testing. Times shown here are samples."
      />
      <View style={styles.dateRow}>
        <Text style={[CanvasType.bodySmall, styles.muted]}>{order.date}</Text>
        <StatusChip label={def.chip.label} tone={def.chip.tone} />
      </View>

      {def.banner ? <Banner tone={def.banner.tone} title={def.banner.title} message={def.banner.message} /> : null}

      <View style={styles.tracker} accessibilityLabel={`Status: ${def.chip.label}`}>
        {steps.map((step, index) => (
          <View key={step} style={styles.trackStep}>
            <View style={[styles.trackBar, index < def.reached && styles.trackBarDone]} />
            <Text
              style={[CanvasType.helper, styles.trackText, index >= def.reached && styles.muted]}
              numberOfLines={3}>
              {step}
            </Text>
          </View>
        ))}
      </View>

      <Card title="Items">
        {order.items.map((item) => (
          <View key={item.name}>
            <InfoRow label={item.name} value={formatPeso(item.total)} />
            <Text style={[CanvasType.helper, styles.muted]}>{item.qty}</Text>
          </View>
        ))}
        <Divider />
        <InfoRow label="Total" value={formatPeso(ORDER_TOTAL)} strong />
      </Card>

      <Card title={def.pickup ? 'Pickup' : 'Delivery'}>
        <Text style={[CanvasType.bodySmall, styles.strong]}>{order.buyer}</Text>
        {def.hideContact ? (
          <Text style={[CanvasType.bodySmall, styles.muted]}>
            Phone and address are hidden now that the order is closed.
          </Text>
        ) : (
          <>
            <Text style={[CanvasType.bodySmall, styles.muted]}>{order.phone}</Text>
            <Text style={[CanvasType.bodySmall, styles.muted]}>
              {def.pickup ? `Pick up at ${order.store}` : order.address}
            </Text>
          </>
        )}
        {def.pickup ? (
          <InfoRow label="Collect within" value="7 days from Ready for pickup" />
        ) : (
          <InfoRow label="Ready-by deadline" value={order.readyBy} />
        )}
      </Card>

      <Card title="Payment">
        <InfoRow
          label={def.pickup ? 'Cash on pickup' : 'Cash on delivery'}
          aside={<StatusChip label={payment.label} tone={payment.tone} />}
        />
        <InfoRow label="Collect the exact amount" value={formatPeso(ORDER_TOTAL)} />
      </Card>

      {def.body?.(ctx)}
    </Screen>
  );
}

const styles = StyleSheet.create({
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  tracker: {
    flexDirection: 'row',
    gap: 4,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  trackStep: {
    flex: 1,
    gap: 6,
  },
  trackBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: CanvasColors.borderSubtle,
  },
  trackBarDone: {
    backgroundColor: CanvasColors.brandOrange,
  },
  trackText: {
    color: CanvasColors.textPrimary,
    fontSize: 10,
    lineHeight: 13,
    textAlign: 'center',
  },
});
