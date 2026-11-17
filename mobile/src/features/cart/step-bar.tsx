import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

const STEPS = ['Catalog', 'Cart', 'Checkout'] as const;

/**
 * Step bar on Cart and Checkout (Figma SCR-B-05): three numbered circles on a line, labels
 * underneath. Steps up to the current one are dark; the rest are grey and the line stays grey.
 */
export function StepBar({ current }: { current: (typeof STEPS)[number] }) {
  const at = STEPS.indexOf(current);
  return (
    <View style={styles.bar} accessibilityLabel={`Step ${at + 1} of ${STEPS.length}: ${current}`}>
      <View style={styles.track}>
        {STEPS.map((step, i) => (
          <View key={step} style={styles.trackPart}>
            <View style={[styles.dot, i <= at ? styles.dotOn : styles.dotOff]}>
              <Text style={[CanvasType.label, i <= at ? styles.dotTextOn : styles.dotTextOff]}>{i + 1}</Text>
            </View>
            {i < STEPS.length - 1 ? <View style={[styles.line, i < at && styles.lineOn]} /> : null}
          </View>
        ))}
      </View>
      <View style={styles.labels}>
        {STEPS.map((step, i) => (
          <Text
            key={step}
            style={[CanvasType.helper, styles.label, i === at && styles.labelOn, { textAlign: i === 0 ? 'left' : i === 1 ? 'center' : 'right' }]}>
            {step}
          </Text>
        ))}
      </View>
    </View>
  );
}

const DOT = 28;

const styles = StyleSheet.create({
  bar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 6,
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  track: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackPart: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotOn: {
    backgroundColor: CanvasColors.buttonPrimary,
  },
  dotOff: {
    backgroundColor: CanvasColors.borderSubtle,
  },
  dotTextOn: {
    color: CanvasColors.actionOnPrimary,
  },
  dotTextOff: {
    color: CanvasColors.textSecondary,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: CanvasColors.borderSubtle,
  },
  lineOn: {
    backgroundColor: CanvasColors.buttonPrimary,
  },
  labels: {
    flexDirection: 'row',
  },
  label: {
    flex: 1,
    color: CanvasColors.textSecondary,
  },
  labelOn: {
    color: CanvasColors.textPrimary,
  },
});
