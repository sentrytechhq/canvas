import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

import { StatusChip, type StatusTone } from './status-chip';

type OrderCardProps = {
  title: string;
  subtitle: string;
  amount: string;
  method: string;
  status: { label: string; tone: StatusTone };
  payment?: { label: string; tone: StatusTone };
  onPress?: () => void;
};

/** Order card (Other UI Components, style guide 7.6): name, order line, amount, status and payment chips. */
export function OrderCard({ title, subtitle, amount, method, status, payment, onPress }: OrderCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.row}>
        <Text style={[CanvasType.sectionTitle, styles.title]}>{title}</Text>
        <StatusChip label={status.label} tone={status.tone} />
      </View>
      <Text style={[CanvasType.helper, styles.muted]}>{subtitle}</Text>
      <View style={styles.row}>
        <Text style={[CanvasType.sectionTitle, styles.amount]}>
          {amount} <Text style={[CanvasType.helper, styles.muted]}>{method}</Text>
        </Text>
        {payment ? <StatusChip label={payment.label} tone={payment.tone} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CanvasColors.surfaceDefault,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
  },
  pressed: {
    backgroundColor: CanvasColors.bgPrimary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  amount: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
    fontWeight: '400',
  },
});
