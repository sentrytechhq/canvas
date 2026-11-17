import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

import { Button } from './button';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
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
  onConfirm,
  onCancel,
  children,
}: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onCancel}>
      <View style={styles.root}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} accessibilityLabel="Close" accessibilityRole="button" />
        <View style={styles.dialog} accessibilityViewIsModal>
          <Text style={[CanvasType.title, styles.title]} accessibilityRole="header">
            {title}
          </Text>
          <Text style={[CanvasType.bodySmall, styles.message]}>{message}</Text>
          {children}
          <View style={styles.buttons}>
            <Button label={cancelLabel} type="secondary" onPress={onCancel} style={styles.button} />
            <Button
              label={confirmLabel}
              type={destructive ? 'destructive' : 'primary'}
              onPress={onConfirm}
              style={styles.button}
            />
          </View>
        </View>
      </View>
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
