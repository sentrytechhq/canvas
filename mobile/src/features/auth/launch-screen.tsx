import { authorized, CanvasApiError, clearSession, errorMessage, getSession } from '@/utils/canvas-api';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Banner, Button, Spinner } from '@/components/canvas';
import { CanvasColors } from '@/constants/theme';

/** Combination mark size on the 390 wide Figma frame. */
const MARK_WIDTH = 250;
const ORANGE_LAUNCH_MS = 1000;
const MINIMUM_LOADING_MS = 1000;

/**
 * SCR-C-09 App launch (B1.2), shown when the app starts (index.tsx redirects here):
 * 1. App opens (Figma 2513:25804): orange #FE711D, white Canvas combination mark centred.
 * 2. Loading (2513:25817): white, orange mark with a spinner 48 below it.
 * 3. After one second of orange and at least one second of white loading, open the destination.
 * Session checks run during the minimum display period; slower checks keep loading.
 */
export function LaunchScreen() {
  const [phase, setPhase] = useState<'open' | 'loading'>('open');
  const [failure, setFailure] = useState<string>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    let finishMinimum: () => void = () => {};
    const minimumDisplay = new Promise<void>(resolve => { finishMinimum = resolve; });
    let timer: ReturnType<typeof setTimeout>;
    if (attempt === 0) {
      timer = setTimeout(() => {
        if (!active) return;
        setPhase('loading');
        timer = setTimeout(finishMinimum, MINIMUM_LOADING_MS);
      }, ORANGE_LAUNCH_MS);
    } else {
      // Retry stays on the loading screen instead of replaying the orange introduction.
      timer = setTimeout(finishMinimum, MINIMUM_LOADING_MS);
    }
    void (async () => {
      await Promise.resolve();
      if (active) setFailure(undefined);
      const [result] = await Promise.allSettled([
        (async () => {
          const session = await getSession();
          if (session) await authorized('/' + session.role + '/profile');
          return session?.role;
        })(),
        minimumDisplay,
      ]);
      if (!active) return;
      if (result.status === 'rejected') {
        const error: unknown = result.reason;
        if (error instanceof CanvasApiError && error.status === 401) {
          await clearSession();
          if (active) router.replace({ pathname: '/sign-in', params: { notice: 'session-ended' } });
        } else {
          setFailure(errorMessage(error));
        }
        return;
      }
      router.replace(result.value === 'buyer' ? '/home' : result.value === 'supplier' ? '/dashboard' : '/sign-in');
    })();
    return () => {
      active = false;
      clearTimeout(timer);
      finishMinimum();
    };
  }, [attempt]);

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
        {failure ? (
          <View style={styles.errorGroup}>
            <Banner tone="error" title={failure} />
            <Button label="Retry" fullWidth onPress={() => setAttempt(value => value + 1)} />
          </View>
        ) : <Spinner />}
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
    width: '100%',
    maxWidth: 480,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 48,
    // Figma places the mark 28 above the screen centre; the spinner sits below it.
    paddingTop: 32,
  },
  errorGroup: {
    width: '100%',
    gap: 16,
  },
  markOnWhite: {
    width: MARK_WIDTH,
    aspectRatio: 250 / 93,
  },
});
