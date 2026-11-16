import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, CodeInput, Notice, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { DEMO_CODE, FAKE_DELAY_MS, type Role } from './sample';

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
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (step !== 'code' || left <= 0) return;
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [step, left]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function later(fn: () => void) {
    setBusy(true);
    timer.current = setTimeout(() => {
      setBusy(false);
      fn();
    }, FAKE_DELAY_MS);
  }

  function sendCode() {
    if (!EMAIL_PATTERN.test(email.trim())) {
      setEmailError('Enter a valid email address, like name@email.com');
      return;
    }
    setEmailError(undefined);
    later(() => setStep('sent'));
  }

  function verify() {
    later(() => {
      if (code !== DEMO_CODE || left <= 0) {
        setCode('');
        setCodeError('Code is incorrect or has expired. Try again or resend a code.');
        return;
      }
      router.push({ pathname: '/reset-password', params: { role: params.role ?? 'buyer' } });
    });
  }

  function resend() {
    setCode('');
    setCodeError(undefined);
    setLeft(CODE_LIFETIME_SECONDS);
  }

  const backToSignIn = () => (router.canGoBack() ? router.back() : router.replace('/sign-in'));

  return (
    <AuthLayout title="Forgot password" onBack={step === 'code' ? () => setStep('email') : backToSignIn}>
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
          <Button label={busy ? 'Sending…' : 'Send code to email'} fullWidth disabled={busy || !email} onPress={sendCode} />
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
            If this email has an account, a code was sent to it. Check your inbox. It expires in 5 minutes.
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
            We sent a 6-digit code to {email.trim()}. Check your inbox.
          </Text>
          <CodeInput
            value={code}
            onChange={(value) => {
              setCode(value);
              setCodeError(undefined);
            }}
            error={codeError}
          />
          <Text style={[CanvasType.label, styles.muted]} accessibilityLiveRegion="polite">
            Time left: {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </Text>
          <Text accessibilityRole="button" onPress={resend} style={[CanvasType.label, styles.link]}>
            Resend code
          </Text>
          <Button label={busy ? 'Verifying…' : 'Verify'} fullWidth disabled={busy || code.length !== 6} onPress={verify} />
          <Text accessibilityRole="link" onPress={() => setStep('email')} style={[CanvasType.bodySmall, styles.muted]}>
            Wrong email? Go back and edit it.
          </Text>
          <Notice
            title="Test mode"
            message="No email is sent in this build."
            testLabel="Simulated code (no email sent)"
            testValue={DEMO_CODE}
          />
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
  link: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
    alignSelf: 'flex-start',
  },
});
