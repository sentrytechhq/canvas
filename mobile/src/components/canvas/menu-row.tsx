import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

import { Icon, type IconName } from './icon';

type MenuRowProps = {
  label: string;
  icon?: IconName;
  onPress?: () => void;
  /** Hide the divider under the last row of a group. */
  last?: boolean;
  accessibilityHint?: string;
};

/** Grouped list row (style guide 7.7): icon, label, chevron, divider after every item. */
export function MenuRow({ label, icon, onPress, last = false, accessibilityHint }: MenuRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [styles.row, !last && styles.divider, pressed && styles.pressed]}>
      {icon ? <Icon name={icon} size={20} color={CanvasColors.textSecondary} /> : null}
      <Text style={[CanvasType.body, styles.label]}>{label}</Text>
      <Icon name="chevron_right" size={16} color={CanvasColors.textSecondary} />
    </Pressable>
  );
}

/** Wraps a group of MenuRows under a section title. */
export function MenuGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={[CanvasType.sectionTitle, styles.groupTitle]} accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  groupTitle: {
    color: CanvasColors.textPrimary,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
});
