import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

type CardProps = {
  title?: string;
  /** Element on the right of the title, e.g. a status chip. */
  titleAside?: ReactNode;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** White grouped card on the grey screen background (High-Fidelity screens, style guide 7.6). */
export function Card({ title, titleAside, children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {title ? (
        <View style={styles.header}>
          <Text style={[CanvasType.sectionTitle, styles.title]} accessibilityRole="header">
            {title}
          </Text>
          {titleAside}
        </View>
      ) : null}
      {children}
    </View>
  );
}

type InfoRowProps = {
  label: string;
  value?: string;
  /** Element in place of the value, e.g. a status chip. */
  aside?: ReactNode;
  strong?: boolean;
};

/** Label left, value right, as on the Payment and Delivery cards. */
export function InfoRow({ label, value, aside, strong = false }: InfoRowProps) {
  const textStyle = strong ? styles.strong : styles.rowText;
  return (
    <View style={styles.row}>
      <Text style={[strong ? CanvasType.sectionTitle : CanvasType.bodySmall, textStyle, styles.rowLabel]}>{label}</Text>
      {aside ?? (
        <Text style={[strong ? CanvasType.sectionTitle : CanvasType.bodySmall, textStyle, styles.rowValue]}>{value}</Text>
      )}
    </View>
  );
}

/** 1 px divider used between items inside a card. */
export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: CanvasRadius.card,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    padding: 20,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowText: {
    color: CanvasColors.textSecondary,
  },
  strong: {
    color: CanvasColors.textPrimary,
  },
  rowLabel: {
    flexShrink: 1,
  },
  rowValue: {
    flexShrink: 1,
    textAlign: 'right',
    color: CanvasColors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: CanvasColors.borderSubtle,
  },
});
