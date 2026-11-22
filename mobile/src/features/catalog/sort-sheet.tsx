import { Pressable, Text, View, StyleSheet } from 'react-native';

import { BottomSheet } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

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
          <Pressable key={o.key} accessibilityRole="radio" accessibilityState={{selected: o.key === value}} onPress={() => onPick(o.key)} style={styles.option}>
            <Text style={CanvasType.body}>{o.label}</Text><View style={[styles.radio, o.key === value && {borderColor: CanvasColors.brandOrange}]}>{o.key === value ? <View style={styles.dot} /> : null}</View>
          </Pressable>
        ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  option: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12},
  radio: {width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: CanvasColors.borderControl, alignItems: 'center', justifyContent: 'center'},
  dot: {width: 10, height: 10, borderRadius: 5, backgroundColor: CanvasColors.brandOrange},
  list: {
    gap: 8,
  },
});
