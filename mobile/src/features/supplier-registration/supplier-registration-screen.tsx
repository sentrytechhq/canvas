import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Button,
  Checkbox,
  DemoStatePicker,
  FileUpload,
  MobileNumberField,
  Notice,
  PasswordField,
  SelectField,
  TextField,
  TopBar,
} from '@/components/canvas';
import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';
import {
  DEMO_CODE,
  DEMO_TAKEN_EMAIL,
  LegalSheet,
  MESSAGES,
  checkField,
  formatDate,
  formatMobile,
  type LegalSheetKind,
  type RegistrationValues,
} from '@/features/buyer-registration';

type Values = {
  email: string;
  mobile: string;
  dateOfBirth: string;
  storeName: string;
  password: string;
  confirmPassword: string;
  documentType: string | null;
  documents: string[];
  expiry: string;
  consent: boolean;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = {
  email: '',
  mobile: '',
  dateOfBirth: '',
  storeName: '',
  password: '',
  confirmPassword: '',
  documentType: null,
  documents: [],
  expiry: '',
  consent: false,
};

const DOCUMENT_TYPES = ["Mayor's Permit", 'DTI Registration', 'SEC Registration'] as const;

/** Error texts. Figma texts for these frames were not readable (spec gap 1); wording follows B1.1. */
const TEXT = {
  emailTaken: 'This email already has an account.',
  mobileTaken: 'This mobile number already has an account.',
  storeName: 'Enter your store name.',
  storeTaken: 'This store name is already used. Try another name.',
  documentType: 'Choose a document type.',
  document: 'Upload your business document.',
  fileType: 'This file type is not accepted. Upload a PDF, PNG or JPEG file.',
  expiry: 'Enter the expiry date as MM/DD/YYYY.',
  expiryPast: 'This permit has expired. Upload a current permit.',
  consent: 'Please tick the agreement to continue',
} as const;

type StateKey = 'live' | 'field-errors' | 'password-errors' | 'terms' | 'file-type' | 'under-18';

const STATES = [
  { key: 'live', label: 'Live demo' },
  { key: 'field-errors', label: 'Field errors' },
  { key: 'password-errors', label: 'Password errors' },
  { key: 'terms', label: 'Terms not ticked' },
  { key: 'file-type', label: 'Wrong file type' },
  { key: 'under-18', label: 'Under 18' },
] as const;

const UPLOAD_MS = 1500;
const SUBMIT_MS = 1500;
const CODE_SENT_MS = 2500;

function parseDate(value: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2]));
  return d.getMonth() === Number(m[1]) - 1 ? d : null;
}

function check(field: Field, v: Values): string | undefined {
  const asBuyer = { ...v, fullName: 'x', consent: v.consent } as unknown as RegistrationValues;
  switch (field) {
    case 'email':
    case 'mobile':
    case 'dateOfBirth':
    case 'password':
    case 'confirmPassword':
      return checkField(field, asBuyer);
    case 'storeName':
      return v.storeName.trim() ? undefined : TEXT.storeName;
    case 'documentType':
      return v.documentType ? undefined : TEXT.documentType;
    case 'documents':
      return v.documents.length ? undefined : TEXT.document;
    case 'expiry': {
      const d = parseDate(v.expiry);
      if (!d) return TEXT.expiry;
      return d < new Date() ? TEXT.expiryPast : undefined;
    }
    case 'consent':
      return v.consent ? undefined : TEXT.consent;
  }
}

const ORDER: Field[] = ['email', 'mobile', 'dateOfBirth', 'storeName', 'password', 'confirmPassword', 'documentType', 'documents', 'expiry', 'consent'];

/**
 * SCR-S-01 Supplier registration (S1.1). Frames: Default 2513:22134, Field errors 2513:22159,
 * Password errors 2747:41575, Terms not ticked 2513:22185, Wrong file type 2513:22214, Upload in
 * progress 2513:22239, Submitting 2513:22264, Under 18 2788:1218, Code sent 2729:5315, Supplier
 * Terms sheet 2874:12391, Privacy sheet 2874:12442. Then SCR-C-02 code and SCR-S-13 welcome.
 * Frontend only: demo email taken@email.com shows the taken state; nothing is uploaded.
 */
