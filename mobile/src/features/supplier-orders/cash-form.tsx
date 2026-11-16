import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, Card, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { ORDER_TOTAL } from './sample-data';

type CashFormProps = {
  buttonLabel: string;
  /** Pickup orders have no failed delivery, so the Payment short hint is left out. */
  pickup?: boolean;
  onSaved: () => void;
};

/**
 * Record cash collected (S6.3, Figma 2513:23928, AC-S-132 to AC-S-134).
 * Saved as Paid only when cash kept (received minus change) equals the amount due.
 */
export function CashForm({ buttonLabel, pickup = false, onSaved }: CashFormProps) {
  const [received, setReceived] = useState('');
  const [change, setChange] = useState('0.00');
  const kept = Number(received || 0) - Number(change || 0);
  const touched = received !== '';
  const matches = touched && Math.abs(kept - ORDER_TOTAL) < 0.005;

  return (
    <Card title="Record cash collected">
      <TextField
        label="Cash received (₱)"
        placeholder="0.00"
        value={received}
        onChangeText={(t) => setReceived(t.replace(/[^\d.]/g, ''))}
        keyboardType="decimal-pad"
        error={touched && !matches ? `Amount due is ${formatPeso(ORDER_TOTAL)}. Cash kept must equal it.` : undefined}
      />
      <TextField
        label="Change given (₱)"
        placeholder="0.00"
        value={change}
        onChangeText={(t) => setChange(t.replace(/[^\d.]/g, ''))}
        keyboardType="decimal-pad"
      />
      <Text style={[CanvasType.helper, styles.muted]}>Record any change you gave back.</Text>
      <Text style={[CanvasType.helper, styles.muted]}>
        Not saved as Paid unless the cash you keep equals the amount due.
        {pickup ? ' If the buyer cannot pay in full, there is no hand-over.' : ' If the buyer cannot pay in full, record a failed delivery: Payment short.'}
      </Text>
      <Button label={buttonLabel} fullWidth disabled={!matches} onPress={onSaved} />
    </Card>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
});
