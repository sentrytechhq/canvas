import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

/**
 * Root Stack (docs/navigation.md 3.2). Light theme only for Release 1 (style guide 6).
 * The auth gate from navigation.md is not built yet: this is a frontend sample.
 * The native splash (app.json) is the same orange screen as SCR-C-09 App opens, so it is
 * hidden as soon as the app is ready and the launch screen takes over without a jump.
 */
export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
