import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

const OPEN_MS = 900;
const LOADING_MS = 1200;

/**
 * SCR-C-09 Loading (B1.2): App opens (Figma 2513:25804, brand orange with the Canvas mark)
 * then Loading (2513:25817, white with the orange mark and a spinner), then Sign in.
 * Frontend only: the wait is a timer. navigation.md puts this screen on `/`; index.tsx is
 * left as it is (team rule), so this lives on `/launch` until the start flow is wired.
 */
export function LaunchScreen() {
  const [phase, setPhase] = useState<'open' | 'loading'>('open');

  useEffect(() => {
    const toLoading = setTimeout(() => setPhase('loading'), OPEN_MS);
    const toSignIn = setTimeout(() => router.replace('/sign-in'), OPEN_MS + LOADING_MS);
    return () => {
      clearTimeout(toLoading);
      clearTimeout(toSignIn);
    };
  }, []);

  if (phase === 'open') {
    return (
      <View style={[styles.screen, styles.orange]} accessibilityLabel="Canvas is opening">
        <StatusBar style="light" />
        <View style={styles.markOnOrange}>
          <Text style={styles.wordOnOrange}>Canvas</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, styles.white]}>
      <StatusBar style="dark" />
      <BrandMark />
      <ActivityIndicator size="large" color={CanvasColors.brandOrange} accessibilityLabel="Loading" />
      <Text style={[CanvasType.helper, styles.muted]}>Loading…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  orange: {
    backgroundColor: CanvasColors.brandOrange,
  },
  white: {
    backgroundColor: CanvasColors.surfaceDefault,
  },
  markOnOrange: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  wordOnOrange: {
    color: CanvasColors.actionOnPrimary,
    fontSize: 36,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
