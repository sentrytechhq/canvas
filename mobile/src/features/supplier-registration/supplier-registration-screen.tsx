import { KeyboardFrame, KeyboardScrollView } from '@/components/canvas/keyboard-layout';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Button,
  Banner,
  FieldError,
  Icon,
  Checkbox,
  MobileNumberField,
  DateOfBirthField,
  PasswordField,
  SelectField,
  TextField,
  TopBar,
} from '@/components/canvas';
import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';
import {
  checkField,
  formatDate,
  formatMobile,
  type RegistrationValues,
} from '@/features/buyer-registration';
import { SUPPLIER_AGREEMENT_VERSION } from '@/features/legal/supplier-agreement';
import { buyerAgreements, errorMessage, isoDate, request, setChallenge, type Challenge } from '@/utils/canvas-api';
import { selectCanvasFile } from '@/utils/canvas-files';
import { ConsentCheckbox, LegalSheet, type LegalSheetKind } from '@/features/legal';
import { permitFileError } from './permit-file';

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
  document: 'Upload your business permit to continue.',
  fileType: 'This file type is not accepted. Upload a PDF, PNG or JPEG file.',
  expiry: 'Enter the expiry date as MM/DD/YYYY.',
  expiryPast: 'This permit has expired. Upload a current permit.',
  consent: 'Please click the agreement to continue',
} as const;

function parseDate(value: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2]));
  return d.getFullYear() === Number(m[3]) && d.getMonth() === Number(m[1]) - 1 && d.getDate() === Number(m[2]) ? d : null;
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
      const today = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
      return isoDate(v.expiry) < today ? TEXT.expiryPast : undefined;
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
 */
