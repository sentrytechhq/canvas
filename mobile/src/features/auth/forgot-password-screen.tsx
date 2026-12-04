import { errorMessage, request, setResetCapability } from '@/utils/canvas-api';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, CodeInput, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { type Role } from './sample';

type Step = 'email' | 'sent' | 'code';

const CODE_LIFETIME_SECONDS = 5 * 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * SCR-C-03 Forgot password, shared by B1.3 and S1.3 (Figma 2513:13403 to 2513:13489).
 * Steps: Default -> Code sent ("Check your email") -> Enter code (time left, resend) -> SCR-C-04.
 */
export function ForgotPasswordScreen() {
  const params = useLocalSearchParams<{ role?: Role; email?: string }>();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState(params.email ?? '');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [left, setLeft] = useState(CODE_LIFETIME_SECONDS);

  useEffect(() => {
    if (step !== 'code' || left <= 0) return;
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [step, left]);

  const [recoveryId, setRecoveryId] = useState<string>();

  async function sendCode(resending = false) {
    if (busy) return;
    if (!EMAIL_PATTERN.test(email.trim())) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setBusy(true);
    setEmailError(undefined);
    setCodeError(undefined);
    try {
      const response = await request<{recoveryId: string}>('/auth/recovery', 'POST', { email: email.trim() });
      setRecoveryId(response.recoveryId);
      setCode('');
      setLeft(CODE_LIFETIME_SECONDS);
      setStep(resending ? 'code' : 'sent');
    } catch (error) {
      if (resending) setCodeError(errorMessage(error));
      else setEmailError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    if (!recoveryId || busy || left <= 0 || code.length !== 6) return;
    setBusy(true);
    try {
      const response = await request<{resetCapability: string}>('/auth/recovery/verify', 'POST', { recoveryId, code });
      setResetCapability(response.resetCapability);
      router.push({ pathname: '/reset-password', params: { role: params.role ?? 'buyer' } });
    } catch (error) {
      setCodeError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  const backToSignIn = () => (router.canGoBack() ? router.back() : router.replace('/sign-in'));

  return (
    <AuthLayout
      title="Forgot password"
      onBack={step === 'code' ? () => setStep('email') : backToSignIn}>
      {step === 'email' ? (
        <>
          <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
            Reset your password
          </Text>
          <Text style={[CanvasType.bodySmall, styles.muted]}>
            Enter the email you use for Canvas. We’ll send a 6-digit code to reset your password.
          </Text>
          <TextField
            label="Email"
            placeholder="name@email.com"
            value={email}
            onChangeText={setEmail}
            onBlur={() => {
              if (email && !EMAIL_PATTERN.test(email.trim())) setEmailError('Enter a valid email address, like name@email.com');
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            disabled={busy}
            error={emailError}
          />
          <Button label={busy ? 'Sending…' : 'Send code to email'} fullWidth disabled={busy || !email} onPress={() => void sendCode()} />
          <Text accessibilityRole="link" onPress={backToSignIn} style={[CanvasType.label, styles.link]}>
            Back to sign in
          </Text>
        </>
      ) : step === 'sent' ? (
        <>
          <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
            Check your email
          </Text>
          <Text style={[CanvasType.bodySmall, styles.muted]}>
            If this account is eligible, you will receive a code. Check your inbox.
          </Text>
          <Button label="Enter the code" fullWidth onPress={() => setStep('code')} />
          <Text accessibilityRole="link" onPress={backToSignIn} style={[CanvasType.label, styles.link]}>
            Back to sign in
          </Text>
        </>
      ) : (
        <>
          <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
            Enter the code
          </Text>
          <Text style={[CanvasType.bodySmall, styles.muted]}>
            Enter the six-digit code if you received one at {email.trim()}.
          </Text>
          <CodeInput
            value={code}
            onChange={(value) => {
              setCode(value);
              setCodeError(undefined);
            }}
            error={codeError}
          />
          <Text style={[CanvasType.label, left > 0 ? styles.muted : styles.expired]} accessibilityLiveRegion="polite">
            {left > 0 ? `Time left: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Code expired. Resend a code.'}
          </Text>
          <Text accessibilityRole="button" onPress={busy ? undefined : () => void sendCode(true)} style={[CanvasType.label, styles.link]}>
            Resend code
          </Text>
          <Button label={busy ? 'Verifying…' : 'Verify'} fullWidth disabled={busy || left <= 0 || code.length !== 6} onPress={verify} />
          <Text accessibilityRole="link" onPress={() => setStep('email')} style={[CanvasType.bodySmall, styles.muted]}>
            Wrong email? Go back and edit it.
          </Text>
        </>
      )}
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
  expired: {
    color: CanvasColors.statusErrorText,
  },
  link: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
    alignSelf: 'flex-start',
  },
});