export function SupplierRegistrationScreen() {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [demo, setDemo] = useState<StateKey>('live');
  const [uploading, setUploading] = useState(false);
  const [phase, setPhase] = useState<'editing' | 'submitting' | 'codeSent'>('editing');
  const [sheet, setSheet] = useState<LegalSheetKind | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const busy = phase !== 'editing';
  const set = <K extends Field>(field: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  function chooseDemo(key: StateKey) {
    setDemo(key);
    const filled: Values = {
      email: 'name@business.com',
      mobile: '917 123 4567',
      dateOfBirth: '01/15/1990',
      storeName: 'ABC Hardware Store',
      password: 'Canvas2026',
      confirmPassword: 'Canvas2026',
      documentType: "Mayor's Permit",
      documents: ['permit-1.jpg'],
      expiry: '01/03/2027',
      consent: true,
    };
    if (key === 'live') {
      setValues(EMPTY);
      setErrors({});
    } else if (key === 'field-errors') {
      setValues({ ...filled, email: DEMO_TAKEN_EMAIL, storeName: 'BuildMart Supply', expiry: '01/03/2025' });
      setErrors({ email: TEXT.emailTaken, mobile: TEXT.mobileTaken, storeName: TEXT.storeTaken, expiry: TEXT.expiryPast });
    } else if (key === 'password-errors') {
      setValues({ ...filled, password: 'short', confirmPassword: 'shorter' });
      setErrors({ password: MESSAGES.passwordRule, confirmPassword: MESSAGES.passwordMismatch });
    } else if (key === 'terms') {
      setValues({ ...filled, consent: false });
      setErrors({ consent: TEXT.consent });
    } else if (key === 'file-type') {
      setValues({ ...filled, documents: [] });
      setErrors({ documents: TEXT.fileType });
    } else {
      setValues({ ...filled, dateOfBirth: '03/10/2012' });
      setErrors({ dateOfBirth: MESSAGES.under18 });
    }
  }

  function upload(files: string[]) {
    if (files.length > values.documents.length && demo === 'file-type') {
      setErrors((e) => ({ ...e, documents: TEXT.fileType }));
      return;
    }
    set('documents', files);
    if (files.length > values.documents.length) {
      setUploading(true);
      timers.current.push(setTimeout(() => setUploading(false), UPLOAD_MS));
    }
  }

  function submit() {
    const found: Errors = {};
    ORDER.forEach((f) => {
      const message = check(f, values);
      if (message) found[f] = message;
    });
    if (!found.email && values.email.trim().toLowerCase() === DEMO_TAKEN_EMAIL) found.email = TEXT.emailTaken;
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setPhase('submitting');
    timers.current.push(
      setTimeout(() => {
        setPhase('codeSent');
        timers.current.push(
          setTimeout(() => {
            setPhase('editing');
            router.push({ pathname: '/verify-code', params: { purpose: 'register-supplier', role: 'seller', email: values.email.trim() } });
          }, CODE_SENT_MS),
        );
      }, SUBMIT_MS),
    );
  }

  const back = () => (router.canGoBack() ? router.back() : router.replace('/sign-in'));
  const common = (f: Field) => ({ error: errors[f], disabled: busy });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title="Create a seller account" onBack={busy ? undefined : back} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.flex} contentContainerStyle={[styles.body, { paddingBottom: 32 + insets.bottom }]} keyboardShouldPersistTaps="handled">
          <DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />
          <View style={styles.intro}>
            <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
              Tell us about your business
            </Text>
            <Text style={[CanvasType.bodySmall, styles.muted]}>Your documents are stored with your application.</Text>
          </View>

          <View style={styles.fields}>
            <TextField
              label="Business email"
              placeholder="name@business.com"
              value={values.email}
              onChangeText={(t) => set('email', t)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              {...common('email')}
            />
            <MobileNumberField
              label="Mobile number"
              placeholder="000 000 0000"
              value={values.mobile}
              onChangeText={(t) => set('mobile', formatMobile(t))}
              maxLength={12}
              {...common('mobile')}
            />
            <TextField
              label="Date of birth"
              placeholder="MM/DD/YYYY"
              value={values.dateOfBirth}
              onChangeText={(t) => set('dateOfBirth', formatDate(t))}
              keyboardType="number-pad"
              maxLength={10}
              {...common('dateOfBirth')}
            />
            <TextField label="Store name" placeholder="Your store name" value={values.storeName} onChangeText={(t) => set('storeName', t)} {...common('storeName')} />
            <PasswordField
              label="Password"
              placeholder="Create a password"
              value={values.password}
              onChangeText={(t) => set('password', t)}
              autoComplete="new-password"
              {...common('password')}
            />
            <PasswordField
              label="Confirm password"
              placeholder="Type it again"
              value={values.confirmPassword}
              onChangeText={(t) => set('confirmPassword', t)}
              autoComplete="new-password"
              {...common('confirmPassword')}
            />
            <SelectField
              label="Document type"
              placeholder="Select a document type"
              options={DOCUMENT_TYPES}
              value={values.documentType}
              onChange={(v) => set('documentType', v)}
              error={errors.documentType}
              disabled={busy}
            />
            <FileUpload
              label="Business document"
              hint="Tap to upload a photo or file"
              helper={uploading ? `Uploading ${values.documents[values.documents.length - 1]}… Submit waits until it is done.` : "Mayor's Permit, DTI or SEC · PDF, PNG or JPEG"}
              files={values.documents}
              onChange={upload}
              sampleName="permit"
              error={errors.documents}
            />
            <Text style={[CanvasType.helper, styles.muted]}>Only you and authorized Canvas team members can see your permit.</Text>
            <TextField
              label="Document expiry date"
              placeholder="MM/DD/YYYY"
              value={values.expiry}
              onChangeText={(t) => set('expiry', formatDate(t))}
              keyboardType="number-pad"
              maxLength={10}
              {...common('expiry')}
            />
            <Checkbox
              checked={values.consent}
              disabled={busy}
              onChange={(c) => set('consent', c)}
              error={errors.consent}
              accessibilityLabel="I agree to the Supplier Terms and Conditions and have read the Privacy Policy"
              label={
                <>
                  I agree to the{' '}
                  <Text accessibilityRole="link" style={styles.inlineLink} onPress={() => setSheet('terms')}>
                    Supplier Terms and Conditions
                  </Text>{' '}
                  and have read the{' '}
                  <Text accessibilityRole="link" style={styles.inlineLink} onPress={() => setSheet('privacy')}>
                    Privacy Policy
                  </Text>
                </>
              }
            />
            <Text style={[CanvasType.helper, styles.muted]}>
              By agreeing you confirm you are responsible for the accuracy of your listings, prices and stock. Your acceptance is
              recorded with the date and time.
            </Text>
          </View>

          <Button
            label={busy ? 'Submitting application' : 'Submit application'}
            fullWidth
            disabled={busy || uploading}
            onPress={submit}
            style={styles.submit}
          />
          <Text style={[CanvasType.bodySmall, styles.muted, styles.footer]}>
            Already have an account?{'  '}
            <Text accessibilityRole="link" style={styles.footerLink} onPress={busy ? undefined : back}>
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
      <LegalSheet kind={sheet} supplier onClose={() => setSheet(null)} />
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
    paddingTop: 16,
    paddingHorizontal: CanvasSize.screenGutter,
    gap: 16,
  },
  intro: {
    gap: 4,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  fields: {
    gap: 16,
  },
  inlineLink: {
    fontWeight: '700',
  },
  submit: {
    marginTop: 8,
  },
  footer: {
    marginTop: 0,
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