export function SupplierRegistrationScreen() {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<'editing' | 'submitting'>('editing');
  const [sheet, setSheet] = useState<LegalSheetKind | null>(null);
  const [supplierConsent, setSupplierConsent] = useState(false);
  const [acceptedDocs, setAcceptedDocs] = useState({terms: false, privacy: false});
  const [reviewed, setReviewed] = useState(false);
  const [failure, setFailure] = useState<string>();
  const selectedFile = useRef<{name: string; bytes: ArrayBuffer} | undefined>(undefined);
  const attempt = useRef<{attemptId: string; capability: string; uploaded: boolean; expiresAt: number} | undefined>(undefined);
  const running = useRef(false);
  const touched = useRef(new Set<Field>());
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [permitY, setPermitY] = useState(0);
  const [fieldsY, setFieldsY] = useState(0);
  const [permitStatus, setPermitStatus] = useState<'selected' | 'uploading' | 'uploaded'>('selected');

  const busy = phase !== 'editing';
  const set = <K extends Field>(field: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: field === 'email' || touched.current.has(field) ? check(field, {...values, [field]: value}) : undefined }));
  };

  async function pickPermit() {
    if (running.current) return;
    running.current = true;
    setPhase('submitting');
    setFailure(undefined);
    try {
      const file = await selectCanvasFile('permit');
      if (file) {
        const invalid = permitFileError(file.bytes);
        if (invalid) {
          setErrors(previous => ({...previous, documents: invalid}));
          return;
        }
        selectedFile.current = file;
        attempt.current = undefined;
        setPermitStatus('selected');
        set('documents', [file.name]);
      }
    } catch (error) {
      setErrors(previous => ({...previous, documents: errorMessage(error)}));
    } finally {
      running.current = false;
      setPhase('editing');
    }
  }

  function removePermit() {
    if (running.current) return;
    selectedFile.current = undefined;
    attempt.current = undefined;
    setPermitStatus('selected');
    set('documents', []);
    setErrors(previous => ({...previous, documents: TEXT.document}));
    setFailure(undefined);
  }

  async function submit() {
    if (running.current) return;
    const found: Errors = {};
    ORDER.forEach(field => touched.current.add(field));
    ORDER.forEach(field => {
      const message = check(field, values);
      if (message) found[field] = message;
    });
    if (!supplierConsent) found.consent = 'Accept the Supplier agreement to continue.';
    if (!selectedFile.current) found.documents = TEXT.document;
    setErrors(found);
    if (Object.keys(found).length || !selectedFile.current || !reviewed) {
      if (found.email || found.mobile) scrollRef.current?.scrollTo({y: fieldsY, animated: true});
      else if (found.documents) scrollRef.current?.scrollTo({y: fieldsY + permitY, animated: true});
      return;
    }
    running.current = true;
    setPhase('submitting');
    setFailure(undefined);
    try {
      if (!attempt.current || attempt.current.expiresAt <= Date.now()) {
        const staged = await request<{attemptId: string; capability: string}>('/auth/suppliers/registration-attempts', 'POST', {
          acceptances: [...buyerAgreements, {documentType: 'supplier_terms', version: SUPPLIER_AGREEMENT_VERSION}],
        });
        attempt.current = {...staged, uploaded: false, expiresAt: Date.now() + 55 * 60000};
      }
      const staged = attempt.current;
      if (!staged.uploaded) {
        setPermitStatus('uploading');
        const status = await request<{uploaded: boolean}>('/auth/suppliers/registration-attempts/' + staged.attemptId,
          'GET', undefined, undefined, {'Registration-Capability': staged.capability});
        if (!status.uploaded) {
          await request('/auth/suppliers/registration-attempts/' + staged.attemptId + '/permit', 'POST',
            selectedFile.current.bytes, undefined, {'Registration-Capability': staged.capability});
        }
        staged.uploaded = true;
      }
      setPermitStatus('uploaded');
      const challenge = await request<Challenge>('/auth/suppliers/register', 'POST', {
        attemptId: staged.attemptId, capability: staged.capability,
        email: values.email.trim(), mobile: '+63' + values.mobile.replace(/\D/g, ''),
        dateOfBirth: isoDate(values.dateOfBirth), storeName: values.storeName.trim(),
        password: values.password, passwordConfirmation: values.confirmPassword, expiryDate: isoDate(values.expiry),
      });
      if (challenge.delivery !== 'sent' || !challenge.challengeId) throw new Error('Missing challenge');
      setChallenge({challenge, role: 'supplier', remember: false});
      setValues(previous => ({...previous, password: '', confirmPassword: ''}));
      router.push({pathname: '/verify-code', params: {purpose: 'register-supplier', role: 'seller', email: values.email.trim()}});
    } catch (error) {
      setFailure(errorMessage(error));
      if (!attempt.current?.uploaded) {
        setPermitStatus('selected');
        setErrors(previous => ({...previous, documents: errorMessage(error)}));
        scrollRef.current?.scrollTo({y: fieldsY + permitY, animated: true});
      } else {
        scrollRef.current?.scrollToEnd({animated: true});
      }
    } finally {
      running.current = false;
      setPhase('editing');
    }
  }

  const back = () => (router.canGoBack() ? router.back() : router.replace('/sign-in'));
  const common = (f: Field) => ({ error: errors[f], disabled: busy });
  function changeGeneralConsent(checked: boolean) {
    if (checked) setSheet(!acceptedDocs.terms ? 'terms' : 'privacy');
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title="Apply to sell on Canvas" onBack={busy ? undefined : back} />
      <KeyboardFrame style={styles.flex}>
        <KeyboardScrollView ref={scrollRef} style={styles.flex} contentContainerStyle={[styles.body, { paddingBottom: 32 + insets.bottom }]} keyboardShouldPersistTaps="handled">
          <View style={styles.intro}>
            <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
              {reviewed ? 'Tell us about your business' : 'Before you get started'}
            </Text>
            <Text style={[CanvasType.bodySmall, styles.muted]}>
              {reviewed ? 'Your documents are stored with your application.' : 'Please open each document below and scroll until you finish reading.'}
            </Text>
          </View>

          {!reviewed ? <>
            <Button label="Read Terms and Conditions" onPress={() => setSheet('terms')} />
            <Button label="Read Privacy Notice" onPress={() => setSheet('privacy')} />
            <Button label="Read Supplier agreement" onPress={() => setSheet('supplier_terms')} />
            <ConsentCheckbox checked={values.consent} onChange={changeGeneralConsent} onOpen={setSheet} />
            <Checkbox checked={supplierConsent} onChange={checked => {
              if (checked) setSheet('supplier_terms');
            }} label="I agree to the Supplier development agreement" />
            <Button label="Continue to registration" disabled={!values.consent || !supplierConsent} onPress={() => setReviewed(true)} />
          </> : <>
          <View style={styles.fields} onLayout={event => setFieldsY(event.nativeEvent.layout.y)}>
            <TextField
              label="Business email"
              placeholder="name@business.com"
              value={values.email}
              onChangeText={(t) => set('email', t)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              onBlur={() => {
                touched.current.add('email');
                setErrors(previous => ({...previous, email: check('email', values)}));
              }}
              {...common('email')}
            />
            <MobileNumberField
              label="Mobile number"
              placeholder="912 345 6789"
              value={values.mobile}
              onChangeText={(t) => set('mobile', formatMobile(t))}
              maxLength={12}
              onBlur={() => {
                touched.current.add('mobile');
                setErrors(previous => ({...previous, mobile: check('mobile', values)}));
              }}
              {...common('mobile')}
            />
            <DateOfBirthField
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
            <View onLayout={event => setPermitY(event.nativeEvent.layout.y)} style={{gap: 8}}>
              <Text style={[CanvasType.label, styles.text]}>Business Document</Text>
              {!values.documents[0] ? <Text style={[CanvasType.helper, styles.muted]}>Required · PDF, PNG or JPEG · Maximum 10 MB</Text> : null}
              {values.documents[0] ? <>
                <Text style={[CanvasType.bodySmall, styles.text]}>{values.documents[0]}</Text>
                {permitStatus !== 'selected' ? <Text accessibilityLiveRegion="polite" style={[CanvasType.helper, styles.muted]}>
                  {permitStatus === 'uploaded' ? 'Uploaded successfully.' : 'Uploading document…'}
                </Text> : null}
                <Button label="Replace file" type="secondary" disabled={busy} onPress={() => void pickPermit()} />
                <Button label="Remove file" type="tertiary" disabled={busy} onPress={removePermit} />
              </> : <Pressable
                accessibilityRole="button"
                accessibilityLabel="Business document, required. Tap to upload a photo or file."
                accessibilityState={{disabled: busy}}
                disabled={busy}
                onPress={() => void pickPermit()}
                style={({pressed}) => [styles.uploadBox, errors.documents ? styles.uploadBoxError : null, (pressed || busy) && styles.uploadBoxMuted]}>
                <Icon name="upload" size={24} color={CanvasColors.textPrimary} />
                <Text style={[CanvasType.label, styles.text]}>Tap to upload a photo or file</Text>
                <Text style={[CanvasType.helper, styles.muted]}>Mayor&apos;s Permit, DTI or SEC</Text>
              </Pressable>}
              <FieldError message={errors.documents} />
            </View>
            <Text style={[CanvasType.helper, styles.muted]}>Only you and authorized Canvas team members can see your permit.</Text>
            <DateOfBirthField
              datePurpose="expiry"
              label="Document expiry date"
              placeholder="MM/DD/YYYY"
              value={values.expiry}
              onChangeText={(t) => set('expiry', formatDate(t))}
              keyboardType="number-pad"
              maxLength={10}
              {...common('expiry')}
            />
            <ConsentCheckbox
              checked={values.consent}
              disabled={busy}
              onChange={changeGeneralConsent}
              error={errors.consent}
              onOpen={setSheet}
            />
            <Text style={[CanvasType.helper, styles.muted]}>
              By agreeing you confirm you are responsible for the accuracy of your listings, prices and stock. Your acceptance is
              recorded with the date and time.
            </Text>
          </View>

          {failure && failure !== 'Check the submitted values.' ? <Banner tone="error" title={failure} /> : null}
          <Button
            label={busy ? 'Submitting application' : 'Submit application'}
            fullWidth
            disabled={busy}
            onPress={submit}
            style={styles.submit}
          />
          <Text style={[CanvasType.bodySmall, styles.muted, styles.footer]}>
            Already have an account?{'  '}
            <Text accessibilityRole="link" style={styles.footerLink} onPress={busy ? undefined : back}>
              Sign in
            </Text>
          </Text>
          </>}
        </KeyboardScrollView>
      </KeyboardFrame>

      <LegalSheet kind={sheet} supplier onClose={() => setSheet(null)} onAccept={kind => {
        if (kind === 'supplier_terms') { setSupplierConsent(true); return; }
        const next = {...acceptedDocs, [kind]: true};
        setAcceptedDocs(next);
        set('consent', next.terms && next.privacy);
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  uploadBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  uploadBoxError: {borderColor: CanvasColors.statusErrorBorder},
  uploadBoxMuted: {opacity: 0.7},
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
