import type { ReactNode } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CanvasColors, CanvasSize } from '@/constants/theme';

import { TopBar } from './top-bar';

type ScreenProps = {
  title: string;
  onBack?: () => void;
  /** Right side of the top bar, e.g. "Add product". */
  topAction?: ReactNode;
  /** Pinned under the top bar, above the scroll (filters, status tabs, demo picker). */
  header?: ReactNode;
  /** Pinned at the bottom, usually an ActionBar. */
  footer?: ReactNode;
  /** Absolute layers such as a Toast. */
  overlay?: ReactNode;
  children: ReactNode;
};

/** Grey screen (#F1F1F1) with the Sub page top bar and scrolling cards (High-Fidelity layout). */
export function Screen({ title, onBack, topAction, header, footer, overlay, children }: ScreenProps) {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title={title} onBack={onBack} action={topAction} />
      {header}
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer}
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.bgPrimary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: CanvasSize.screenGutter,
    gap: 16,
    paddingBottom: 32,
  },
});
