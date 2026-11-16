import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  DemoStatePicker,
  Divider,
  InfoRow,
  Screen,
  StatusChip,
  TextField,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { DELIVERY_STEPS, ORDER_STATES, PICKUP_STEPS, stateView, type OrderView } from './order-states';
import { findOrder } from './sample-data';

/**
 * SCR-B-11 Order details. B5.1 builds the status tracker and the normal path (Figma 2725:10311
 * Out for delivery); B5.2 adds Cancel order (dialog with an optional reason) and Ask to cancel;
 * B5.4 states come from the 30%. States live in order-states.ts; the picker
 * switches them by hand (frontend only). Replacement offer (2513:20635) is a later release.
 */
export function BuyerOrderDetailsScreen() {
  const params = useLocalSearchParams<{ orderId?: string; state?: string }>();
  const order = findOrder(params.orderId);
  const [stateKey, setStateKey] = useState<string>(stateView(params.state ?? order.state).key);
  const view = stateView(stateKey);
  const pickup = view.pickup ?? order.fulfillment === 'pickup';
  const itemsTotal = order.items.reduce((sum, i) => sum + i.total, 0);
  const fee = pickup ? 0 : order.deliveryFee;
  const total = itemsTotal + fee;

  const [dialog, setDialog] = useState<'cancel' | 'ask' | null>(null);
  const [reason, setReason] = useState('');

  const footer = renderActions(view, {
    cancel: () => setDialog('cancel'),
    askCancel: () => setDialog('ask'),
  });

  return (
    <Screen
      title="Order details"
      onBack={() => (router.canGoBack() ? router.back() : router.replace('/orders'))}
      header={
        <DemoStatePicker
          states={ORDER_STATES.map((s) => ({ key: s.key, label: s.label }))}
          value={stateKey}
          onChange={setStateKey}
        />
      }
      footer={footer}
      overlay={
        <ConfirmDialog
          visible={dialog !== null}
          title={dialog === 'ask' ? 'Ask the supplier to cancel?' : 'Cancel this order?'}
          message={
            dialog === 'ask'
              ? `${order.supplier} decides. The ready-by deadline pauses while they answer. You can ask only once.`
              : `This cancels order ${order.id} only. Your orders from other suppliers are not affected.`
          }
          confirmLabel={dialog === 'ask' ? 'Send request' : 'Cancel order'}
          cancelLabel="Keep order"
          destructive={dialog === 'cancel'}
          onCancel={() => setDialog(null)}
          onConfirm={() => {
            setStateKey(dialog === 'ask' ? 'request-sent' : 'cancelled-buyer');
            setDialog(null);
            setReason('');
          }}>
          <TextField label="Reason (optional)" placeholder="Tell the supplier why" value={reason} onChangeText={setReason} maxLength={200} />
        </ConfirmDialog>
      }>
      {view.banner ? (
        <Banner
          tone={view.banner.tone}
          title={view.banner.title}
          // Sample texts name ABC Hardware Store, as in Figma; show the order's own supplier.
          message={view.banner.message.replaceAll('ABC Hardware Store', order.supplier)}
        />
      ) : null}

      <Card title={order.supplier}>
        <Text style={[CanvasType.helper, styles.muted]}>
          Order {order.id} · Placed {order.placed}
        </Text>
        <View style={styles.chips}>
          <StatusChip label={view.chip.label} tone={view.chip.tone} />
          <StatusChip label={view.paid ? 'Paid' : 'Unpaid'} tone={view.paid ? 'success' : 'neutral'} />
        </View>
      </Card>

      <Card title="Order status">
        <Tracker view={view} pickup={pickup} />
      </Card>

      <Card title="Items">
        {order.items.map((item) => (
          <View key={item.name}>
            <InfoRow label={item.name} value={formatPeso(item.total)} />
            <Text style={[CanvasType.helper, styles.muted]}>{item.detail}</Text>
          </View>
        ))}
        <Divider />
        <InfoRow label={pickup ? 'Pickup' : 'Delivery fee'} value={pickup ? 'No fee' : formatPeso(fee)} />
        <InfoRow label="Total" value={formatPeso(total)} strong />
      </Card>

      <Card title="Supplier">
        <Text style={[CanvasType.bodySmall, styles.strong]}>{order.supplier}</Text>
        <Text style={[CanvasType.helper, styles.muted]}>{order.supplierCity}</Text>
      </Card>

      <Card title={pickup ? 'Pickup' : 'Delivery information'}>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Juan Dela Cruz · 0917 123 4567</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          {pickup ? `Pick up at ${order.supplier}, ${order.supplierCity}` : 'Blk 4 Lot 12, Sampaguita St., San Jose, Antipolo City, Rizal'}
        </Text>
        {view.readyBy ? <Text style={[CanvasType.bodySmall, styles.strong]}>{view.readyBy}</Text> : null}
      </Card>

      <Card title="Payment">
        <InfoRow label="Method" value={pickup ? 'Cash on pickup' : 'Cash on delivery'} />
        <InfoRow
          label="Status"
          aside={<StatusChip label={view.paid ? 'Paid' : 'Unpaid'} tone={view.paid ? 'success' : 'neutral'} />}
        />
      </Card>
    </Screen>
  );
}

