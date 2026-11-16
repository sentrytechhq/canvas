import type { BottomTabNavigationOptions } from 'expo-router/tabs';
import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasFont } from '@/constants/theme';

import { Icon, type IconName } from './icon';

/**
 * `Nav / Bottom bar · Buyer` and `· Supplier` (style guide 7.4): icon over label,
 * active tab in black with a short orange underline. Messages is left out for Release 1
 * (navigation.md 1.4).
 */
export const canvasTabScreenOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarActiveTintColor: CanvasColors.textPrimary,
  tabBarInactiveTintColor: CanvasColors.textSecondary,
  tabBarStyle: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderTopColor: CanvasColors.borderSubtle,
  },
  tabBarBadgeStyle: {
    backgroundColor: CanvasColors.brandOrange,
    color: CanvasColors.actionOnPrimary,
  },
};

/** Options for one tab: icon, label and the active underline. */
export function canvasTab(label: string, icon: IconName, badge?: number): BottomTabNavigationOptions {
  return {
    title: label,
    tabBarBadge: badge,
    tabBarIcon: ({ color }) => <Icon name={icon} color={color} />,
    tabBarLabel: ({ focused, color }) => (
      <View style={styles.labelWrap}>
        <Text style={[styles.label, { color, fontWeight: focused ? '600' : '400' }]}>{label}</Text>
        <View style={[styles.underline, focused && styles.underlineActive]} />
      </View>
    ),
  };
}

const styles = StyleSheet.create({
  labelWrap: {
    alignItems: 'center',
    gap: 3,
  },
  label: {
    fontFamily: CanvasFont,
    fontSize: 12,
    lineHeight: 16,
  },
  underline: {
    width: 16,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  underlineActive: {
    backgroundColor: CanvasColors.brandOrange,
  },
});
