import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

/**
 * Root Stack (docs/navigation.md 3.2). Light theme only for Release 1 (style guide 6).
 * The auth gate from navigation.md is not built yet: this is a frontend sample.
 */
export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <AnimatedSplashOverlay />
    </>
  );
}
