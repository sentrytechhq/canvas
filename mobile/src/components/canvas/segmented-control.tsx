import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

type SegmentedControlProps<K extends string> = {
  options: readonly { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
};

/** Buyer / Seller switch on SCR-C-01 (drawn on the screen, not a sticker component: B1.2 gap 3). */
export function SegmentedControl<K extends string>({ options, value, onChange }: SegmentedControlProps<K>) {
  return (
    <View style={styles.track} accessibilityRole="tablist">
      {options.map((option) => {
        const selected = option.key === value;
        return (
          <Pressable
            key={option.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.key)}
            style={[styles.segment, selected && styles.selected]}>
            <Text style={[CanvasType.label, selected ? styles.textSelected : styles.text]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 4,
    gap: 4,
    borderRadius: CanvasRadius.button + 2,
    backgroundColor: CanvasColors.bgPrimary,
  },
  segment: {
    flex: 1,
    height: 36,
    borderRadius: CanvasRadius.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: CanvasColors.buttonPrimary,
  },
  text: {
    color: CanvasColors.textSecondary,
  },
  textSelected: {
    color: CanvasColors.actionOnPrimary,
  },
});
