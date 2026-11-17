import { View, StyleSheet } from 'react-native';

import { BottomSheet, RadioCard } from '@/components/canvas';

import { SORT_OPTIONS, type SortKey } from './filters';

type SortSheetProps = {
  visible: boolean;
  value: SortKey;
  onPick: (key: SortKey) => void;
  onClose: () => void;
};

/** SCR-B-02 Sort sheet (B2.2, Figma 2513:14108): picking an option closes the sheet and reorders the list. */
export function SortSheet({ visible, value, onPick, onClose }: SortSheetProps) {
  return (
    <BottomSheet visible={visible} title="Sort by" onClose={onClose}>
      <View style={styles.list} accessibilityRole="radiogroup">
        {SORT_OPTIONS.map((o) => (
          <RadioCard key={o.key} label={o.label} selected={o.key === value} onPress={() => onPick(o.key)} />
        ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 8,
  },
});
