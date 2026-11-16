import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { PlaceholderScreen } from '@/features/buyer-registration';
import { CanvasColors, CanvasType } from '@/constants/theme';

/** SCR-C-01 Sign in. Placeholder until B1.2 is built; only the "Create one" link works. */
export default function SignInScreen() {
  return (
    <PlaceholderScreen title="Sign in" note="Sample only. The real Sign in screen comes with B1.2.">
      <Text style={[CanvasType.bodySmall, styles.line]}>
        No account yet?{'  '}
        <Link href="/register-buyer" style={styles.link}>
          Create one
        </Link>
      </Text>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  line: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});
