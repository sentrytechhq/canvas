import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';

import { Button } from './button';
import { Icon, type IconName } from './icon';
import { Illustration, type IllustrationName } from './illustration';

type EmptyStateProps = {
  icon: IconName;
  /** Story illustration drawn in Figma for this empty state; replaces the icon circle. */
  illustration?: IllustrationName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** `Feedback / Empty state` (style guide 7.3): what would appear here, and the next action. */
export function EmptyState({ icon, illustration, title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      {illustration ? (
        <Illustration name={illustration} style={styles.illustration} />
      ) : (
        <View style={styles.circle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Icon name={icon} size={40} color={CanvasColors.actionPrimary} />
        </View>
      )}
      <Text style={[CanvasType.title, styles.title]} accessibilityRole="header">
        {title}
      </Text>
      <Text style={[CanvasType.bodySmall, styles.message]}>{message}</Text>
      {actionLabel ? <Button label={actionLabel} onPress={onAction} style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
    gap: 8,
  },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: CanvasColors.surfaceDefault,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  illustration: {
    marginBottom: 8,
  },
  title: {
    color: CanvasColors.textPrimary,
    textAlign: 'center',
  },
  message: {
    color: CanvasColors.textSecondary,
    textAlign: 'center',
    maxWidth: 300,
  },
  button: {
    marginTop: 12,
    minWidth: 180,
  },
});
