import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';

import { Icon } from './icon';

/** Error line under a field: error icon + red 13 px text (style guide 7.2). Read out when it appears. */
export type FieldErrorAction = { label: string; onPress: () => void };

type FieldErrorProps = {
  message?: string;
  /** Optional inline link after the message, e.g. "Sign in instead." */
  action?: FieldErrorAction;
};

export function FieldError({ message, action }: FieldErrorProps) {
  if (!message) return null;

  return (
    <View style={styles.row} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Icon name="error" size={CanvasSize.iconInline} color={CanvasColors.statusErrorBorder} style={styles.icon} />
      <Text style={[CanvasType.helper, styles.text]}>
        {message}
        {action ? (
          <>
            {' '}
            <Text accessibilityRole="link" onPress={action.onPress} style={styles.action}>
              {action.label}
            </Text>
          </>
        ) : null}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 4,
  },
  icon: {
    marginTop: 2,
  },
  text: {
    flex: 1,
    color: CanvasColors.statusErrorBorder,
  },
  action: {
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});
