import type { ReactNode } from 'react';
import { Keyboard, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

import { Button } from './button';
import { KeyboardFrame, KeyboardScrollView } from './keyboard-layout';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Extra content under the message, e.g. an optional reason field (B5.2). */
  children?: ReactNode;
};

/**
 * Centered confirmation dialog (navigation.md 1.7). Cancel or Android back closes
 * with no change; only the confirm button changes the screen.
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancel',
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
  children,
}: ConfirmDialogProps) {
  const cancel=()=>{if (!loading) {Keyboard.dismiss();onCancel();}};
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={cancel}>
      <KeyboardFrame style={styles.root} enabled={visible} bottomInset={24}>
        <Pressable disabled={loading} style={StyleSheet.absoluteFill} onPress={cancel} accessibilityLabel="Close" accessibilityRole="button" />
        <View style={styles.dialog} accessibilityViewIsModal>
          <Text style={[CanvasType.title, styles.title]} accessibilityRole="header">
            {title}
          </Text>
          <KeyboardScrollView style={{flexShrink:1}} contentContainerStyle={{gap:12}}>
            <Text style={[CanvasType.bodySmall, styles.message]}>{message}</Text>
            {children}
          </KeyboardScrollView>
          <View style={styles.buttons}>
            <Button disabled={loading} label={cancelLabel} type="secondary" onPress={cancel} style={styles.button} />
            <Button
              label={confirmLabel}
              loading={loading}
              type={destructive ? 'destructive' : 'primary'}
              onPress={onConfirm}
              style={styles.button}
            />
          </View>
        </View>
      </KeyboardFrame>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: CanvasColors.scrim,
  },
  dialog: {
    maxHeight: '100%',
    flexShrink: 1,
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  title: {
    color: CanvasColors.textPrimary,
  },
  message: {
    color: CanvasColors.textSecondary,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  button: {
    flex: 1,
  },
});
