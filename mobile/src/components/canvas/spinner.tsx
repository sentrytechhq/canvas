import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { CanvasColors } from '@/constants/theme';

type SpinnerProps = {
  /** Outer size; Figma "Loading spinner" is 40 with a 4 wide ring. */
  size?: number;
  color?: string;
  accessibilityLabel?: string;
};

/**
 * Loading spinner from SCR-C-09 Loading (Figma 2513:25819): a thin ring (Track) with a
 * turning Arc. In Figma both are the same orange, so the track is drawn lighter here
 * to make the turn visible.
 */
export function Spinner({ size = 40, color = CanvasColors.logoOrange, accessibilityLabel = 'Loading' }: SpinnerProps) {
  const turn = useSharedValue(0);

  useEffect(() => {
    turn.value = withRepeat(withTiming(360, { duration: 900, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(turn);
  }, [turn]);

  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  const ring = { width: size, height: size, borderRadius: size / 2, borderWidth: size / 10 };

  return (
    <View
      style={{ width: size, height: size }}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}>
      <View style={[styles.ring, ring, { borderColor: color, opacity: 0.25 }]} />
      <Animated.View
        style={[
          styles.ring,
          ring,
          { borderTopColor: color, borderRightColor: color, borderBottomColor: 'transparent', borderLeftColor: 'transparent' },
          spin,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
