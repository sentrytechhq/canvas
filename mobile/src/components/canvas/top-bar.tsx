import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';

import { Icon } from './icon';

type TopBarProps = {
  title: string;
  /** Omit to hide the back arrow. */
  onBack?: () => void;
  /** Optional action on the right (Sub page variant), e.g. "Add product". */
  action?: ReactNode;
};

/**
 * `Nav / Top bar` Sub page variant (style guide 7.4): back arrow and title.
 * Draws behind the status bar so the status bar takes the top bar color (style guide 5.3).
 */
export function TopBar({ title, onBack, action }: TopBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={12}
            onPress={onBack}
            style={styles.back}>
            <Icon name="arrow_back" color={CanvasColors.actionPrimary} />
          </Pressable>
        ) : null}
        <Text style={[CanvasType.title, styles.title]} numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>
        {action}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  bar: {
    height: CanvasSize.topBar,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: CanvasSize.screenGutter,
    gap: 16,
  },
  back: {
    width: CanvasSize.icon,
    height: CanvasSize.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
});
