import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { CanvasColors, CanvasFont, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { FieldError } from './field-error';
import { Icon } from './icon';

type QuantityStepperProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Highest allowed value, e.g. available stock. + stops here. */
  max?: number;
  min?: number;
  error?: string;
  /** Whole stepper off, e.g. an out-of-stock product (B3.1). */
  disabled?: boolean;
  /** Hide the visible label (still read aloud), as drawn on the Cart lines. */
  hideLabel?: boolean;
};

/** `Form / Quantity stepper` (style guide 7.2): minus dimmed at the minimum, + stops at the maximum. */
export function QuantityStepper({ label, value, onChange, max, min = 1, error, disabled = false, hideLabel = false }: QuantityStepperProps) {
  const atMin = disabled || value <= min;
  const atMax = disabled || (max !== undefined && value >= max);
  const hasError = Boolean(error);

  return (
    <View>
      {hideLabel ? null : <Text style={[CanvasType.label, styles.label]}>{label}</Text>}
      <View style={styles.row}>
        <StepButton icon="remove" label={`Decrease ${label}`} disabled={atMin} onPress={() => onChange(value - 1)} />
        <TextInput
          accessibilityLabel={label}
          aria-invalid={hasError}
          value={String(value)}
          editable={!disabled}
          keyboardType="number-pad"
          selectionColor={CanvasColors.actionPrimary}
          onChangeText={(text) => {
            const next = Number(text.replace(/\D/g, '') || '0');
            onChange(next);
          }}
          style={[styles.input, hasError && styles.inputError, disabled && styles.inputDisabled]}
        />
        <StepButton icon="add" label={`Increase ${label}`} disabled={atMax} onPress={() => onChange(value + 1)} />
      </View>
      <FieldError message={error} />
    </View>
  );
}

function StepButton({
  icon,
  label,
  disabled,
  onPress,
}: {
  icon: 'add' | 'remove';
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.step, pressed && styles.stepPressed, disabled && styles.stepDisabled]}>
      <Icon name={icon} color={disabled ? CanvasColors.textDisabled : CanvasColors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  inputDisabled: {
    color: CanvasColors.textDisabled,
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  label: {
    color: CanvasColors.textPrimary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  step: {
    width: CanvasSize.field,
    height: CanvasSize.field,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPressed: {
    backgroundColor: CanvasColors.bgPrimary,
  },
  stepDisabled: {
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  input: {
    width: 72,
    height: CanvasSize.field,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    textAlign: 'center',
    fontFamily: CanvasFont,
    fontSize: 16,
    color: CanvasColors.textPrimary,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  inputError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
  },
});
