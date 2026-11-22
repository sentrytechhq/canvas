import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, ConfirmDialog, FieldError, Icon, Screen, SelectField, TextField, Toast, useToast } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';
import { addressNotice } from './address-store';

type Address = {address_id: string; street: string; barangay: string; city_municipality: string; province: string; address_details?: string | null};

const addressPath = '/buyer/addresses';
export function LiveAddressesScreen() {
  const {data, error, loading, reload, updateData} = useCanvasData<{items: Address[]}>(addressPath, {retainOnRefresh: true});
  const [selected, setSelected] = useState<Address>();
  const [deleting, setDeleting] = useState<Address>();
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string>();
  const deletingRef = useRef(false);
  const notice = addressNotice.useValue();
  const {message, show} = useToast();

  useEffect(() => {
    if (!notice || selected) return;
    show(notice);
    addressNotice.set(null);
  }, [notice, selected, show]);

  async function archive(address: Address) {
    if (deletingRef.current) return;
    deletingRef.current = true;
    setPending(true);
    setFailure(undefined);
    try {
      await authorized(addressPath + '/' + encodeURIComponent(address.address_id) + '/archive', 'POST');
      updateData(current => ({items: current.items.filter(item => item.address_id !== address.address_id)}));
      setDeleting(undefined);
      reload();
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      deletingRef.current = false;
      setPending(false);
    }
  }
  if (selected) return <LiveNewAddressScreen key={selected.address_id} address={selected} onDone={() => {setSelected(undefined); reload();}} />;
  return <Screen plain title="Saved addresses" onBack={() => router.back()} overlay={<Toast message={message} />}>
    <View style={styles.list}>
      <Pressable accessibilityRole="button" onPress={() => router.push('/address/new')}
        style={({pressed}) => [styles.row, styles.divider, pressed && styles.pressed]}>
        <View style={styles.plus}><Icon name="add" size={16} color={CanvasColors.textSecondary} /></View>
        <View style={styles.body}>
          <Text style={styles.label}>Add new</Text>
          <Text style={styles.muted}>Save your favorite places</Text>
        </View>
      </Pressable>
      {loading ? <Text style={styles.notice}>Loading addresses…</Text> : null}
      {error ? <View style={styles.notice}><FieldError message={error} /><Button label="Retry" type="secondary" onPress={reload} /></View> : null}
      {data?.items.length === 0 ? <Text style={styles.notice}>No saved addresses.</Text> : null}
      {data?.items.map(item => <View key={item.address_id} style={[styles.row, styles.divider]}>
        <Pressable accessibilityRole="button" accessibilityHint="Opens Edit address" onPress={() => setSelected(item)}
          style={({pressed}) => [styles.address, pressed && styles.pressed]}>
          <Icon name="location_on" size={20} color={CanvasColors.textSecondary} />
          <View style={styles.body}>
            <Text style={styles.label}>{item.street}</Text>
            <Text style={styles.muted} numberOfLines={1}>{[item.barangay, item.city_municipality, item.province].join(', ')}</Text>
            {item.address_details ? <Text style={styles.muted} numberOfLines={1}>{item.address_details}</Text> : null}
          </View>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={'Delete ' + item.street} style={styles.deleteButton}
          onPress={() => {setFailure(undefined); setDeleting(item);}}>
          <Icon name="delete" size={20} color={CanvasColors.textSecondary} />
        </Pressable>
      </View>)}
    </View>
    <ConfirmDialog visible={Boolean(deleting)} title="Delete saved address"
      message="Are you sure you want to delete this saved address?"
      cancelLabel="Go back" confirmLabel="Yes" destructive loading={pending}
      onCancel={() => setDeleting(undefined)} onConfirm={() => {if (deleting) void archive(deleting);}}>
      {failure ? <FieldError message={failure} /> : null}
    </ConfirmDialog>
  </Screen>;
}

