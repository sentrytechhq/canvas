import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { ActionBar, Button, Card, PasswordField, Screen, Toast, useToast } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

/** SRS password rule: 8 to 72 characters, at least one letter and one number. */
function breaksRule(password: string) {
  return password.length < 8 || password.length > 72 || !/[A-Za-z]/.test(password) || !/\d/.test(password);
}

const WRONG_CURRENT = 'wrong';

/**
 * SCR-B-13 Change password (B1.5) and SCR-S-11 Change password (S1.5).
 * States: wrong current password (2513:21918 / 2513:25591; all fields cleared), password breaks
 * the rule (2513:21955 / 2513:25611), password changed (2513:21936 / 2513:25631: stays signed in,
 * success toast). The rule text replaces "[set in the SRS]" with the SRS rule (spec gap 2).
 * Demo: current password "wrong" shows the wrong-password state.
 */
export function ChangePasswordScreen({ role = 'buyer' }: { role?: 'buyer' | 'seller' }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  function clearAll() {
    setCurrent('');
    setNext('');
    setConfirm('');
  }

  function save() {
    if (current === WRONG_CURRENT) {
      setErrors({ current: 'That password is not right. Try again.' });
      clearAll();
      return;
    }
    if (breaksRule(next)) {
      setErrors({
        next: 'Follow the password rule: 8 to 72 characters, with at least one letter and one number. Your password was not saved.',
      });
      setNext('');
      setConfirm('');
      return;
    }
    if (next !== confirm) {
      setErrors({ confirm: 'Passwords don’t match' });
      setConfirm('');
      return;
    }
    setErrors({});
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      clearAll();
      toast.show('Password changed. You stay signed in.');
    }, 700);
  }

  return (
    <Screen
      title="Change password"
      onBack={() => router.back()}
      footer={
        <ActionBar>
          <Button
            label={saving ? 'Saving…' : 'Save password'}
            fullWidth
            disabled={saving || !current || !next || !confirm}
            onPress={save}
          />
        </ActionBar>
      }
      overlay={<Toast message={toast.message} bottom={120} />}>
      <Card>
        {role === 'seller' ? (
          <Text style={[CanvasType.bodySmall, styles.muted]}>The new password follows the same rule as when you registered.</Text>
        ) : null}
        <PasswordField
          label="Current password"
          placeholder="Enter your password"
          value={current}
          onChangeText={(t) => {
            setCurrent(t);
            setErrors((e) => ({ ...e, current: undefined }));
          }}
          error={errors.current}
          disabled={saving}
        />
        <PasswordField
          label="New password"
          placeholder="Create a password"
          value={next}
          onChangeText={(t) => {
            setNext(t);
            setErrors((e) => ({ ...e, next: undefined }));
          }}
          error={errors.next}
          disabled={saving}
        />
        {errors.next ? null : (
          <Text style={[CanvasType.helper, styles.muted]}>8 to 72 characters, with at least one letter and one number.</Text>
        )}
        <PasswordField
          label="Confirm new password"
          placeholder="Type it again"
          value={confirm}
          onChangeText={(t) => {
            setConfirm(t);
            setErrors((e) => ({ ...e, confirm: undefined }));
          }}
          error={errors.confirm}
          disabled={saving}
        />
        <Text style={[CanvasType.helper, styles.demo]}>
          Demo only: type “{WRONG_CURRENT}” as the current password to see that error.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
  demo: {
    color: CanvasColors.statusInfoText,
  },
});
