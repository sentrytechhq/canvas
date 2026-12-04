import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ActionBar, Banner, Button, Card, Checkbox, EmptyState, Screen, SelectField, SkeletonCard, TextArea, TextField } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { availableCartItem, type CartResponse } from '@/features/cart/live-cart';
import { StepBar } from '@/features/cart/step-bar';
import { ProcessStatus } from '@/components/canvas/process-status';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';
import { addressText, buyerIdentity, liveCheckoutDraft, quoteRequest, type Address, type Buyer, type Group, type Quote } from './live-checkout-state';
import { deliveryAddressErrors, type CheckoutAddressFields } from './checkout-address';

type Form = CheckoutAddressFields;
export function ConnectedDeliveryScreen() {
  const {supplierId} = useLocalSearchParams<{supplierId?: string}>();
  const cart = useCanvasData<CartResponse>('/buyer/cart');
  const addresses = useCanvasData<{items: Address[]}>('/buyer/addresses');
  const profile = useCanvasData<Buyer>('/buyer/profile');
  const [chosen, setChosen] = useState<string>();
  const [form, setForm] = useState<Form>();
  const [landmark, setLandmark] = useState('');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [saveAddress, setSaveAddress] = useState(false);
  const [failure, setFailure] = useState<string>(), [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const running = useRef(false);
  const newlySaved = useRef<{key: string; address: Address} | undefined>(undefined);
  const saved = addresses.data?.items.find(item => item.address_id === chosen) ?? (chosen !== 'new' ? addresses.data?.items[0] : undefined);
  const values = form ?? saved ?? {street: '', barangay: '', city_municipality: '', province: ''};
  const provinces = useCanvasData<{items: string[]}>('/locations');
  const cities = useCanvasData<{items: string[]}>(values.province ? '/locations?province=' + encodeURIComponent(values.province) : null);
  const barangays = useCanvasData<{items: string[]}>(values.province && values.city_municipality ? '/locations?province=' + encodeURIComponent(values.province) + '&cityMunicipality=' + encodeURIComponent(values.city_municipality) : null);
  const groups = cart.data?.groups.filter(group => !supplierId || group.storeId === supplierId) ?? [];
  const previousDraft = liveCheckoutDraft.get();
  const canUsePreviousDraft = profile.data && previousDraft?.owner === buyerIdentity(profile.data);
  const addressComplete = !Object.keys(deliveryAddressErrors(values, true)).length;
  const choice = (group: CartResponse['groups'][number]) => {
    const reviewed = canUsePreviousDraft ? previousDraft?.request.find(item => item.storeId === group.storeId)?.fulfillment : undefined;
    const preferred = reviewed ?? group.fulfillment?.method;
    if (!group.offersDelivery || (group.offersPickup && (preferred === 'pickup' || !addressComplete || group.items.some(item => availableCartItem(item) && item.max_deliverable_qty !== undefined && item.quantity > item.max_deliverable_qty)))) return 'pickup';
    return 'delivery';
  };
  const hasDelivery = groups.some(group => choice(group) === 'delivery');
  const unavailable = groups.some(group => group.items.some(item => !availableCartItem(item)));
  function field(key: keyof Form, value: string) {setForm({...values, [key]: value, ...(key === 'province' ? {city_municipality: '', barangay: ''} : key === 'city_municipality' ? {barangay: ''} : {})}); setErrors(previous => ({...previous, [key]: ''}));}
  async function next() {
    if (running.current || !profile.data) return;
    running.current = true;setBusy(true);setFailure(undefined);
    try {
      const old = liveCheckoutDraft.get();
      if (old?.owner === buyerIdentity(profile.data) && old.pending) {router.push('/checkout/review');return;}
      const missing = deliveryAddressErrors(values, hasDelivery);
      setErrors(missing);
      if (Object.keys(missing).length) {
        setFailure('Complete the required delivery address fields before continuing.');
        return;
      }
      let address: Address | undefined = saved && !form ? saved : undefined;
      if (addressComplete && !address && saveAddress) {
        const body = {street: values.street.trim(), barangay: values.barangay, cityMunicipality: values.city_municipality, province: values.province};
        const key = buyerIdentity(profile.data) + JSON.stringify(body);
        address = newlySaved.current?.key === key ? newlySaved.current.address : await authorized<Address>('/buyer/addresses', 'POST', body);
        newlySaved.current = {key, address};
      }
      const request: Group[] = groups.map(group => ({storeId: group.storeId, fulfillment: choice(group), ...(choice(group) === 'delivery' ? address ? {addressId: address.address_id} : {deliveryAddress: {street: values.street.trim(), barangay: values.barangay, cityMunicipality: values.city_municipality, province: values.province}} : {}), items: group.items.filter(availableCartItem).map(item => ({productId: item.product_id, quantity: item.quantity})), notes: notes[group.storeId]?.trim() || undefined, landmark: choice(group) === 'delivery' ? landmark.trim() || undefined : undefined}));
      if (request.some(group => !group.items.length)) throw new Error('Remove empty supplier carts before continuing.');
      await Promise.all(request.filter(group => {
        const saved = groups.find(value => value.storeId === group.storeId)?.fulfillment;
        return saved?.method !== group.fulfillment || (saved?.address_id ?? undefined) !== group.addressId;
      }).map(group => authorized('/buyer/cart/fulfillment/' + group.storeId, 'PUT', {method: group.fulfillment, addressId: group.addressId})));
      const quoted = await authorized<Quote>('/buyer/checkout/quote', 'POST', {groups: quoteRequest(request)});
      liveCheckoutDraft.set({owner: buyerIdentity(profile.data), buyer: profile.data, address: addressComplete ? address ?? {...values, address_id: ''} : undefined, landmark: landmark.trim() || undefined, cartGroups: groups, request, quote: quoted});
      router.push('/checkout/review');
    } catch (error) {setFailure(error instanceof Error && !(error as {code?: string}).code ? error.message : errorMessage(error));}
    finally {running.current = false;setBusy(false);}
  }
  const overLimit = groups.some(group => choice(group) === 'delivery' && group.items.filter(availableCartItem).some(item => item.max_deliverable_qty !== undefined && item.quantity > item.max_deliverable_qty));
  const missingStock = groups.some(group => group.items.filter(availableCartItem).some(item => item.quantity > item.stock));
  return <Screen title="Checkout" keyboardAware onBack={() => {if (!busy) router.back();}} footer={groups.length ? <ActionBar><Button loading={busy} label={busy ? 'Checking delivery…' : 'Continue to review'} disabled={busy || overLimit || missingStock || !profile.data || groups.length > 20 || groups.some(group => !group.items.some(availableCartItem))} onPress={() => void next()} /></ActionBar> : undefined}>
    <StepBar current="Checkout" /><Text style={styles.title}>Delivery information</Text><Text style={styles.muted}>One address for all supplier orders.</Text>
    {busy ? <ProcessStatus message="Checking delivery options and current prices…" /> : null}
    {cart.loading || profile.loading ? <SkeletonCard /> : null}
    {cart.error || profile.error || addresses.error || failure ? <Banner tone="error" title={failure ?? cart.error ?? profile.error ?? addresses.error!}><Button label="Try again" type="secondary" onPress={() => {cart.reload(); profile.reload(); addresses.reload();}} /></Banner> : null}
    {cart.data && !groups.length ? <EmptyState icon="shopping_cart" title="Your cart is empty" message="Add products before checking out." actionLabel="Browse" onAction={() => router.navigate('/home')} /> : null}
    {unavailable ? <Banner tone="warning" title="Some items are no longer available" message="Unavailable items won’t be included in this checkout." /> : null}
    {profile.data ? <Card title="Recipient"><Text style={styles.text}>{profile.data.full_name} · {profile.data.mobile_number}</Text><Text style={styles.muted}>From your account. The supplier uses this to contact you.</Text></Card> : null}
    {groups.some(group => group.offersDelivery) ? <Card title="Delivery address">
      <SelectField label="Saved addresses" options={[...(addresses.data?.items.map((item, i) => (i + 1) + '. ' + addressText(item)) ?? []), 'New address']} value={saved && !form ? (addresses.data!.items.indexOf(saved) + 1) + '. ' + addressText(saved) : 'New address'} disabled={busy} onChange={value => {const item = addresses.data?.items[Number(value.split('.')[0]) - 1];setChosen(item?.address_id ?? 'new');setForm(undefined);setErrors({});}} />
      <TextField label="Street and number" value={values.street} error={errors.street} maxLength={255} disabled={busy} onChangeText={value => field('street', value)} />
      <SelectField label="Province" value={values.province || null} options={provinces.data?.items ?? []} error={errors.province} disabled={busy} onChange={value => field('province', value)} />
      <SelectField label="City or municipality" value={values.city_municipality || null} options={cities.data?.items ?? []} error={errors.city_municipality} disabled={busy || !values.province} onChange={value => field('city_municipality', value)} />
      <SelectField label="Barangay" value={values.barangay || null} options={barangays.data?.items ?? []} error={errors.barangay} disabled={busy || !values.city_municipality} onChange={value => field('barangay', value)} />
      {provinces.error || cities.error || barangays.error ? <Text style={styles.error}>{provinces.error ?? cities.error ?? barangays.error}</Text> : null}
      <TextField label="Landmark (optional)" maxLength={200} value={landmark} disabled={busy} onChangeText={setLandmark} />
      {form || !saved ? <Checkbox checked={saveAddress} onChange={setSaveAddress} disabled={busy} label="Save this address" /> : null}
    </Card> : null}
    {groups.flatMap(group => group.items.filter(availableCartItem).filter(item => item.quantity > item.stock || (choice(group) === 'delivery' && item.max_deliverable_qty !== undefined && item.quantity > item.max_deliverable_qty)).map(item => <Banner key={item.cart_item_id} tone="warning" title={item.name + ' exceeds ' + (item.quantity > item.stock ? 'available stock' : 'the delivery limit')} message={'Quantity: ' + item.quantity + '. ' + (item.quantity > item.stock ? 'Available: ' + item.stock : 'Maximum deliverable: ' + item.max_deliverable_qty)}><Button label="Reduce quantity" type="secondary" onPress={() => router.push({pathname: '/cart/[supplierId]', params: {supplierId: group.storeId}})} /></Banner>))}
    {groups.length ? <Card title="Lead time and ready-by">
      <Text style={styles.muted}>Delivery is by lead time; there are no delivery slots. The ready-by date counts from when the supplier accepts, plus 24 hours of grace.</Text>
      {groups.map(group => <View key={group.storeId} style={styles.supplier}>
        <View style={styles.supplierSummary}>
          <Text style={styles.supplierName}>{group.storeName}</Text>
          <Text style={styles.muted}>Lead time {group.leadTimeDays ?? '—'} days after acceptance</Text>
        </View>
        <TextArea label="Notes to supplier (optional)" value={notes[group.storeId] ?? ''} maxLength={1000} editable={!busy} onChangeText={value => setNotes(previous => ({...previous, [group.storeId]: value}))} />
      </View>)}
    </Card> : null}
  </Screen>;
}
const styles = StyleSheet.create({
  title: {...CanvasType.title, fontSize: 22, lineHeight: 28},
  text: {...CanvasType.bodySmall, color: CanvasColors.textPrimary},
  muted: {...CanvasType.helper, color: CanvasColors.textSecondary},
  error: {...CanvasType.helper, color: CanvasColors.statusErrorText},
  supplier: {gap: 12},
  supplierSummary: {backgroundColor: CanvasColors.bgPrimary, borderRadius: CanvasRadius.card, padding: 12, gap: 4},
  supplierName: {...CanvasType.sectionTitle, color: CanvasColors.textPrimary},
});
