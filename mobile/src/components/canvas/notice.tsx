import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { Icon, type IconName } from './icon';

type NoticeProps = {
  icon?: IconName;
  title: string;
  message: string;
  /** Test label shown under the message, e.g. "Simulated code (no email sent)" (style guide 10, NFRS-036). */
  testLabel?: string;
  testValue?: string;
};

/**
 * Notice card shown at the top of the screen, used for the "Code sent" state.
 * Figma draws a phone email notification there; no sticker component exists yet
 * for the simulated code (style guide section 11 item 14), so this is a stand-in.
 */
export function Notice({ icon = 'mail', title, message, testLabel, testValue }: NoticeProps) {
  return (
    <Animated.View entering={FadeInUp} exiting={FadeOutUp} style={styles.card} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <View style={styles.iconWrap}>
        <Icon name={icon} size={20} color={CanvasColors.actionOnPrimary} />
      </View>
      <View style={styles.body}>
        <Text style={[CanvasType.label, styles.text]}>{title}</Text>
        <Text style={[CanvasType.bodySmall, styles.text]}>{message}</Text>
        {testLabel ? (
          <View style={styles.test}>
            <Text style={[CanvasType.helper, styles.testLabel]}>{testLabel}</Text>
            {testValue ? <Text style={[CanvasType.title, styles.testValue]}>{testValue}</Text> : null}
          </View>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: CanvasRadius.toast,
    backgroundColor: CanvasColors.toastBg,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: CanvasColors.actionPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  text: {
    color: CanvasColors.actionOnPrimary,
  },
  test: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  testLabel: {
    color: CanvasColors.borderSubtle,
  },
  testValue: {
    color: CanvasColors.actionOnPrimary,
    letterSpacing: 4,
  },
});
