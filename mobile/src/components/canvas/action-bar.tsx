import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CanvasColors, CanvasRadius, CanvasSize } from '@/constants/theme';

type ActionBarProps = {
  children: ReactNode;
  /** Set when a bottom tab bar sits under the action bar (it already handles the inset). */
  aboveTabBar?: boolean;
  /** Lay the buttons side by side (Secondary left, Primary right). */
  row?: boolean;
};

/** Action bar pattern (style guide 7.7): pinned to the bottom, top corners 20, grey handle, padding top 16. */
export function ActionBar({ children, aboveTabBar = false, row = false }: ActionBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: aboveTabBar ? 16 : Math.max(insets.bottom, 16) }]}>
      <View style={styles.handle} />
      <View style={row ? styles.row : styles.column}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingTop: 12,
    paddingHorizontal: CanvasSize.screenGutter,
    borderTopLeftRadius: CanvasRadius.actionBar,
    borderTopRightRadius: CanvasRadius.actionBar,
    borderTopWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: CanvasColors.handle,
    marginBottom: 12,
  },
  column: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
