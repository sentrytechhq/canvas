import { SymbolView } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

import { CanvasColors, CanvasSize } from '@/constants/theme';

/**
 * Icons use Material Symbols names (style guide 7.8) on Android and web,
 * and the closest SF Symbol on iOS. All icons are the outline style on every platform
 * (decision 17 Nov 2026): no filled SF Symbols, so iOS matches web and Android.
 */
const ICONS = {
  calendar_month: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  arrow_back: { ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  error: { ios: 'exclamationmark.circle', android: 'error', web: 'error' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  check_circle: { ios: 'checkmark.circle', android: 'check_circle', web: 'check_circle' },
  mail: { ios: 'envelope', android: 'mail', web: 'mail' },
  home: { ios: 'house', android: 'home', web: 'home' },
  shopping_cart: { ios: 'cart', android: 'shopping_cart', web: 'shopping_cart' },
  receipt_long: { ios: 'doc.text', android: 'receipt_long', web: 'receipt_long' },
  person: { ios: 'person', android: 'person', web: 'person' },
  inventory_2: { ios: 'shippingbox', android: 'inventory_2', web: 'inventory_2' },
  storefront: { ios: 'storefront', android: 'storefront', web: 'storefront' },
  chevron_right: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  expand_more: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
  location_on: { ios: 'mappin.circle', android: 'location_on', web: 'location_on' },
  lock: { ios: 'lock', android: 'lock', web: 'lock' },
  shield: { ios: 'shield', android: 'shield', web: 'shield' },
  description: { ios: 'doc.text', android: 'description', web: 'description' },
  notifications: { ios: 'bell', android: 'notifications', web: 'notifications' },
  upload: { ios: 'square.and.arrow.up', android: 'upload', web: 'upload' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  remove: { ios: 'minus', android: 'remove', web: 'remove' },
  schedule: { ios: 'clock', android: 'schedule', web: 'schedule' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  chat: { ios: 'bubble.left', android: 'chat', web: 'chat' },
  photo: { ios: 'photo', android: 'photo_camera', web: 'photo_camera' },
  refresh: { ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' },
  report: { ios: 'flag', android: 'flag', web: 'flag' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  delete: { ios: 'trash', android: 'delete', web: 'delete' },
  tune: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  swap_vert: { ios: 'arrow.up.arrow.down', android: 'swap_vert', web: 'swap_vert' },
  filter_alt: { ios: 'line.3.horizontal.decrease', android: 'filter_alt', web: 'filter_alt' },
  deployed_code: { ios: 'cube', android: 'deployed_code', web: 'deployed_code' },
  layers: { ios: 'square.stack.3d.up', android: 'layers', web: 'layers' },
  water_drop: { ios: 'drop', android: 'water_drop', web: 'water_drop' },
  format_paint: { ios: 'paintbrush', android: 'format_paint', web: 'format_paint' },
  door_front: { ios: 'door.left.hand.closed', android: 'door_front', web: 'door_front' },
  reorder: { ios: 'line.3.horizontal', android: 'reorder', web: 'reorder' },
  bolt: { ios: 'bolt', android: 'bolt', web: 'bolt' },
  grid_view: { ios: 'square.grid.2x2', android: 'grid_view', web: 'grid_view' },
  construction: { ios: 'hammer', android: 'construction', web: 'construction' },
  health_and_safety: { ios: 'checkmark.shield', android: 'health_and_safety', web: 'health_and_safety' },
  more_horiz: { ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' },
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
