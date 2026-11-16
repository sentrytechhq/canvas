import { StyleSheet, View, type DimensionValue } from 'react-native';

import { CanvasColors } from '@/constants/theme';

/** Grey block for `Feedback / Loading` skeletons (style guide 10). */
export function SkeletonBlock({ width = '100%', height = 16 }: { width?: DimensionValue; height?: number }) {
  return <View style={[styles.block, { width, height }]} />;
}

/** A card-shaped skeleton for list loading states (Order list, Product list). */
export function SkeletonCard() {
  return (
    <View style={styles.card} accessibilityLabel="Loading" accessibilityRole="progressbar">
      <SkeletonBlock width="55%" height={18} />
      <SkeletonBlock width="80%" />
      <SkeletonBlock width="40%" />
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: 4,
    backgroundColor: CanvasColors.borderSubtle,
  },
  card: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    padding: 20,
    gap: 10,
  },
});
