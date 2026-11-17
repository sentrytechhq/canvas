import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  DemoStatePicker,
  EmptyState,
  InfoRow,
  Screen,
  SelectField,
  StatusChip,
  TextArea,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { declinedOrders } from './declined-orders';

const REASONS = ['Out of stock', 'Cannot deliver', 'Cannot meet the ready-by date', 'Other'] as const;

type StateKey = 'default' | 'missing' | 'other' | 'not-pending';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'missing', label: 'Reason missing' },
  { key: 'other', label: 'Other needs a note' },
  { key: 'not-pending', label: 'No longer Pending' },
] as const;

/** Figma sample for this screen (2513:25013). */
const SAMPLE = {
  buyer: 'Maria Santos',
  date: 'Oct 12, 2026',
  items: 'Portland Cement 40 kg × 10, Steel Bar Grade 40 × 2',
  total: 8150,
};

/**
 * SCR-S-09 Decline order (S5.2). Frames: Default 2513:25013, Reason list open 2513:25071, Reason
 * missing 2513:25109, Other needs a note 2513:25138, No longer Pending 2513:25168, Confirm dialog
 * 2513:25204. Figma shows a Paid chip on this unpaid cash order; Unpaid is shown here.
 */
export function DeclineOrderScreen() {
  const params = useLocalSearchParams<{ orderId: string; reason?: string }>();
  const orderId = params.orderId ?? 'CNV-1041';
  const [demo, setDemo] = useState<StateKey>('default');
  const [reason, setReason] = useState<string | null>(params.reason ?? null);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{ reason?: string; note?: string }>({});
  const [confirming, setConfirming] = useState(false);

  function chooseDemo(key: StateKey) {
    setDemo(key);
    setNote('');
    if (key === 'missing') {
      setReason(null);
      setErrors({ reason: 'Choose a reason for declining.' });
    } else if (key === 'other') {
      setReason('Other');
      setErrors({ note: 'Add a note so the buyer knows why.' });
    } else {
      setReason(params.reason ?? null);
      setErrors({});
    }
  }

  function decline() {
    const found: typeof errors = {};
    if (!reason) found.reason = 'Choose a reason for declining.';
    if (reason === 'Other' && !note.trim()) found.note = 'Add a note so the buyer knows why.';
    setErrors(found);
    if (Object.keys(found).length === 0) setConfirming(true);
  }

  if (demo === 'not-pending') {
    return (
      <Screen title="Decline order" onBack={() => router.back()} header={<DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />}>
        <EmptyState
          icon="info"
          title="Order is no longer Awaiting Acceptance"
          message="It was already accepted, so it can’t be declined now. Current status: Accepted."
          actionLabel="View order"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  return (
    <Screen
      title="Decline order"
      onBack={() => router.back()}
      header={<DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />}
      footer={
        <ActionBar>
          <Button label="Decline order" type="destructive" fullWidth onPress={decline} />
        </ActionBar>
      }
      overlay={
        <ConfirmDialog
          visible={confirming}
          title="Decline this order?"
          message="The buyer will see your reason. This cannot be undone."
          confirmLabel="Decline order"
          cancelLabel="Go back"
          destructive
          onCancel={() => setConfirming(false)}
          onConfirm={() => {
            setConfirming(false);
            declinedOrders.set((prev) => ({ ...prev, [orderId]: reason === 'Other' ? note.trim() : reason ?? '' }));
            router.dismissTo({ pathname: '/dashboard', params: { status: 'declined' } });
          }}
        />
      }>
      <Card title={`Order #${orderId}`} titleAside={<StatusChip label="Awaiting Acceptance" tone="info" />}>
        <Text style={[CanvasType.helper, styles.muted]}>
          {SAMPLE.buyer} · {SAMPLE.date}
        </Text>
        <Text style={[CanvasType.bodySmall, styles.text]}>{SAMPLE.items}</Text>
        <InfoRow label="Total" aside={<StatusChip label="Unpaid" tone="neutral" />} />
        <Text style={[CanvasType.sectionTitle, styles.text]}>{formatPeso(SAMPLE.total)}</Text>
      </Card>

      <Card title="Reason">
        <SelectField
          label="Reason for declining"
          placeholder="Select a reason"
          options={REASONS}
          value={reason}
          onChange={(v) => {
            setReason(v);
            setErrors({});
          }}
          error={errors.reason}
        />
        {reason === 'Other' ? (
          <TextArea
            label="Note for the buyer"
            placeholder="Why you cannot take this order"
            value={note}
            onChangeText={(t) => {
              setNote(t);
              setErrors((e) => ({ ...e, note: undefined }));
            }}
            maxLength={200}
            error={errors.note}
          />
        ) : null}
      </Card>

      <Banner tone="info" title="No payment taken" message="This cash on delivery order was not paid. The buyer will see your reason." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
