import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import type { StatusTone } from './status-chip';

const TONES: Record<StatusTone, { bg: string; border: string; title: string }> = {
  info: { bg: CanvasColors.statusInfoBg, border: CanvasColors.statusInfoBorder, title: CanvasColors.statusInfoText },
  success: { bg: CanvasColors.statusSuccessBg, border: CanvasColors.statusSuccessBorder, title: CanvasColors.statusSuccessText },
  warning: { bg: CanvasColors.statusWarningBg, border: CanvasColors.statusWarningBorder, title: CanvasColors.textPrimary },
  error: { bg: CanvasColors.statusErrorBg, border: CanvasColors.statusErrorBorder, title: CanvasColors.statusErrorText },
  neutral: { bg: CanvasColors.surfaceDefault, border: CanvasColors.borderSubtle, title: CanvasColors.textPrimary },
};

type BannerProps = {
  tone?: StatusTone;
  title: string;
  message?: string;
  /** Buttons or links under the message. */
  children?: ReactNode;
};

/**
 * Alert card at the top of a screen (High-Fidelity order screens):
 * a dot, a bold title and a short message, tinted by meaning.
 */
export function Banner({ tone = 'info', title, message, children }: BannerProps) {
  const colors = TONES[tone];
  return (
    <View
      style={[styles.card, { backgroundColor: colors.bg, borderColor: colors.border }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite">
      <View style={styles.header}>
        <View style={[styles.dot, { backgroundColor: colors.border }]} />
        <Text style={[CanvasType.label, styles.title, { color: colors.title }]}>{title}</Text>
      </View>
      {message ? <Text style={[CanvasType.bodySmall, styles.message]}>{message}</Text> : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: CanvasRadius.card,
    padding: 16,
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  title: {
    flex: 1,
  },
  message: {
    color: CanvasColors.textSecondary,
    paddingLeft: 18,
  },
  actions: {
    paddingLeft: 18,
    paddingTop: 6,
    gap: 8,
  },
});
