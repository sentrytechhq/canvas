import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';
import { Button, Card, CodeInput, DateOfBirthField, FieldError, InfoRow, PasswordField, Screen, TextField } from '@/components/canvas';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { uploadCanvasFile, type UploadStage } from '@/utils/canvas-files';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { authorized, CanvasApiError, clearSession, errorMessage, isoDate, type AccountRole } from '@/utils/canvas-api';
import { checkField, EMPTY_REGISTRATION, formatDate } from '@/features/buyer-registration/form';

type Profile = {full_name?: string; mobile_number: string; email: string};

function nameError(value: string) {
  const name = value.trim();
  if (!name) return 'Enter your full name.';
  if (name.length < 2 || name.length > 100) return 'Use 2–100 characters for your full name.';
  if (!/^[\p{L} .'-]+$/u.test(name)) return 'Use letters, spaces, periods, apostrophes or hyphens only.';
  return undefined;
}

function mobileError(value: string) {
  if (!value.trim()) return 'Enter your mobile number.';
  const number = value.trim().replace(/[ -]/g, '');
  if (!/^(?:\+639\d{9}|09\d{9})$/.test(number)) return 'Enter 11 digits starting with 09, or +63 followed by 10 digits starting with 9.';
  return undefined;
}

function ProfileFields({profile, role}: {profile: Profile; role: AccountRole}) {
  const [fullName, setName] = useState(profile.full_name ?? '');
  const [mobile, setMobile] = useState(profile.mobile_number);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string>();
  const [touched, setTouched] = useState({fullName: false, mobile: false});
  const fullNameError = role === 'buyer' && touched.fullName ? nameError(fullName) : undefined;
  const numberError = touched.mobile ? mobileError(mobile) : undefined;
  async function save() {
    if (saving) return;
    setTouched({fullName: true, mobile: true});
    setFailure(undefined);
    if ((role === 'buyer' && nameError(fullName)) || mobileError(mobile)) return;
    setSaving(true);
    setFailure(undefined);
    try {
      await authorized('/' + role + '/profile', 'PATCH', role === 'buyer' ? {fullName: fullName.trim(), mobile: mobile.trim()} : {mobile: mobile.trim()});
      router.dismissTo({pathname:role === 'buyer' ? '/(buyer)/(tabs)/account' : '/(supplier)/(tabs)/seller-account',params:{notice:'profile-saved'}});
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setSaving(false);
    }
  }
  return <Card>
    {role === 'buyer' ? <TextField label="Full name" value={fullName} onChangeText={setName} onBlur={() => setTouched(previous => ({...previous, fullName: true}))} error={fullNameError} disabled={saving} /> : null}
    <TextField label="Mobile number" value={mobile} onChangeText={setMobile} onBlur={() => setTouched(previous => ({...previous, mobile: true}))} error={numberError} disabled={saving} keyboardType="phone-pad" />
    <InfoRow label="Email" value={profile.email} />
    <FieldError message={failure} />
    <Button label="Save profile" disabled={saving} onPress={() => void save()} />
  </Card>;
}

export function LiveProfileScreen({role}: {role: AccountRole}) {
  const result = useCanvasData<Profile>('/' + role + '/profile');
  return <Screen title="Manage my profile" onBack={() => router.back()}>
    {result.loading ? <Text>Loading profile…</Text> : result.error ? <><Text accessibilityRole="alert">{result.error}</Text><Button label="Retry" onPress={result.reload} /></> : null}
    {result.data ? <ProfileFields profile={result.data} role={role} /> : null}
    {result.data && role === 'supplier' ? <SupplierPermit /> : null}
    {result.data ? <CredentialFields role={role} purpose="email_change" /> : null}
  </Screen>;
}

export function LiveChangePassword({role}: {role: AccountRole}) {
  return <Screen title="Change password" onBack={() => router.back()}>
    <CredentialFields role={role} purpose="password_change" />
  </Screen>;
}

function CredentialFields({role, purpose}: {role: AccountRole; purpose: 'email_change' | 'password_change'}) {
  const [currentPassword, setCurrent] = useState('');
  const [newEmail, setEmail] = useState('');
  const [newPassword, setPassword] = useState('');
  const [passwordConfirmation, setConfirmation] = useState('');
  const [challengeId, setChallengeId] = useState<string>();
  const [code, setCode] = useState('');
  const [failure, setFailure] = useState<string>();
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const endpoint = '/account/changes/' + purpose;
  const emailChange = purpose === 'email_change';
  const [emailTouched, setEmailTouched] = useState(false);
  const [currentError, setCurrentError] = useState<string>();
  const [codeError, setCodeError] = useState<string>();
  const emailError = emailTouched ? checkField('email', {...EMPTY_REGISTRATION, email: newEmail}) : undefined;

  async function submit() {
    if (running.current) return;
    if (emailChange && !challengeId) {
      setEmailTouched(true);
      setCurrentError(currentPassword ? undefined : 'Enter your current password.');
      setFailure(undefined);
      if (!currentPassword || checkField('email', {...EMPTY_REGISTRATION, email: newEmail})) return;
    }
    setCurrentError(undefined);
    setCodeError(undefined);
    running.current = true;
    setBusy(true);
    setFailure(undefined);
    try {
      if (!challengeId) {
        const result = await authorized<{challengeId: string}>(endpoint, 'POST', {currentPassword, ...(emailChange ? {newEmail: newEmail.trim()} : {})});
        setChallengeId(result.challengeId);
        setCurrent('');
        return;
      }
      const {capability} = await authorized<{capability: string}>(endpoint + '/verify', 'POST', {challengeId, code});
      await authorized(endpoint + '/confirm', 'POST', {capability, ...(emailChange ? {} : {newPassword, passwordConfirmation})});
      await clearSession();
      router.replace({pathname: '/sign-in', params: {role: role === 'supplier' ? 'seller' : 'buyer'}});
    } catch (error) {
      if (emailChange && error instanceof CanvasApiError && error.code === 'INVALID_PASSWORD') setCurrentError(errorMessage(error));
      else if (emailChange && error instanceof CanvasApiError && error.code === 'INVALID_CODE') setCodeError(errorMessage(error));
      else setFailure(errorMessage(error));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return <Card title={emailChange ? 'Change email' : 'Verify your identity'}>
    {challengeId ? <>
      <Text>Enter the code from your email to confirm this change.</Text>
      <CodeInput value={code} onChange={value => {setCode(value); setCodeError(undefined);}} error={codeError} />
      <Button label="Request a new code" type="secondary" disabled={busy} onPress={() => {setChallengeId(undefined); setCode('');}} />
    </> : <>
      <PasswordField label="Current password" value={currentPassword} onChangeText={value => {setCurrent(value); setCurrentError(undefined);}} error={currentError} disabled={busy} />
      {emailChange ? <TextField label="New email" value={newEmail} onChangeText={setEmail} onBlur={() => setEmailTouched(true)} error={emailError} keyboardType="email-address" autoCapitalize="none" disabled={busy} /> : <>
        <PasswordField label="New password" value={newPassword} onChangeText={setPassword} disabled={busy} />
        <PasswordField label="Confirm new password" value={passwordConfirmation} onChangeText={setConfirmation} disabled={busy} />
      </>}
    </>}
    <FieldError message={failure} />
    <Button label={challengeId ? 'Verify and save' : 'Send verification code'} disabled={busy || (challengeId ? code.length !== 6 : !emailChange && (!currentPassword || !newPassword || newPassword !== passwordConfirmation))} onPress={() => void submit()} />
  </Card>;
}

function SupplierPermit() {
  const {data, loading, error, reload} = useCanvasData<{items: {permit_id: string; expiry_date: string; is_current: boolean}[]}>('/supplier/permits');
  const current = data?.items.find(permit => permit.is_current);
  const [expires, setExpires] = useState('');
  const [feedback, setFeedback] = useState<string>();
  const [stage, setStage] = useState<UploadStage | 'saving'>();
  const [savedName, setSavedName] = useState<string>();
  const [pendingFile, setPendingFile] = useState<{path: string; name: string}>();
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  async function replacePermit() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setFeedback(undefined);
    setSavedName(undefined);
    try {
      const file = pendingFile ?? await uploadCanvasFile('permit', setStage);
      if (!file) return;
      setPendingFile(file);
      setStage('saving');
      await authorized('/supplier/permits', 'POST', {path: file.path, expiryDate: isoDate(expires)});
      setPendingFile(undefined);
      setSavedName(file.name);
      setExpires('');
      reload();
    } catch (err) {
      setFeedback(errorMessage(err));
    } finally {
      setBusy(false);
      setStage(undefined);
      running.current = false;
    }
  }
  return <Card title="Business permit">
    {loading ? <Text>Loading permit.</Text> : error ? <><Text accessibilityRole="alert">{error}</Text><Button label="Retry permit" onPress={reload} /></> : null}
    {current ? <InfoRow label="Current permit expiry" value={current.expiry_date} /> : data ? <Text>No current permit recorded.</Text> : null}
    <DateOfBirthField datePurpose="expiry" label="New permit expiry date" placeholder="MM/DD/YYYY" value={expires} onChangeText={value => setExpires(formatDate(value))} keyboardType="number-pad" maxLength={10} disabled={busy} />
    <Button label={busy ? stage === 'saving' ? 'Saving permit...' : stage === 'uploading' ? 'Uploading permit...' : stage === 'reading' ? 'Reading file...' : 'Choosing file...' : pendingFile ? 'Retry saving permit' : 'Choose and submit replacement permit'} disabled={busy || !isoDate(expires)} onPress={() => void replacePermit()} />
    {pendingFile && !busy ? <Text style={[CanvasType.helper, {color: CanvasColors.textSecondary}]}>{pendingFile.name}: uploaded. Retry saving to apply it.</Text> : null}
    {savedName ? <Text accessibilityLiveRegion="polite" style={[CanvasType.helper, {color: CanvasColors.statusSuccessText}]}>{savedName}: business permit saved.</Text> : null}
    <FieldError message={feedback} />
  </Card>;
}
