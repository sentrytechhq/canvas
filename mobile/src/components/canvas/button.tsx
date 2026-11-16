import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

/** `Button / Text Only` (style guide 7.1). */
export type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'destructive';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  type?: ButtonType;
  disabled?: boolean;
  /** Full width (main action at the bottom of forms and sheets). */
  fullWidth?: boolean;
  compact?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

const FILL: Record<ButtonType, { normal: string; pressed: string }> = {
  primary: { normal: CanvasColors.buttonPrimary, pressed: CanvasColors.buttonPrimaryPressed },
  destructive: { normal: CanvasColors.buttonDestructive, pressed: CanvasColors.buttonDestructivePressed },
  secondary: { normal: CanvasColors.surfaceDefault, pressed: CanvasColors.bgPrimary },
  tertiary: { normal: 'transparent', pressed: CanvasColors.bgPrimary },
};

export function Button({
  label,
  onPress,
  type = 'primary',
  disabled = false,
  fullWidth = false,
  compact = false,
  accessibilityHint,
  style,
}: ButtonProps) {
  const filled = type === 'primary' || type === 'destructive';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={accessibilityHint}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { height: compact ? CanvasSize.buttonCompact : CanvasSize.button },
        fullWidth && styles.fullWidth,
        { backgroundColor: pressed ? FILL[type].pressed : FILL[type].normal },
        type === 'secondary' && styles.secondary,
        disabled && (type === 'secondary' ? styles.secondaryDisabled : styles.disabled),
        style,
      ]}>
      <Text
        style={[
          CanvasType.button,
          { color: filled ? CanvasColors.actionOnPrimary : CanvasColors.textPrimary },
          disabled && { color: CanvasColors.textDisabled },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: CanvasRadius.button,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  secondary: {
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
  },
  disabled: {
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  secondaryDisabled: {
    backgroundColor: CanvasColors.surfaceDefault,
  },
});
