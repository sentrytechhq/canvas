import { SymbolView } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

import { CanvasColors, CanvasSize } from '@/constants/theme';

/**
 * Icons use Material Symbols names (style guide 7.8) on Android and web,
 * and the closest SF Symbol on iOS.
 */
const ICONS = {
  arrow_back: { ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  error: { ios: 'exclamationmark.circle.fill', android: 'error', web: 'error' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  check_circle: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  mail: { ios: 'envelope.fill', android: 'mail', web: 'mail' },
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export function Icon({ name, size = CanvasSize.icon, color = CanvasColors.textPrimary, style }: IconProps) {
  return (
    <SymbolView
      name={ICONS[name]}
      size={size}
      tintColor={color}
      style={[{ width: size, height: size }, style]}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
