import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { PlaceholderScreen } from '@/features/buyer-registration';

/**
 * SCR-C-02 OTP verification. Placeholder until B1.2 is built.
 * Any 6 digits pass; there is no server in this sample.
 */
export default function VerifyCodeScreen() {
  const { email } = useLocalSearchParams<{ purpose?: string; email?: string }>();
  const [code, setCode] = useState('');

  return (
    <PlaceholderScreen
      title="Verify your email"
      note="Sample only. The real code screen (six boxes, resend) comes with B1.2. Type any 6 digits."
      onBack={() => router.back()}>
      <Text style={[CanvasType.bodySmall, styles.info]}>
        We sent a 6-digit code to {email || 'your email'}. Check your inbox. It expires in 5 minutes.
      </Text>
      <TextField
        label="6-digit code"
        placeholder="000000"
        value={code}
        onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
        keyboardType="number-pad"
        maxLength={6}
      />
      <Button label="Verify" fullWidth disabled={code.length !== 6} onPress={() => router.replace('/welcome-buyer')} />
      <Text accessibilityRole="link" style={[CanvasType.bodySmall, styles.link]} onPress={() => router.back()}>
        Wrong email? Go back and edit it.
      </Text>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  info: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
    textDecorationLine: 'underline',
  },
});
