import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { Icon } from './icon';

type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Pinned under the scrolling content, e.g. a full-width "I agree" button. */
  footer?: ReactNode;
};

/**
 * Bottom sheet pattern (style guide 7.7): black 40% scrim, top corners 24,
 * grey 48 x 4 handle, X close top right, content scrolls inside the sheet.
 * It never changes the screen under it.
 */
export function BottomSheet({ visible, title, onClose, children, footer }: BottomSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close" accessibilityRole="button" />
        <Animated.View
          entering={SlideInDown.duration(260)}
          style={[styles.sheet, { marginTop: insets.top + 24, paddingBottom: Math.max(insets.bottom, 16) }]}
          accessibilityViewIsModal>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={[CanvasType.title, styles.title]} accessibilityRole="header">
              {title}
            </Text>
            <Pressable accessibilityRole="button" accessibilityLabel={`Close ${title}`} hitSlop={12} onPress={onClose}>
              <Icon name="close" />
            </Pressable>
          </View>
          <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            {children}
          </ScrollView>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: CanvasColors.scrim,
  },
  sheet: {
    maxHeight: '100%',
    flexShrink: 1,
    backgroundColor: CanvasColors.surfaceDefault,
    borderTopLeftRadius: CanvasRadius.sheet,
    borderTopRightRadius: CanvasRadius.sheet,
    paddingTop: 8,
  },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: CanvasColors.handle,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: CanvasSize.screenGutter,
    paddingBottom: 12,
  },
  title: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  scroll: {
    flexShrink: 1,
  },
  content: {
    paddingHorizontal: CanvasSize.screenGutter,
    paddingBottom: 16,
  },
  footer: {
    paddingHorizontal: CanvasSize.screenGutter,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: CanvasColors.borderSubtle,
  },
});
