import { activateSession, errorMessage, pendingChallenge, request, setChallenge } from '@/utils/canvas-api';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Button, CodeInput } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { AuthLayout } from './auth-layout';
import { type Role } from './sample';

const RESEND_WAIT_SECONDS = 60;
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
  const [wait, setWait] = useState(pendingChallenge ? RESEND_WAIT_SECONDS : 0);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const expired = !pendingChallenge;
  const limitReached = false;

  async function resend() {
    const pending = pendingChallenge;
    if (!pending || verifying || wait > 0) return;
    setVerifying(true);
    setError(undefined);
    try {
      const result = await request<{challengeId: string; delivery: string}>('/auth/challenges/' + pending.challenge.challengeId + '/resend', 'POST', {}, pending.challenge.accessToken);
      if (result.delivery !== 'sent' || !result.challengeId) throw new Error('Missing challenge');
      setChallenge({ ...pending, challenge: { ...pending.challenge, challengeId: result.challengeId } });
      setCode('');
      setWait(RESEND_WAIT_SECONDS);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setVerifying(false);
    }
  }

  async function verify() {
    const pending = pendingChallenge;
    if (!pending || verifying || code.length !== 6) return;
    setVerifying(true);
    setError(undefined);
    try {
      const result = await request<{verified: boolean}>('/auth/challenges/' + pending.challenge.challengeId + '/verify', 'POST', {code}, pending.challenge.accessToken);
      if (!result.verified) throw new Error('Verification failed');
      await activateSession(pending.challenge, pending.role, pending.remember, pending.email);
      setChallenge(undefined);
      if (router.canDismiss()) router.dismissAll();
      if (params.purpose === 'register') router.replace('/welcome-buyer');
      else if (params.purpose === 'register-supplier') router.replace('/welcome-supplier');
      else router.replace(pending.role === 'supplier' ? '/dashboard' : '/home');
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setVerifying(false);
    }
  }

  const waitLabel = `Resend code in 0:${String(wait).padStart(2, '0')}`;

  return (
    <AuthLayout
      title={params.purpose === 'email-change' ? 'Verify your new email' : 'Verify your email'}
      onBack={() => router.back()}>
      <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
        Enter the code we sent
      </Text>
      <Text style={[CanvasType.bodySmall, styles.muted]}>
        {expired ? 'Start registration or sign in again to request a code.' : `We sent a 6-digit code to ${params.email || 'your email'}. It expires in 5 minutes.`}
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
        <Button label="Back to sign in" fullWidth onPress={() => router.replace('/sign-in')} />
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
