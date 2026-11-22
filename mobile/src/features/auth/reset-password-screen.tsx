import { errorMessage, request, clearSession, resetCapability } from '@/utils/canvas-api';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, PasswordField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { type Role } from './sample';

/** SRS password rule (B1.3 gap 1): 8 to 72 characters, at least one letter and one number. */
function breaksRule(password: string) {
  return password.length < 8 || password.length > 72 || !/[A-Za-z]/.test(password) || !/\d/.test(password);
}

/**
 * SCR-C-04 Reset password, shared by B1.3 and S1.3 (Figma 2513:13512 to 2513:13560).
 * States: Default, Passwords do not match, Password breaks the rule, Saving.
 * Saving lands on Sign in with the success toast; Forgot and Reset leave history (navigation.md 1.6).
 */
export function ResetPasswordScreen() {
  const params = useLocalSearchParams<{ role?: Role }>();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [ruleError, setRuleError] = useState<string | undefined>();
  const [matchError, setMatchError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);
  async function save() {
    const rule = breaksRule(password) ? 'Your new password breaks the password rule. Nothing was saved.' : undefined;
    const match = password !== confirm ? 'Passwords don’t match' : undefined;
    setRuleError(rule);
    setMatchError(match);
    if (rule || match) {
      setPassword('');
      setConfirm('');
      return;
    }
    setSaving(true);
    try {
      if (!resetCapability) {
        setRuleError('Request and verify a recovery code first.');
        return;
      }
      await request<void>('/auth/recovery/reset', 'POST', { resetCapability, newPassword: password, passwordConfirmation: confirm });
      await clearSession();
      if (router.canDismiss()) router.dismissAll();
      router.replace({ pathname: '/sign-in', params: { role: params.role ?? 'buyer', notice: 'password-changed' } });
    } catch (error) {
      setRuleError(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <AuthLayout
      title="Reset password"
      onBack={() => router.back()}>
      <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
        Set a new password
      </Text>
      <Text style={[CanvasType.bodySmall, styles.muted]}>You’ll be signed out on other devices after saving.</Text>
      <PasswordField
        label="New password"
        placeholder="Create a password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setRuleError(undefined);
        }}
        disabled={saving}
        error={ruleError}
      />
      <Text style={[CanvasType.helper, styles.muted]}>8 to 72 characters, with at least one letter and one number.</Text>
      <PasswordField
        label="Confirm new password"
        placeholder="Type it again"
        value={confirm}
        onChangeText={(text) => {
          setConfirm(text);
          setMatchError(undefined);
        }}
        disabled={saving}
        error={matchError}
      />
      <Button
        label={saving ? 'Saving…' : 'Save new password'}
        fullWidth
        disabled={saving || !password || !confirm}
        onPress={save}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
