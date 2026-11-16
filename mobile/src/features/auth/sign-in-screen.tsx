import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  BrandMark,
  Button,
  Checkbox,
  PasswordField,
  SegmentedControl,
  TextField,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { DEMO_WRONG_PASSWORD, FAKE_DELAY_MS, type Role } from './sample';

const ROLES = [
  { key: 'buyer', label: 'Buyer' },
  { key: 'seller', label: 'Seller' },
] as const;

const SUB_LINE: Record<Role, string> = {
  buyer: 'Order construction supplies from trusted local suppliers.',
  seller: 'Manage your store, products and orders in one place.',
};

/**
 * SCR-C-01 Sign in, shared by B1.2 and S1.2 (Figma 2513:13139 Buyer tab, 2634:15378 Seller tab).
 * Also the landing screen after sign out (SCR-B-23, SCR-S-12): the form starts empty.
 * States: Default, Wrong email or password (2513:13166), Submitting (2513:13199).
 * Frontend only: any email works; the password "wrong" shows the error state.
 */
export function SignInScreen() {
  const params = useLocalSearchParams<{ role?: Role; notice?: string }>();
  const [role, setRole] = useState<Role>(params.role === 'seller' ? 'seller' : 'buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // SCR-C-01 Password changed (Figma 2513:13576): success toast after a reset.
  const showToast = toast.show;
  useEffect(() => {
    if (params.notice === 'password-changed') showToast('Password changed. Sign in with your new password.');
  }, [params.notice, showToast]);

  function submit() {
    setWrong(false);
    setSubmitting(true);
    timer.current = setTimeout(() => {
      setSubmitting(false);
      if (password === DEMO_WRONG_PASSWORD) {
        setWrong(true);
        setPassword('');
        return;
      }
      setPassword('');
      router.push({ pathname: '/verify-code', params: { purpose: 'sign-in', role, email: email.trim() } });
    }, FAKE_DELAY_MS);
  }

  function createAccount() {
    if (role === 'buyer') router.push('/register-buyer');
    else toast.show('Supplier registration comes with S1.1.');
  }

  return (
    <AuthLayout overlay={<Toast message={toast.message} tone={params.notice === 'password-changed' ? 'success' : 'info'} />}>
      <View style={styles.header}>
        <BrandMark />
        <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
          Welcome
        </Text>
        <Text style={[CanvasType.bodySmall, styles.sub]}>{SUB_LINE[role]}</Text>
      </View>

      <SegmentedControl options={ROLES} value={role} onChange={setRole} />

      <TextField
        label="Email"
        placeholder="name@email.com"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setWrong(false);
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        disabled={submitting}
        invalid={wrong}
      />
      <PasswordField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setWrong(false);
        }}
        disabled={submitting}
        error={wrong ? 'Email or password is incorrect. Check both and try again.' : undefined}
      />

      <View style={styles.row}>
        <View style={styles.flex}>
          <Checkbox checked={remember} onChange={setRemember} label="Remember me" disabled={submitting} />
        </View>
        <Text
          accessibilityRole="link"
          onPress={() => router.push({ pathname: '/forgot-password', params: { role, email: email.trim() } })}
          style={[CanvasType.label, styles.link]}>
          Forgot password?
        </Text>
      </View>

      <Button
        label={submitting ? 'Signing in…' : 'Sign in'}
        fullWidth
        disabled={submitting || !email.trim() || !password}
        onPress={submit}
      />

      <Text style={[CanvasType.bodySmall, styles.footer]}>
        No account yet?{' '}
        <Text accessibilityRole="link" onPress={createAccount} style={styles.create}>
          Create one
        </Text>
      </Text>

      <Text style={[CanvasType.helper, styles.demo]}>
        Demo only: any email works. Type the password “{DEMO_WRONG_PASSWORD}” to see the error state.
      </Text>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  title: {
    color: CanvasColors.textPrimary,
    marginTop: 8,
  },
  sub: {
    color: CanvasColors.textSecondary,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  link: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
    paddingTop: 4,
  },
  footer: {
    color: CanvasColors.textSecondary,
    textAlign: 'center',
  },
  create: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  demo: {
    color: CanvasColors.statusInfoText,
    textAlign: 'center',
  },
});
