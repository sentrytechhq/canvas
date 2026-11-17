import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  DemoStatePicker,
  EmptyState,
  FileUpload,
  InfoRow,
  RadioCard,
  Screen,
  SelectField,
  StatusChip,
  TextArea,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { findOrder } from '@/features/buyer-orders/sample-data';

type StateKey = 'default' | 'missing' | 'closed';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'missing', label: 'Required field missing' },
  { key: 'closed', label: 'Window closed' },
] as const;

/** Reason values are samples: the Figma dropdown values were not readable (spec gap 3). */
const REASONS = ['Wrong item', 'Missing item', 'Damaged item', 'Defective item', 'Order not received'] as const;
const OUTCOMES = ['Replace the item', 'Refund'] as const;

/**
 * SCR-C-08 Report a problem, buyer (B7.1). Frames: Default 2513:21019, Order not received 2728:272,
 * Required field missing 2513:21056, Submitted 2513:21094, Window closed 2513:21122.
 * First build: reports are recorded only. Preferred outcome is a request; replacement and refund
 * themselves are a later release (spec gap 2). The messaging lines are not built.
 */
export function ReportProblemScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const order = findOrder(orderId);
  const [demo, setDemo] = useState<StateKey>('default');
  const [item, setItem] = useState<string | null>(order.items[0]?.name ?? null);
  const [reason, setReason] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<string>(OUTCOMES[0]);
  const [errors, setErrors] = useState<{ reason?: string; description?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const back = () => (router.canGoBack() ? router.back() : router.replace('/orders'));
  const picker = <DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />;

  function chooseDemo(key: StateKey) {
    setDemo(key);
    setSubmitted(false);
    setErrors(key === 'missing' ? { reason: 'Choose a reason', description: 'Describe the problem' } : {});
    if (key === 'missing') {
      setReason(null);
      setDescription('');
    }
  }

  function submit() {
    const next: typeof errors = {};
    if (!reason) next.reason = 'Choose a reason';
    if (!description.trim()) next.description = 'Describe the problem';
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  }

  if (demo === 'closed') {
    return (
      <Screen title="Report a problem" onBack={back} header={picker}>
        <EmptyState
          icon="schedule"
          title="Reporting window closed"
          message="For complaints, contact the Canvas team: [contact to be set, U-04]."
          actionLabel="Back to order"
          onAction={back}
        />
      </Screen>
    );
  }

  if (submitted) {
    return (
      <Screen
        title="Report a problem"
        onBack={back}
        footer={
          <ActionBar>
            <Button
              label="Back to order"
              fullWidth
              onPress={() => router.dismissTo({ pathname: '/order/[orderId]', params: { orderId: order.id, state: 'report-recorded' } })}
            />
            <Button label="See your reports" type="secondary" fullWidth onPress={() => router.push('/reports')} />
          </ActionBar>
        }>
        <EmptyState icon="check_circle" title="We recorded your report" message="Your report is recorded with status Submitted." />
        <Card title="Report RP-20318" titleAside={<StatusChip label="Submitted" tone="info" />}>
          <InfoRow label="Order" value={order.id} />
          <InfoRow label="Item" value={item ?? ''} />
          <InfoRow label="Reason" value={reason ?? ''} />
          <Text style={[CanvasType.helper, styles.muted]}>In the first build, reports are recorded only.</Text>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen
      title="Report a problem"
      onBack={back}
      header={picker}
      footer={
        <ActionBar>
          <Button label="Submit report" fullWidth onPress={submit} />
        </ActionBar>
      }>
      <View>
        <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
          Tell us what went wrong
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Report a defective, wrong or missing item.</Text>
      </View>

      <Card title="Order and item">
        {order.items.length > 1 ? (
          <SelectField label="Item" options={order.items.map((i) => i.name)} value={item} onChange={setItem} />
        ) : (
          <Text style={[CanvasType.bodySmall, styles.strong]}>{item}</Text>
        )}
        <Text style={[CanvasType.helper, styles.muted]}>
          {order.items.find((i) => i.name === item)?.detail.split(' · ')[0]} · Order {order.id} · {order.supplier} · Delivered Oct 4,
          2026
        </Text>
      </Card>

      <Banner
        tone="warning"
        title="Change of mind is not covered"
        message="Report a problem only if the item is wrong, missing or damaged (within 7 days of delivery) or has a defect (within 60 days)."
      />

      <Card title="What happened">
        <SelectField
          label="Reason"
          placeholder="Select a reason"
          options={REASONS}
          value={reason}
          onChange={(v) => {
            setReason(v);
            setErrors((e) => ({ ...e, reason: undefined }));
          }}
          error={errors.reason}
        />
        {reason === 'Order not received' ? (
          <Banner
            tone="info"
            title="Your order still completes on its own"
            message="We record your report with the order. It does not stop the order from completing."
          />
        ) : null}
        <TextArea
          label="Description"
          placeholder="What is wrong, and how many items"
          value={description}
          onChangeText={(t) => {
            setDescription(t);
            setErrors((e) => ({ ...e, description: undefined }));
          }}
          maxLength={500}
          error={errors.description}
        />
        <FileUpload
          label="Photos (optional)"
          hint="Tap to add a photo"
          helper="Up to 5 photos · PNG or JPEG"
          files={photos}
          onChange={setPhotos}
          max={5}
        />
      </Card>

      <Card title="Preferred outcome (request)">
        <Text style={[CanvasType.helper, styles.muted]}>A request only. The supplier decides in a later release.</Text>
        {OUTCOMES.map((o) => (
          <RadioCard key={o} label={o} selected={outcome === o} onPress={() => setOutcome(o)} />
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: CanvasColors.textPrimary,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
