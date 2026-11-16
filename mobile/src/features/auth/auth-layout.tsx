import type { ReactNode } from 'react';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TopBar } from '@/components/canvas';
import { CanvasColors, CanvasSize } from '@/constants/theme';

type AuthLayoutProps = {
  /** Sub page title; omit on Sign in, which has the logo instead. */
  title?: string;
  onBack?: () => void;
  /** Pinned under the top bar (offline banner, demo picker). */
  header?: ReactNode;
  overlay?: ReactNode;
  children: ReactNode;
};

/** White sign-in style screen with no bottom bar (style guide 8.4). */
export function AuthLayout({ title, onBack, header, overlay, children }: AuthLayoutProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      {title ? <TopBar title={title} onBack={onBack} /> : <View style={{ height: insets.top }} />}
      {header}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.content, { paddingBottom: 32 + insets.bottom }]}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: CanvasSize.screenGutter,
    paddingTop: 24,
    gap: 16,
  },
});
