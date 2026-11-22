import { CanvasApiError, errorMessage, getSignInPreference, request, saveSignInPreference, setChallenge, type Challenge } from '@/utils/canvas-api';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  Banner,
  BrandMark,
  Button,
  Checkbox,
  PasswordField,
  SegmentedControl,
  TextField,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { EMPTY_REGISTRATION, checkField } from '../buyer-registration/form';
import { type Role } from './sample';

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
 * After sign out, restore the last remembered verified email and role; never store a password.
 * States: Default, Wrong email or password (2513:13166), Submitting (2513:13199),
 * No connection (2513:13259: offline page banner, typed email kept, Try again).
 * The Account suspended state (2513:13226) is 2nd Semester and is not built.
 * Legal acceptance belongs to registration; neither sign-in tab has a consent checkbox.
 */
export function SignInScreen() {
  const params = useLocalSearchParams<{ role?: Role; notice?: string }>();
  const [role, setRole] = useState<Role>(params.role === 'seller' ? 'seller' : 'buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [preferenceLoaded, setPreferenceLoaded] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [emailError, setEmailError] = useState<string>();
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordError, setPasswordError] = useState<string>();
  const [passwordTouched, setPasswordTouched] = useState(false);
  const requestPending = useRef(false);
  const roleSelected = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [offline, setOffline] = useState(false);
  const [failure, setFailure] = useState<string>();
  const toast = useToast();

  useEffect(() => {
    let active = true;
    void getSignInPreference().then(value => {
      if (!active || !value) return;
      setEmail(value.email);
      if (!params.role && !roleSelected.current) setRole(value.role === 'supplier' ? 'seller' : 'buyer');
      setRemember(true);
    }).catch(() => {
      if (active) setFailure('Could not load your remembered email. You can still sign in.');
    }).finally(() => { if (active) setPreferenceLoaded(true); });
    return () => { active = false; };
  }, [params.role]);

  async function changeRemember(value: boolean) {
    setRemember(value);
    if (!value) {
      try { await saveSignInPreference(); }
      catch { setFailure('Could not clear your remembered email. Try again.'); }
    }
  }


  // SCR-C-01 Password changed (Figma 2513:13576): success toast after a reset.
  const showToast = toast.show;
  useEffect(() => {
    if (params.notice === 'session-ended') showToast('Your session has ended. Sign in again.');
    if (params.notice === 'password-changed') showToast('Password changed. Sign in with your new password.');
  }, [params.notice, showToast]);

  async function submit() {
    if (requestPending.current) return;
    const addressError = checkField('email', { ...EMPTY_REGISTRATION, email });
    const passwordRuleError = checkField('password', { ...EMPTY_REGISTRATION, password });
    setEmailTouched(true);
    setEmailError(addressError);
    setPasswordTouched(true);
    setPasswordError(passwordRuleError);
    setWrong(false);
    if (addressError || passwordRuleError) return;
    requestPending.current = true;
    setWrong(false);
    setOffline(false);
    setFailure(undefined);
    setSubmitting(true);
    try {
      const address = email.trim();
      const expectedRole = role === 'seller' ? 'supplier' : 'buyer';
      const result = await request<Challenge & {role: 'buyer' | 'supplier'}>('/auth/login', 'POST', { email: address, password, role: expectedRole, remember });
      if (result.verificationRequired !== true || !result.challengeId || result.delivery !== 'sent' || !result.accessToken || !result.refreshToken) throw new CanvasApiError(503, 'POLICY_MISMATCH', 'Check that the app is connected to the updated local API.');
      if (result.role !== expectedRole) throw new Error('Unexpected account role');
      setChallenge({challenge: result, role: result.role, remember, email: address});
      setPassword('');
      router.push({pathname: '/verify-code', params: {purpose: 'sign-in', role, email: address}});
    } catch (error) {
      if (error instanceof CanvasApiError && error.code === 'NETWORK') setOffline(true);
      else if (error instanceof CanvasApiError && error.status === 401) setWrong(true);
      else setFailure(errorMessage(error));
    } finally {
      requestPending.current = false;
      setSubmitting(false);
    }
  }

  function createAccount() {
    if (role === 'buyer') router.push('/register-buyer');
    else router.push('/register-supplier');
  }

  return (
    <AuthLayout
      header={
        <>
          {offline ? (
            <View style={styles.banner}>
              <Banner tone="error" title="Could not reach Canvas. Check your connection.">
                <Button label="Try again" type="secondary" compact onPress={submit} />
              </Banner>
            </View>
          ) : null}
        </>
      }
      overlay={
        <>
          <Toast message={toast.message} tone={params.notice === 'password-changed' ? 'success' : 'info'} />
        </>
      }>
      <View style={styles.header}>
        <BrandMark />
        <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
          Welcome
        </Text>
        <Text style={[CanvasType.bodySmall, styles.sub]}>{SUB_LINE[role]}</Text>
      </View>

      <SegmentedControl options={ROLES} value={role} onChange={value => {
        if (requestPending.current) return;
        roleSelected.current = true;
        setRole(value);
        setFailure(undefined);
        setWrong(false);
      }} />

      <TextField
        label="Email"
        placeholder="name@email.com"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setWrong(false);
          if (emailTouched) setEmailError(checkField('email', { ...EMPTY_REGISTRATION, email: text }));
        }}
        onBlur={() => {
          setEmailTouched(true);
          setEmailError(checkField('email', { ...EMPTY_REGISTRATION, email }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="username"
        textContentType="username"
        importantForAutofill="yes"
        disabled={submitting || !preferenceLoaded}
        error={emailError}
      />
      <PasswordField
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        textContentType="password"
        importantForAutofill="yes"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setWrong(false);
          if (passwordTouched) setPasswordError(checkField('password', { ...EMPTY_REGISTRATION, password: text }));
        }}
        onBlur={() => {
          setPasswordTouched(true);
          setPasswordError(checkField('password', { ...EMPTY_REGISTRATION, password }));
        }}
        disabled={submitting}
        error={passwordError ?? (wrong ? 'Email or password is incorrect. Check both and try again.' : undefined)}
      />

      <View style={styles.row}>
        <View style={styles.flex}>
          <Checkbox checked={remember} onChange={changeRemember} label="Remember me" disabled={submitting || !preferenceLoaded} />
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
        loading={submitting}
        disabled={!preferenceLoaded}
        onPress={submit}
      />

      <Text style={[CanvasType.bodySmall, styles.footer]}>
        No account yet?{' '}
        <Text accessibilityRole="link" onPress={createAccount} style={styles.create}>
          Create one
        </Text>
      </Text>
      {failure ? (
        <View
          style={styles.failure}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite">
          <Text style={[CanvasType.label, styles.failureText]}>
            {failure.replace(/\.\s+(Please use (?:Buyer|Seller) sign-in\.)/i, '.\n$1')}
          </Text>
        </View>
      ) : null}
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  failure: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 360,
    borderWidth: 1,
    borderColor: CanvasColors.statusErrorBorder,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.statusErrorBg,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  failureText: {
    color: CanvasColors.statusErrorText,
    textAlign: 'center',
  },
  banner: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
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
