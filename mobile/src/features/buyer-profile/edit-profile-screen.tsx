import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { ActionBar, Button, Card, MobileNumberField, Screen, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

/** The account the buyer is signed in to (sample). */
export const BUYER_PROFILE = {
  name: 'Juan Dela Cruz',
  mobile: '917 123 4567',
  email: 'juan.delacruz@email.com',
};

/** The supplier account (sample, S1.5). Suppliers have no full name field. */
export const SELLER_PROFILE = {
  name: '',
  mobile: '917 000 1234',
  email: 'abc.hardware@business.com',
};

const TAKEN_EMAIL = 'taken@email.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * SCR-B-13 Edit profile (B1.5, Figma 2513:21896); supplier SCR-S-11 Edit profile (S1.5, 2513:25497) and Email already used (2688:169, AC-B-037).
 * A changed email opens the code screen for the new address first (AC-B-029); a changed
 * mobile number alone saves without a code. Demo: "taken@email.com" shows the taken state.
 */
export function EditProfileScreen({ role = 'buyer' }: { role?: 'buyer' | 'seller' }) {
  const profile = role === 'seller' ? SELLER_PROFILE : BUYER_PROFILE;
  const [name, setName] = useState(profile.name);
  const [mobile, setMobile] = useState(profile.mobile);
  const [email, setEmail] = useState(profile.email);
  const [emailError, setEmailError] = useState<string>();
  const [nameError, setNameError] = useState<string>();
  const [saving, setSaving] = useState(false);

  const accountRoute = role === 'seller' ? '/seller-account' : '/account';

  function save() {
    const trimmed = email.trim().toLowerCase();
    setNameError(role === 'buyer' && !name.trim() ? 'Required' : undefined);
    if (role === 'buyer' && !name.trim()) return;
    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError('Enter a valid email address, like name@email.com');
      return;
    }
    if (trimmed === TAKEN_EMAIL) {
      setEmailError('This email is already used by another account. Use a different email.');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      if (trimmed !== profile.email) {
        router.push({ pathname: '/verify-code', params: { purpose: 'email-change', role, email: trimmed } });
      } else {
        router.dismissTo({ pathname: accountRoute, params: { notice: 'profile-saved' } });
      }
    }, 700);
  }

  return (
    <Screen
      title="Manage my profile"
      onBack={() => router.back()}
      footer={
        <ActionBar>
          <Button label={saving ? 'Saving…' : 'Save profile'} fullWidth disabled={saving} onPress={save} />
          <Button label="Cancel" type="secondary" fullWidth disabled={saving} onPress={() => router.back()} />
        </ActionBar>
      }>
      <Card>
        {role === 'buyer' ? (
          <TextField
            label="Full name"
            value={name}
            onChangeText={(t) => {
              setName(t);
              setNameError(undefined);
            }}
            error={nameError}
            disabled={saving}
          />
        ) : null}
        <MobileNumberField label="Mobile number" value={mobile} onChangeText={setMobile} disabled={saving} />
        <TextField
          label="Email"
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            setEmailError(undefined);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          error={emailError}
          disabled={saving}
        />
        {emailError ? null : (
          <Text style={[CanvasType.helper, styles.muted]}>A changed email needs a code sent to the new address first</Text>
        )}
        <Text style={[CanvasType.helper, styles.demo]}>Demo only: type “{TAKEN_EMAIL}” to see the taken state.</Text>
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
