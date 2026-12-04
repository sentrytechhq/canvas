import { KeyboardFrame, KeyboardScrollView } from '@/components/canvas/keyboard-layout';
import { buyerAgreements, errorMessage, isoDate, request, setChallenge, type Challenge } from '@/utils/canvas-api';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Button,
  Banner,
  MobileNumberField,
  DateOfBirthField,
  PasswordField,
  TextField,
  TopBar,
} from '@/components/canvas';
import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';
import { ConsentCheckbox, LegalSheet, type LegalSheetKind } from '@/features/legal';

import {
  checkAll,
  MESSAGES,
  checkField,
  EMPTY_REGISTRATION,
  formatDate,
  formatMobile,
  type RegistrationErrors,
  type RegistrationField,
  type RegistrationValues,
} from './form';


type Phase = 'editing' | 'submitting';

export function RegistrationScreen() {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<RegistrationValues>(EMPTY_REGISTRATION);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [phase, setPhase] = useState<Phase>('editing');
  const [sheet, setSheet] = useState<LegalSheetKind | null>(null);
  const [acceptedDocs, setAcceptedDocs] = useState({terms: false, privacy: false});
  const [failure, setFailure] = useState<string>();

  const emailRef = useRef<TextInputInstance>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const mobileRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);


  const submitting = useRef(false);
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

  async function onCreateAccount() {
    if (submitting.current) return;
    const found = checkAll(values);
    setErrors(found);
    setFailure(undefined);
    if (Object.keys(found).length) {
      setFailure('Check the highlighted fields before creating your account.');
      requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
      return;
    }
    submitting.current = true;
    setPhase('submitting');
    try {
      const email = values.email.trim();
      const challenge = await request<Challenge>('/auth/buyers/register', 'POST', {
        fullName: values.fullName.trim(), email, mobile: '+63' + values.mobile.replace(/\D/g, ''),
        dateOfBirth: isoDate(values.dateOfBirth), password: values.password,
        passwordConfirmation: values.confirmPassword, acceptances: buyerAgreements,
      });
      if (challenge.delivery !== 'sent' || !challenge.challengeId) throw new Error('Missing challenge');
      setChallenge({ challenge, role: 'buyer', remember: false });
      router.push({ pathname: '/verify-code', params: { purpose: 'register', email } });
    } catch (error) {
      setFailure(errorMessage(error));
      requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
    } finally {
      submitting.current = false;
      setPhase('editing');
    }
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

      <KeyboardFrame style={styles.flex}>
        <KeyboardScrollView
          ref={scrollRef}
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
            <DateOfBirthField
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
            <ConsentCheckbox
              checked={values.consent}
              disabled={busy}
              onChange={(checked) => {
                if (checked) {
                  setSheet(!acceptedDocs.terms ? 'terms' : 'privacy');
                }
              }}
              error={errors.consent}
              onOpen={setSheet}
            />
          </View>

          {failure ? <View style={{ marginTop: 16 }}><Banner tone="error" title={failure} /></View> : null}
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
        </KeyboardScrollView>
      </KeyboardFrame>



      <LegalSheet kind={sheet} onClose={() => setSheet(null)} onAccept={kind => {
        if (kind === 'supplier_terms') return;
        const next = {...acceptedDocs, [kind]: true};
        setAcceptedDocs(next);
        setValue('consent', next.terms && next.privacy);
        if (next.terms && next.privacy) setErrors(current => ({...current, consent: undefined}));
      }} />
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
