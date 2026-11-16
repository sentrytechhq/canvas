import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, Card, TextArea } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import type { OrderContext, OrderStateDef } from '../types';

/** Reason form for Unable to fulfill (Figma 2513:24512, AC-S-116). Reason is required. */
function UnableToFulfillForm({ go }: OrderContext) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | undefined>();
  return (
    <Card title="Unable to fulfill">
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        The order is cancelled and the buyer is told the reason. This counts as one failure on your store record.
      </Text>
      <TextArea
        label="Reason (required)"
        placeholder="e.g. The steel bars are out of stock"
        value={reason}
        onChangeText={(text) => {
          setReason(text);
          setError(undefined);
        }}
        error={error}
      />
      <Button
        label="Cancel order: unable to fulfill"
        type="destructive"
        fullWidth
        onPress={() => (reason.trim() ? go('unable-done') : setError('Enter the reason. The buyer will see it.'))}
      />
    </Card>
  );
}

/**
 * S5.5 Supplier failure records (AC-S-106, AC-S-107, AC-S-113, AC-S-134 to AC-S-136).
 * No screen shows the failure count or list (spec gap 1), so only the states that record one are built.
 */
export const S5_5_STATES: OrderStateDef[] = [
  {
    key: 'unable',
    component: 'S5.5',
    label: 'Unable to fulfill',
    chip: { label: 'Accepted', tone: 'info' },
    reached: 2,
    banner: {
      tone: 'warning',
      title: 'Unable to fulfill',
      message: 'The order is cancelled and the buyer is told the reason. This counts as one failure on your store record.',
    },
    body: (ctx) => <UnableToFulfillForm {...ctx} />,
  },
  {
    key: 'unable-done',
    component: 'S5.5',
    label: 'Cancelled: unable to fulfill',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 2,
    banner: {
      tone: 'error',
      title: 'Cancelled: unable to fulfill',
      message: 'The buyer has been told the reason. One failure is recorded on your store record.',
    },
  },
  {
    // Figma 2513:24952 (shared with S5.2), AC-S-106.
    key: 'auto-cancel',
    component: 'S5.5',
    label: 'Cancelled: no answer',
    chip: { label: 'Cancelled', tone: 'neutral' },
    reached: 1,
    banner: {
      tone: 'error',
      title: 'Cancelled: no answer within 24 hours',
      message:
        'You did not accept or decline within 24 hours, so this order was cancelled. This counts as one failure on your store record.',
    },
  },
];

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
});
