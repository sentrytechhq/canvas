import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

const STEPS = ['Catalog', 'Cart', 'Checkout'] as const;

/** Checkout step bar (SCR-B-05, Figma draws 3 steps). Steps before `current` show a check. */
export function StepBar({ current }: { current: (typeof STEPS)[number] }) {
  const at = STEPS.indexOf(current);
  return (
    <View style={styles.bar} accessibilityLabel={`Step ${at + 1} of ${STEPS.length}: ${current}`}>
      {STEPS.map((step, i) => {
        const done = i < at;
        const active = i === at;
        return (
          <View key={step} style={styles.step}>
            <View style={[styles.dot, (done || active) && styles.dotOn]}>
              {done ? (
                <Icon name="check" size={14} color={CanvasColors.actionOnPrimary} />
              ) : (
                <Text style={[CanvasType.helper, active ? styles.dotTextOn : styles.dotText]}>{i + 1}</Text>
              )}
            </View>
            <Text style={[CanvasType.helper, active ? styles.labelOn : styles.label]}>{step}</Text>
            {i < STEPS.length - 1 ? <View style={[styles.line, done && styles.lineOn]} /> : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  step: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotOn: {
    backgroundColor: CanvasColors.actionPrimary,
    borderColor: CanvasColors.actionPrimary,
  },
  dotText: {
    color: CanvasColors.textSecondary,
  },
  dotTextOn: {
    color: CanvasColors.actionOnPrimary,
  },
  label: {
    color: CanvasColors.textSecondary,
  },
  labelOn: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: CanvasColors.borderSubtle,
  },
  lineOn: {
    backgroundColor: CanvasColors.actionPrimary,
  },
});
