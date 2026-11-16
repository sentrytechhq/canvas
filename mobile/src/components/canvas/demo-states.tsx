import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

export type DemoState<K extends string> = { key: K; label: string };

type DemoStatePickerProps<K extends string> = {
  states: readonly DemoState<K>[];
  value: K;
  onChange: (key: K) => void;
};

/**
 * Frontend-only preview control. Real screens get their state from the server;
 * here the Figma states can be switched by hand. Labelled as a test aid (style guide 10, NFRS-035).
 */
export function DemoStatePicker<K extends string>({ states, value, onChange }: DemoStatePickerProps<K>) {
  return (
    <View style={styles.wrap}>
      <Text style={[CanvasType.helper, styles.label]}>Sample states (demo only)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {states.map((state) => {
          const selected = state.key === value;
          return (
            <Pressable
              key={state.key}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(state.key)}
              style={[styles.chip, selected && styles.chipSelected]}>
              <Text style={[CanvasType.helper, selected ? styles.textSelected : styles.text]}>{state.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: CanvasColors.statusInfoBorder,
    backgroundColor: CanvasColors.statusInfoBg,
  },
  label: {
    color: CanvasColors.statusInfoText,
    paddingHorizontal: 16,
  },
  row: {
    gap: 8,
    paddingHorizontal: 16,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: CanvasColors.statusInfoBorder,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  chipSelected: {
    backgroundColor: CanvasColors.statusInfoText,
    borderColor: CanvasColors.statusInfoText,
  },
  text: {
    color: CanvasColors.statusInfoText,
  },
  textSelected: {
    color: CanvasColors.actionOnPrimary,
  },
});
