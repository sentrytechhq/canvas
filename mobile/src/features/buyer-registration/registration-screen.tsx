import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Button,
  Checkbox,
  MobileNumberField,
  Notice,
  PasswordField,
  TextField,
  TopBar,
} from '@/components/canvas';
import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';

import {
  checkAll,
  checkField,
  DEMO_CODE,
  DEMO_TAKEN_EMAIL,
  EMPTY_REGISTRATION,
  formatDate,
  formatMobile,
  MESSAGES,
  type RegistrationErrors,
  type RegistrationField,
  type RegistrationValues,
} from './form';
import { LegalSheet, type LegalSheetKind } from './legal-sheet';

/** Fake timings so the Submitting and Code sent states can be seen. No request is sent. */
const SUBMIT_DELAY_MS = 1500;
const CODE_SENT_DELAY_MS = 2500;

type Phase = 'editing' | 'submitting' | 'codeSent';

/**
 * SCR-B-01 Buyer registration (B1.1). Frontend sample: no API calls.
 * States: Default, Populated, Field errors, Email already registered,
 * Consent not ticked, Passwords do not match, Under 18, Submitting,
 * Code sent, Terms sheet, Privacy sheet.
 */
export function RegistrationScreen() {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<RegistrationValues>(EMPTY_REGISTRATION);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [phase, setPhase] = useState<Phase>('editing');
  const [sheet, setSheet] = useState<LegalSheetKind | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const emailRef = useRef<TextInputInstance>(null);
  const mobileRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const busy = phase !== 'editing';

  function setValue<K extends RegistrationField>(field: K, value: RegistrationValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  /** A field is checked when it loses focus (Form Controls note). Empty untouched fields stay quiet. */
  function checkOnBlur(field: RegistrationField) {
    const value = values[field];
    if (value === '' && !errors[field]) return;
    setErrors((current) => ({ ...current, [field]: checkField(field, values) }));
  }

  function goToSignIn() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/sign-in');
    }
  }

  function onCreateAccount() {
    const found = checkAll(values);
    if (!found.email && values.email.trim().toLowerCase() === DEMO_TAKEN_EMAIL) {
      found.email = MESSAGES.emailTaken;
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setPhase('submitting');
    timers.current.push(
      setTimeout(() => {
        setPhase('codeSent');
        timers.current.push(
          setTimeout(() => {
            setPhase('editing');
            router.push({
              pathname: '/verify-code',
              params: { purpose: 'register', email: values.email.trim() },
            });
          }, CODE_SENT_DELAY_MS),
        );
      }, SUBMIT_DELAY_MS),
    );
  }

  const fieldProps = (field: RegistrationField) => ({
    error: errors[field],
    disabled: busy,
    onBlur: () => checkOnBlur(field),
  });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title="Create a buyer account" onBack={busy ? undefined : goToSignIn} />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.body, { paddingBottom: 32 + insets.bottom }]}
          keyboardShouldPersistTaps="handled">
          <View style={styles.intro}>
            <Text style={[CanvasType.heading, styles.heading]} accessibilityRole="header">
              Create your account
            </Text>
            <Text style={[CanvasType.bodySmall, styles.subline]}>
              Buy construction materials from local suppliers.
            </Text>
          </View>

          <View style={styles.fields}>
            <TextField
              label="Full name"
              placeholder="Juan dela Cruz"
              value={values.fullName}
              onChangeText={(text) => setValue('fullName', text)}
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              {...fieldProps('fullName')}
            />
            <TextField
              ref={emailRef}
              label="Email"
              placeholder="name@email.com"
              value={values.email}
              onChangeText={(text) => setValue('email', text)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              onSubmitEditing={() => mobileRef.current?.focus()}
              errorAction={errors.email === MESSAGES.emailTaken ? { label: 'Sign in instead.', onPress: goToSignIn } : undefined}
              {...fieldProps('email')}
            />
            <MobileNumberField
              ref={mobileRef}
              label="Mobile number"
              placeholder="000 000 0000"
              value={values.mobile}
              onChangeText={(text) => setValue('mobile', formatMobile(text))}
              maxLength={12}
              {...fieldProps('mobile')}
            />
            <TextField
              ref={dateRef}
              label="Date of birth"
              placeholder="MM/DD/YYYY"
              value={values.dateOfBirth}
              onChangeText={(text) => setValue('dateOfBirth', formatDate(text))}
              keyboardType="number-pad"
              maxLength={10}
              {...fieldProps('dateOfBirth')}
            />
            <PasswordField
              ref={passwordRef}
              label="Password"
              placeholder="Create a password"
              value={values.password}
              onChangeText={(text) => setValue('password', text)}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
              onSubmitEditing={() => confirmRef.current?.focus()}
              {...fieldProps('password')}
            />
            <PasswordField
              ref={confirmRef}
              label="Confirm password"
              placeholder="Type it again"
              value={values.confirmPassword}
              onChangeText={(text) => setValue('confirmPassword', text)}
              autoComplete="new-password"
              textContentType="newPassword"
              {...fieldProps('confirmPassword')}
            />
            <Checkbox
              checked={values.consent}
              disabled={busy}
              onChange={(checked) => {
                setValue('consent', checked);
                if (checked) setErrors((current) => ({ ...current, consent: undefined }));
              }}
              error={errors.consent}
              accessibilityLabel="I agree to the Terms and Conditions and have read the Privacy Policy"
              label={
                <>
                  I agree to the{' '}
                  <Text accessibilityRole="link" style={styles.inlineLink} onPress={() => setSheet('terms')}>
                    Terms and Conditions
                  </Text>{' '}
                  and have read the{' '}
                  <Text accessibilityRole="link" style={styles.inlineLink} onPress={() => setSheet('privacy')}>
                    Privacy Policy
                  </Text>
                </>
              }
            />
          </View>

          <Button
            label={busy ? 'Creating account…' : 'Create account'}
            fullWidth
            disabled={busy}
            onPress={onCreateAccount}
            style={styles.submit}
          />

          <Text style={[CanvasType.bodySmall, styles.footer]}>
            Already have an account?{'  '}
            <Text accessibilityRole="link" style={styles.footerLink} onPress={busy ? undefined : goToSignIn}>
              Sign in
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>

      {phase === 'codeSent' ? (
        <View style={[styles.noticeWrap, { top: insets.top + 8 }]} pointerEvents="none">
          <Notice
            title="Canvas"
            message={`We sent a 6-digit code to ${values.email.trim()}. It expires in 5 minutes.`}
            testLabel="Simulated code (no email sent)"
            testValue={DEMO_CODE}
          />
        </View>
      ) : null}

      <LegalSheet kind={sheet} onClose={() => setSheet(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  flex: {
    flex: 1,
  },
  body: {
    paddingTop: 24,
    paddingHorizontal: CanvasSize.screenGutter,
  },
  intro: {
    gap: 4,
    marginBottom: 24,
  },
  heading: {
    color: CanvasColors.textPrimary,
  },
  subline: {
    color: CanvasColors.textSecondary,
  },
  fields: {
    gap: 16,
  },
  inlineLink: {
    fontWeight: '700',
  },
  submit: {
    marginTop: 16,
  },
  footer: {
    marginTop: 16,
    color: CanvasColors.textSecondary,
  },
  footerLink: {
    color: CanvasColors.textLink,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  noticeWrap: {
    position: 'absolute',
    left: CanvasSize.screenGutter,
    right: CanvasSize.screenGutter,
  },
});
