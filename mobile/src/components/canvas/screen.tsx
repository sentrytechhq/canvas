import type { ReactNode, Ref } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, type ScrollViewInstance, type ViewInstance } from 'react-native';

import { CanvasColors, CanvasSize } from '@/constants/theme';

import { TopBar } from './top-bar';
import { KeyboardFrame, KeyboardScrollView } from './keyboard-layout';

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
  /** White page with flat rows instead of grey page with cards (Saved addresses, Find address). */
  plain?: boolean;
  /** Replaces the standard top bar (Find address draws back arrow, pin and search in one row). */
  topBar?: ReactNode;
  /** Keep fields and the footer above the keyboard; enabled for all pages by default. */
  keyboardAware?: boolean;
  scrollRef?: Ref<ScrollViewInstance>;
  contentRef?: Ref<ViewInstance>;
  children: ReactNode;
};

/** Grey screen (#F1F1F1) with the Sub page top bar and scrolling cards (High-Fidelity layout). */
export function Screen({ title, onBack, topAction, header, footer, overlay, plain, topBar, keyboardAware = true, scrollRef, contentRef, children }: ScreenProps) {
  return (
    <View style={[styles.screen, plain && styles.plainScreen]}>
      <StatusBar style="dark" />
      {topBar ?? <TopBar title={title} onBack={onBack} action={topAction} />}
      {header}
      <KeyboardFrame enabled={keyboardAware} style={styles.scroll}>
        <KeyboardScrollView ref={scrollRef} style={styles.scroll} contentContainerStyle={contentRef ? undefined : [styles.content, plain && styles.plainContent]}>
          {contentRef ? <View ref={contentRef} collapsable={false} style={[styles.content, plain && styles.plainContent]}>{children}</View> : children}
        </KeyboardScrollView>
        {footer}
      </KeyboardFrame>
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  plainScreen: {
    backgroundColor: CanvasColors.surfaceDefault,
  },
  plainContent: {
    padding: 0,
    gap: 0,
  },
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
