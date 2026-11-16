import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { Icon } from './icon';

type ToastProps = {
  message: string | null;
  tone?: 'success' | 'info' | 'error';
  /** Space under the toast, e.g. the action bar height. */
  bottom?: number;
};

/** `Feedback / Toast` (style guide 7.3): bottom of the screen, goes away on its own. */
export function Toast({ message, tone = 'success', bottom = 24 }: ToastProps) {
  if (!message) return null;
  const icon = tone === 'error' ? 'error' : tone === 'info' ? 'info' : 'check_circle';
  const color =
    tone === 'error' ? CanvasColors.statusErrorBorder : tone === 'info' ? CanvasColors.statusInfoBg : CanvasColors.statusSuccessBg;

  return (
    <Animated.View
      entering={FadeInDown}
      exiting={FadeOutDown}
      style={[styles.toast, { bottom }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite">
      <Icon name={icon} size={20} color={color} />
      <Text style={[CanvasType.bodySmall, styles.text]}>{message}</Text>
    </Animated.View>
  );
}

/** Shows a toast message for a few seconds. */
export function useToast(duration = 3000) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(
    (text: string) => {
      if (timer.current) clearTimeout(timer.current);
      setMessage(text);
      timer.current = setTimeout(() => setMessage(null), duration);
    },
    [duration],
  );

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return { message, show };
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: CanvasRadius.toast,
    backgroundColor: CanvasColors.toastBg,
  },
  text: {
    flex: 1,
    color: CanvasColors.actionOnPrimary,
  },
});