export function LiveNewAddressScreen({ address, onDone }: {address?: Address; onDone?: () => void} = {}) {
  const [province, setProvince] = useState(address?.province ?? '');
  const [cityMunicipality, setCity] = useState(address?.city_municipality ?? '');
  const [barangay, setBarangay] = useState(address?.barangay ?? '');
  const [street, setStreet] = useState(address?.street ?? '');
  const [details, setDetails] = useState(address?.address_details ?? '');
  const [failure, setFailure] = useState<string>();
  const [saving, setSaving] = useState(false);
  const running = useRef(false);
  const provinces = useCanvasData<{items: string[]}>('/locations');
  const cities = useCanvasData<{items: string[]}>(province ? '/locations?province=' + encodeURIComponent(province) : null);
  const barangays = useCanvasData<{items: string[]}>(province && cityMunicipality
    ? '/locations?province=' + encodeURIComponent(province) + '&cityMunicipality=' + encodeURIComponent(cityMunicipality) : null);
  const lookupError = provinces.error || cities.error || barangays.error;
  const lookupCode = provinces.error ? provinces.errorCode : cities.error ? cities.errorCode : barangays.errorCode;
  const eligible = provinces.data?.items.includes(province) && cities.data?.items.includes(cityMunicipality) && barangays.data?.items.includes(barangay);
  async function save() {
    if (running.current) return;
    running.current = true;
    setSaving(true);
    setFailure(undefined);
    try {
      await authorized(address ? addressPath + '/' + encodeURIComponent(address.address_id) : addressPath, address ? 'PATCH' : 'POST', {
        province: province.trim(), cityMunicipality: cityMunicipality.trim(), barangay: barangay.trim(), street: street.trim(),
        addressDetails: details.trim(),
      });
      addressNotice.set('Address saved.');
      if (onDone) onDone();
      else router.dismissTo('/address');
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      running.current = false;
      setSaving(false);
    }
  }
  return <Screen title={address ? 'Edit address' : 'New address'} keyboardAware onBack={onDone ?? (() => router.back())}>
    {provinces.loading || cities.loading || barangays.loading ? <Text>Loading locations.</Text> : null}
    {lookupError ? <>
      <FieldError message={['AUTH_REQUIRED', 'INVALID_SESSION', 'VERIFICATION_REQUIRED'].includes(lookupCode ?? '') ? 'Your session has ended. Sign in again to load address locations.' : 'Address locations are currently unavailable. Please try again later.'} />
      {__DEV__ ? <Text accessibilityRole="alert">{lookupCode ?? 'REQUEST_FAILED'}: {lookupError}</Text> : null}
      <Button label="Retry locations" onPress={() => {provinces.reload(); cities.reload(); barangays.reload();}} />
    </> : null}
    <SelectField label="Province / region" value={province || null} options={provinces.data?.items ?? []} disabled={saving || !provinces.data}
      onChange={value => {setProvince(value ?? ''); setCity(''); setBarangay('');}} />
    <SelectField label="City or municipality" value={cityMunicipality || null} options={cities.data?.items ?? []} disabled={saving || !cities.data}
      onChange={value => {setCity(value ?? ''); setBarangay('');}} />
    <SelectField label="Barangay" value={barangay || null} options={barangays.data?.items ?? []} disabled={saving || !barangays.data}
      onChange={value => setBarangay(value ?? '')} />
    <TextField label="Street address" value={street} onChangeText={setStreet} disabled={saving} />
    <TextField label="Address details (optional)" placeholder="Floor, unit number" value={details} onChangeText={setDetails} maxLength={255} disabled={saving} />
    {failure ? <Text accessibilityRole="alert">{failure}</Text> : null}
    <Button label="Save address" disabled={saving || !eligible || !street.trim()} onPress={() => void save()} />
  </Screen>;
}

const styles = StyleSheet.create({
  list: {paddingHorizontal: 16},
  row: {flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 8},
  divider: {borderBottomWidth: 1, borderBottomColor: CanvasColors.borderSubtle},
  address: {flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44},
  body: {flex: 1, gap: 2},
  plus: {width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: CanvasColors.buttonDisabledFill},
  deleteButton: {width: 44, height: 44, alignItems: 'center', justifyContent: 'center'},
  label: {...CanvasType.label, color: CanvasColors.textPrimary},
  muted: {...CanvasType.helper, color: CanvasColors.textSecondary},
  pressed: {opacity: 0.6},
  notice: {marginVertical: 12},
});
