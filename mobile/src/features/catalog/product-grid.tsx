import { StyleSheet, View } from 'react-native';

import type { ReactNode } from 'react';

/** Two-column product grid (Figma draws the cards two across). */
export function ProductGrid({ children }: { children: ReactNode[] }) {
  return (
    <View style={styles.grid}>
      {children.map((child, i) => (
        <View key={i} style={styles.cell}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cell: {
    width: '47.5%',
    flexGrow: 1,
    maxWidth: '50%',
  },
});
