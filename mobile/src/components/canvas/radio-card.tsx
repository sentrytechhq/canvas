import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

type RadioCardProps = {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
};

/** `Form / Radio card` (style guide 7.2): choose one of a few options; selected card is tinted orange. */
export function RadioCard({ label, description, selected, onPress, disabled = false }: RadioCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected, disabled && styles.cardDisabled]}>
      <View style={[styles.outer, selected && styles.outerSelected]}>{selected ? <View style={styles.inner} /> : null}</View>
      <View style={styles.body}>
        <Text style={[CanvasType.sectionTitle, styles.label, disabled && styles.disabledText]}>{label}</Text>
        {description ? <Text style={[CanvasType.bodySmall, styles.description]}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: CanvasColors.actionPrimary,
    backgroundColor: '#FFF3EA',
    padding: 15,
  },
  cardDisabled: {
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  outer: {
    width: 20,
    height: 20,
    marginTop: 2,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: CanvasColors.borderControl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerSelected: {
    borderColor: CanvasColors.actionPrimary,
  },
  inner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: CanvasColors.actionPrimary,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  label: {
    color: CanvasColors.textPrimary,
  },
  description: {
    color: CanvasColors.textSecondary,
  },
  disabledText: {
    color: CanvasColors.textDisabled,
  },
});
