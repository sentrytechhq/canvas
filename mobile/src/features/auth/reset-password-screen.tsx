import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, DemoStatePicker, PasswordField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { FAKE_DELAY_MS, type Role } from './sample';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'mismatch', label: 'Passwords do not match' },
  { key: 'rule', label: 'Breaks the rule' },
] as const;
type DemoKey = (typeof STATES)[number]['key'];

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
  const [demo, setDemo] = useState<DemoKey>('default');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function chooseDemo(key: DemoKey) {
    setDemo(key);
    setPassword('');
    setConfirm('');
    setRuleError(key === 'rule' ? 'Your new password breaks the password rule. Nothing was saved.' : undefined);
    setMatchError(key === 'mismatch' ? 'Passwords don’t match' : undefined);
  }

  function save() {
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
    timer.current = setTimeout(() => {
      if (router.canDismiss()) router.dismissAll();
      router.replace({ pathname: '/sign-in', params: { role: params.role ?? 'buyer', notice: 'password-changed' } });
    }, FAKE_DELAY_MS);
  }

  return (
    <AuthLayout
      title="Reset password"
      onBack={() => router.back()}
      header={<DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />}>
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
