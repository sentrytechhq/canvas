import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, CodeInput, DemoStatePicker, Notice } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { DEMO_CODE, FAKE_DELAY_MS, type Role } from './sample';

const RESEND_WAIT_SECONDS = 60;
const RESEND_LIMIT = 3;

const STATES = [
  { key: 'live', label: 'Live demo' },
  { key: 'expired', label: 'Code expired' },
  { key: 'limit', label: 'Resend limit reached' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

/**
 * SCR-C-02 OTP verification, shared by B1.2, S1.2 and the B1.1 registration flow.
 * States: Default (2513:13294), Code entered, Wrong code (2513:13326), Code expired (2513:13342),
 * Cooling down (2513:13358), Resend limit reached (2513:13374).
 * After Verify: buyer sign in -> /home, seller sign in -> /dashboard (navigation.md 1.3, gap G-01),
 * registration -> /welcome-buyer (supplier registration, S1.1 -> /welcome-supplier). History is cleared (replace, not push).
 * Email change (B1.5, S1.5) -> back to Account Settings with an "Email changed" notice.
 */
export function VerifyCodeScreen() {
  const params = useLocalSearchParams<{ purpose?: string; role?: Role; email?: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [demo, setDemo] = useState<StateKey>('live');
  const [wait, setWait] = useState(0);
  const [resends, setResends] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const expired = demo === 'expired';
  const limitReached = demo === 'limit' || resends >= RESEND_LIMIT;

  function chooseDemo(key: StateKey) {
    setDemo(key);
    setCode('');
    setError(key === 'expired' ? 'Code expired, send a new one' : undefined);
  }

  function resend() {
    setCode('');
    setError(undefined);
    setDemo('live');
    setResends((n) => n + 1);
    setWait(RESEND_WAIT_SECONDS);
  }

  function verify() {
    setVerifying(true);
    timer.current = setTimeout(() => {
      setVerifying(false);
      if (code !== DEMO_CODE) {
        setCode('');
        setError('Code is incorrect');
        return;
      }
      if (params.purpose === 'email-change') {
        // B1.5 / S1.5: back to Account Settings with a notice; the email is changed.
        const accountRoute = params.role === 'seller' ? '/seller-account' : '/account';
        router.dismissTo({ pathname: accountRoute, params: { notice: 'email-changed' } });
        return;
      }
      if (router.canDismiss()) router.dismissAll();
      if (params.purpose === 'register') router.replace('/welcome-buyer');
      else if (params.purpose === 'register-supplier') router.replace('/welcome-supplier');
      else if (params.role === 'seller') router.replace('/dashboard');
      else router.replace('/home');
    }, FAKE_DELAY_MS);
  }

  const waitLabel = `Resend code in 0:${String(wait).padStart(2, '0')}`;

  return (
    <AuthLayout
      title={params.purpose === 'email-change' ? 'Verify your new email' : 'Verify your email'}
      onBack={() => router.back()}
      header={<DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />}>
      <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
        Enter the code we sent
      </Text>
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        We sent a 6-digit code to {params.email || 'your email'}. Check your inbox. It expires in 5 minutes.
      </Text>

      <CodeInput
        value={code}
        onChange={(value) => {
          setCode(value);
          if (!expired) setError(undefined);
        }}
        error={limitReached ? 'Too many codes requested. Wait a while, then request a new code.' : error}
      />

      {limitReached ? null : wait > 0 ? (
        <Text style={[CanvasType.label, styles.muted]} accessibilityLiveRegion="polite">
          {waitLabel}
        </Text>
      ) : expired ? (
        <Button label="Resend code" fullWidth onPress={resend} />
      ) : (
        <Text accessibilityRole="button" onPress={resend} style={[CanvasType.label, styles.link]}>
          Resend code
        </Text>
      )}

      {expired ? null : (
        <Button
          label={verifying ? 'Verifying…' : 'Verify'}
          fullWidth
          disabled={code.length !== 6 || verifying || limitReached}
          onPress={verify}
        />
      )}

      <Text accessibilityRole="link" onPress={() => router.back()} style={[CanvasType.bodySmall, styles.muted]}>
        Wrong email? Go back and edit it.
      </Text>

      <Notice
        icon="mail"
        title="Test mode"
        message="No email is sent in this build."
        testLabel="Simulated code (no email sent)"
        testValue={DEMO_CODE}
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
  link: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
    alignSelf: 'flex-start',
  },
});
