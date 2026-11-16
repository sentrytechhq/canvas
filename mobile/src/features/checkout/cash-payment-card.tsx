import { Card, InfoRow } from '@/components/canvas';
import { Text, StyleSheet } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

type CashPaymentCardProps = {
  pickup?: boolean;
  total: number;
};

/**
 * PLACEHOLDER (B4.5 Cash payment has no Figma frames of its own). Built only from the text the
 * spec quotes from SCR-B-07: "Payment method · Cash only · Cash on delivery" with "Prepare the exact
 * cash amount", and for pickup "Cash on pickup · Pay at the store before you collect.".
 * B4.4 places it on Review and pay; there is no payment selection control (spec gap 1).
 */
export function CashPaymentCard({ pickup = false, total }: CashPaymentCardProps) {
  return (
    <Card title="Payment method">
      <InfoRow label="Cash only" value={pickup ? 'Cash on pickup' : 'Cash on delivery'} />
      {pickup ? <Text style={[CanvasType.bodySmall, styles.muted]}>Pay at the store before you collect.</Text> : null}
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        {pickup ? `Prepare the exact cash: ${formatPeso(total)}.` : 'Prepare the exact cash amount for each supplier when the order arrives.'}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
});
