import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

/**
 * Color meaning of the `Status / …` chips (style guide 7.5):
 * info = waiting or in progress, success = done or OK, error = stopped or needs action,
 * warning = needs attention soon, neutral = inactive or closed.
 */
export type StatusTone = 'info' | 'success' | 'warning' | 'error' | 'neutral';

const TONES: Record<StatusTone, { bg: string; dot: string; text: string }> = {
  info: { bg: CanvasColors.statusInfoBg, dot: CanvasColors.statusInfoBorder, text: CanvasColors.statusInfoText },
  success: { bg: CanvasColors.statusSuccessBg, dot: CanvasColors.statusSuccessBorder, text: CanvasColors.statusSuccessText },
  warning: { bg: CanvasColors.statusWarningBg, dot: CanvasColors.statusWarningBorder, text: CanvasColors.textPrimary },
  error: { bg: CanvasColors.statusErrorBg, dot: CanvasColors.statusErrorBorder, text: CanvasColors.statusErrorText },
  neutral: { bg: CanvasColors.buttonDisabledFill, dot: CanvasColors.textSecondary, text: CanvasColors.textPrimary },
};

type StatusChipProps = {
  label: string;
  tone?: StatusTone;
};

/** Status chip: dot + words (never color alone, style guide 9.2). */
export function StatusChip({ label, tone = 'neutral' }: StatusChipProps) {
  const colors = TONES[tone];
  return (
    <View style={[styles.chip, { backgroundColor: colors.bg }]}>
      <View style={[styles.dot, { backgroundColor: colors.dot }]} />
      <Text style={[CanvasType.helper, styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontWeight: '500',
  },
});
