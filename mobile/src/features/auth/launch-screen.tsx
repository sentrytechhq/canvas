import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Spinner } from '@/components/canvas';
import { CanvasColors } from '@/constants/theme';

/** Fake timings: nothing is loaded, the screens only show in order. */
const OPEN_MS = 1200;
const LOADING_MS = 1500;

/** Combination mark size on the 390 wide Figma frame. */
const MARK_WIDTH = 250;

/**
 * SCR-C-09 App launch (B1.2), shown when the app starts (index.tsx redirects here):
 * 1. App opens (Figma 2513:25804): orange #FE711D, white Canvas combination mark centred.
 * 2. Loading (2513:25817): white, orange mark with a spinner 48 below it.
 * 3. Then Sign in.
 * The marks are the Figma vectors exported as SVG (assets/images/brand). Frontend only.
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
        <Image
          source={require('@/assets/images/brand/canvas-mark-on-orange.svg')}
          style={styles.markOnOrange}
          contentFit="contain"
          accessibilityLabel="Canvas"
        />
      </View>
    );
  }

  return (
    <View style={[styles.screen, styles.white]}>
      <StatusBar style="dark" />
      <View style={styles.loadingGroup}>
        <Image
          source={require('@/assets/images/brand/canvas-mark-on-white.svg')}
          style={styles.markOnWhite}
          contentFit="contain"
          accessibilityLabel="Canvas"
        />
        <Spinner />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orange: {
    backgroundColor: CanvasColors.logoOrange,
  },
  white: {
    backgroundColor: CanvasColors.surfaceDefault,
  },
  markOnOrange: {
    width: MARK_WIDTH,
    aspectRatio: 250 / 87,
  },
  loadingGroup: {
    alignItems: 'center',
    gap: 48,
    // Figma places the mark 28 above the screen centre; the spinner sits below it.
    paddingTop: 32,
  },
  markOnWhite: {
    width: MARK_WIDTH,
    aspectRatio: 250 / 93,
  },
});
