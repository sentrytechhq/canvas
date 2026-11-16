import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { FieldError } from './field-error';
import { Icon } from './icon';

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Plain text, or nested <Text> with inline links. */
  label: ReactNode;
  /** Spoken name when the label holds links. */
  accessibilityLabel?: string;
  error?: string;
  disabled?: boolean;
};

/** `Form / Checkbox` (style guide 7.2): 20 box, radius 4, row 48 high. */
export function Checkbox({ checked, onChange, label, accessibilityLabel, error, disabled = false }: CheckboxProps) {
  const hasError = Boolean(error);

  return (
    <View>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked, disabled }}
        accessibilityLabel={accessibilityLabel}
        disabled={disabled}
        onPress={() => onChange(!checked)}
        style={styles.row}>
        <View
          style={[
            styles.box,
            checked && styles.boxChecked,
            hasError && !checked && styles.boxError,
            disabled && styles.boxDisabled,
          ]}>
          {checked ? <Icon name="check" size={16} color={CanvasColors.actionOnPrimary} /> : null}
        </View>
        <Text style={[CanvasType.body, styles.label, disabled && styles.disabledText]}>{label}</Text>
      </Pressable>
      <FieldError message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    minHeight: CanvasSize.checkboxRow,
    paddingVertical: 2,
  },
  box: {
    width: CanvasSize.checkbox,
    height: CanvasSize.checkbox,
    marginTop: 2,
    borderRadius: CanvasRadius.checkbox,
    borderWidth: 1.5,
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: CanvasColors.actionPrimary,
    borderColor: CanvasColors.actionPrimary,
  },
  boxError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
  },
  boxDisabled: {
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  label: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  disabledText: {
    color: CanvasColors.textDisabled,
  },
});
