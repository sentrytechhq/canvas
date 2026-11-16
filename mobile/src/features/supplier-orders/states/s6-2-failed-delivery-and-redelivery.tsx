import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BottomSheet, Button, Card, Checkbox, RadioCard, TextArea } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { SAMPLE_ORDER } from '../sample-data';
import type { OrderContext, OrderStateDef } from '../types';

const BUYER_SIDE = [
  { key: 'not-home', label: 'Buyer not home or unreachable' },
  { key: 'payment-short', label: 'Payment short' },
];
const SUPPLIER_SIDE = [
  { key: 'vehicle', label: 'Vehicle problem' },
  { key: 'weather', label: 'Weather or road' },
  { key: 'damaged', label: 'Goods damaged' },
  { key: 'other', label: 'Other' },
];

/** Record failed attempt sheet (Figma 2732:6, AC-S-130, AC-S-134). */
function FailedAttemptSheet({ go }: OrderContext) {
  const [reason, setReason] = useState('not-home');
  const describe = (key: string) =>
    key === reason
      ? key === 'not-home' || key === 'payment-short'
        ? 'Buyer side. The order stays Out for delivery; one more attempt within 72 hours.'
        : 'Supplier side. Counts as a failure on your store record; one more attempt within 72 hours.'
      : undefined;

  return (
    <BottomSheet
      visible
      title="Record failed attempt"
      onClose={() => go('out-for-delivery')}
      footer={
        <View style={styles.footer}>
          <Button label="Record failed attempt" fullWidth onPress={() => go('failed-attempt')} />
          <Button label="Cancel" type="secondary" fullWidth onPress={() => go('out-for-delivery')} />
        </View>
      }>
      <View style={styles.sheet} accessibilityRole="radiogroup">
        <Text style={[CanvasType.bodySmall, styles.muted]}>Order #{SAMPLE_ORDER.id} · first delivery attempt</Text>
        <Text style={[CanvasType.helper, styles.group]}>BUYER SIDE</Text>
        {BUYER_SIDE.map((r) => (
          <RadioCard key={r.key} label={r.label} description={describe(r.key)} selected={reason === r.key} onPress={() => setReason(r.key)} />
        ))}
        <Text style={[CanvasType.helper, styles.group]}>SUPPLIER SIDE</Text>
        {SUPPLIER_SIDE.map((r) => (
          <RadioCard key={r.key} label={r.label} description={describe(r.key)} selected={reason === r.key} onPress={() => setReason(r.key)} />
        ))}
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          Buyer refused the order?{' '}
          <Text accessibilityRole="link" onPress={() => go('buyer-refusal')} style={styles.link}>
            Use Buyer refused instead.
          </Text>{' '}
          A refusal cancels the order at once and is not a failed attempt.
        </Text>
      </View>
    </BottomSheet>
  );
}

/** Record buyer refusal (Figma 2513:24659, AC-S-131). */
function BuyerRefusalForm({ go }: OrderContext) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | undefined>();
  return (
    <Card title="Buyer refused the order">
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        Recording a refusal cancels the order at once. It is not a failed attempt and not a supplier failure.
      </Text>
      <TextArea
        label="REASON"
        placeholder="What the buyer said"
        value={reason}
        onChangeText={(text) => {
          setReason(text);
          setError(undefined);
        }}
        error={error}
      />
      <Button
        label="Record buyer refusal"
        type="destructive"
        fullWidth
        onPress={() => (reason.trim() ? go('refused-cancelled') : setError('Enter the reason the buyer gave.'))}
      />
      <Button label="Back" type="secondary" fullWidth onPress={() => go('out-for-delivery')} />
    </Card>
  );
}

/** Goods back in store sheet (Figma 2732:229, AC-S-119): nothing is added unless ticked. */
function GoodsBackSheet({ go, toast }: OrderContext) {
  const [ticked, setTicked] = useState<string[]>([]);
  return (
    <BottomSheet
      visible
      title="Goods back in store"
      onClose={() => go('refused-cancelled')}
      footer={
        <Button
          label="Record goods back in store"
          fullWidth
          onPress={() => {
            toast(ticked.length ? `Added back to stock: ${ticked.join(', ')}.` : 'Nothing was added back to stock.');
            go('refused-cancelled');
          }}
        />
      }>
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        Order #{SAMPLE_ORDER.id} · Tick the lines to add back to stock. Nothing is added unless you tick it.
      </Text>
      {SAMPLE_ORDER.items.map((item) => {
        const line = `${item.name} · ${item.qty}`;
        return (
          <Checkbox
            key={item.name}
            label={line}
            checked={ticked.includes(line)}
            onChange={(on) => setTicked((prev) => (on ? [...prev, line] : prev.filter((l) => l !== line)))}
          />
        );
      })}
    </BottomSheet>
  );
}

const OUT = { label: 'Out for delivery', tone: 'info' } as const;
const REFUSED_BANNER = {
  tone: 'error',
  title: 'Order cancelled: buyer refused delivery',
  message: 'Refusal recorded Oct 15, 2:10 PM. A buyer refusing delivery cancels the order at once and is not a supplier failure.',
} as const;

/** S6.2 Failed delivery and redelivery (AC-S-130, AC-S-131, AC-S-134 to AC-S-136, AC-S-138). */
export const S6_2_STATES: OrderStateDef[] = [
  {
    key: 'failed-sheet',
    component: 'S6.2',
    label: 'Record failed attempt sheet',
    chip: OUT,
    reached: 4,
    body: (ctx) => <FailedAttemptSheet {...ctx} />,
  },
  {
    // Figma 2513:24587.
    key: 'failed-attempt',
    component: 'S6.2',
    label: 'First attempt failed',
    chip: OUT,
    reached: 4,
    banner: {
      tone: 'warning',
      title: 'First delivery attempt failed',
      message:
        'Reason: Buyer not home or unreachable. Recorded Oct 14, 4:05 PM. Make one more attempt within 72 hours. The order stays Out for delivery.',
    },
    actions: ({ go }) => (
      <>
        <Button label="Record cash collected" fullWidth onPress={() => go('cash-record')} />
        <View style={styles.row}>
          <Button label="Record failed attempt" type="secondary" style={styles.flex} onPress={() => go('failed-sheet')} />
          <Button label="Buyer refused" type="secondary" style={styles.flex} onPress={() => go('buyer-refusal')} />
        </View>
      </>
    ),
  },
  {
    key: 'buyer-refusal',
    component: 'S6.2',
    label: 'Record buyer refusal',
    chip: OUT,
    reached: 4,
    body: (ctx) => <BuyerRefusalForm {...ctx} />,
  },
  {
    // Figma 2513:24738.
    key: 'refused-cancelled',
    component: 'S6.2',
    label: 'Cancelled: buyer refused',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 4,
    banner: REFUSED_BANNER,
    actions: ({ go }) => <Button label="Goods back in store" fullWidth onPress={() => go('goods-back')} />,
  },
  {
    key: 'goods-back',
    component: 'S6.2',
    label: 'Goods back in store',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 4,
    banner: REFUSED_BANNER,
    body: (ctx) => <GoodsBackSheet {...ctx} />,
  },
];

const styles = StyleSheet.create({
  sheet: {
    gap: 8,
  },
  footer: {
    gap: 8,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  group: {
    color: CanvasColors.statusInfoText,
    fontWeight: '500',
    marginTop: 4,
  },
  link: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
});