function renderActions(view: OrderView, on: { cancel: () => void; askCancel: () => void }) {
  if (view.actions.includes('cancel')) {
    return (
      <ActionBar>
        <Button label="Cancel order" type="destructive" fullWidth onPress={on.cancel} />
      </ActionBar>
    );
  }
  if (view.actions.includes('ask-cancel')) {
    return (
      <ActionBar>
        <Button label="Ask to cancel" type="secondary" fullWidth onPress={on.askCancel} />
      </ActionBar>
    );
  }
  if (view.actions.includes('browse')) {
    return (
      <ActionBar>
        <Button label="Browse products" fullWidth onPress={() => router.navigate('/home')} />
      </ActionBar>
    );
  }
  return undefined;
}

/** Status tracker: done steps filled orange, the current step ringed, later steps grey. */
function Tracker({ view, pickup }: { view: OrderView; pickup: boolean }) {
  const all: readonly string[] = pickup ? PICKUP_STEPS : DELIVERY_STEPS;
  const at = Math.max(all.indexOf(view.reached), 0);
  const steps = view.stop ? [...all.slice(0, at + 1), view.stop] : [...all];
  const current = view.stop ? steps.length - 1 : at;

  return (
    <View accessibilityLabel={`Status: ${steps[current]}`}>
      {steps.map((step, index) => {
        const done = index < current || (index === current && step === 'Completed');
        const isCurrent = index === current;
        return (
          <View key={step} style={styles.step}>
            <View style={styles.stepMarker}>
              <View style={[styles.stepDot, (done || isCurrent) && styles.stepDotOn, isCurrent && !done && styles.stepDotCurrent]} />
              {index < steps.length - 1 ? <View style={[styles.stepLine, index < current && styles.stepLineOn]} /> : null}
            </View>
            <Text style={[CanvasType.bodySmall, isCurrent ? styles.strong : index < current ? styles.text : styles.muted]}>
              {step}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
  text: {
    color: CanvasColors.textPrimary,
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
    minHeight: 34,
  },
  stepMarker: {
    alignItems: 'center',
    width: 14,
  },
  stepDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginTop: 3,
    borderWidth: 2,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  stepDotOn: {
    borderColor: CanvasColors.brandOrange,
    backgroundColor: CanvasColors.brandOrange,
  },
  stepDotCurrent: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderWidth: 4,
  },
  stepLine: {
    flex: 1,
    width: 2,
    backgroundColor: CanvasColors.borderSubtle,
  },
  stepLineOn: {
    backgroundColor: CanvasColors.brandOrange,
  },
});
