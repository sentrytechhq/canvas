import { useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type ScrollViewInstance, type TextInputInstance, type ViewInstance } from 'react-native';
import { ActionBar, Banner, BottomSheet, Button, Card, ConfirmDialog, DateOfBirthField, FieldError, Icon, InfoRow, QuantityStepper, RadioCard, Screen, SelectField, SkeletonCard, TextArea, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage, isoDate } from '@/utils/canvas-api';
import { formatDate } from '@/features/buyer-registration/form';
import { uploadCanvasFile, type UploadStage } from '@/utils/canvas-files';
import { formatPeso } from '@/utils/format';
import { OperatingHours } from './operating-hours';
import { PermitPreview } from './permit-preview';
import { normalizeStoreMobile, storeErrors, zoneErrors, type RequiredStoreFields } from './store-validation';

type Store = {
  store_id: string; store_name: string; province: string | null; city_municipality: string | null;
  barangay: string | null; street: string | null; contact_number: string | null;
  description: string | null; logo_path: string | null; banner_path: string | null; is_published: boolean;
};
type Zone = {zone_id: string; zone_name: string; service_areas: string[]; delivery_fee: string};
type Fulfillment = {lead_time_days: number; offers_delivery: boolean; offers_pickup: boolean; zones: Zone[]};
type ZoneInput = {key: string; name: string; cities: string; fee: string};
type Permit = {permit_id: string; file_path: string; expiry_date: string; is_current: boolean};
const fulfillmentPath = '/supplier/store/fulfillment';

export function LiveSupplierStoreScreen() {
  const result = useCanvasData<Store | null>('/supplier/store');
  if (result.data) return <StoreFields store={result.data} />;
  return <Screen title="Store">
    {result.loading ? <><SkeletonCard /><SkeletonCard /></> : result.error ? <><Text accessibilityRole="alert">{result.error}</Text><Button label="Retry" onPress={result.reload} /></> : <Text>No Store is associated with this account.</Text>}
  </Screen>;
}

/** Connected SCR-S-03: setup, published summary and unpublish confirmation. */
function StoreFields({ store: initialStore }: {store: Store}) {
  const [store, setStore] = useState(initialStore);
  const [fields, setFields] = useState({
    storeName: store.store_name, province: store.province ?? '', cityMunicipality: store.city_municipality ?? '',
    barangay: store.barangay ?? '', street: store.street ?? '', contactNumber: store.contact_number ?? '', description: store.description ?? '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof RequiredStoreFields, boolean>>>({});
  const provinces = useCanvasData<{items: string[]}>('/locations');
  const provinceValid = Boolean(provinces.data?.items.includes(fields.province));
  const cities = useCanvasData<{items: string[]}>(provinceValid ? '/locations?province=' + encodeURIComponent(fields.province) : null);
  const cityValid = Boolean(cities.data?.items.includes(fields.cityMunicipality));
  const barangays = useCanvasData<{items: string[]}>(provinceValid && cityValid
    ? '/locations?province=' + encodeURIComponent(fields.province) + '&cityMunicipality=' + encodeURIComponent(fields.cityMunicipality) : null);
  const locationLoading = provinces.loading || cities.loading || barangays.loading;
  const locationError = provinces.error || cities.error || barangays.error;
  const errors = {...storeErrors(fields),
    ...(!provinceValid ? {province: 'Choose a province or region from the list.'} : {}),
    ...(!cityValid ? {cityMunicipality: 'Choose a city or municipality from the list.'} : {}),
    ...(!barangays.data?.items.includes(fields.barangay) ? {barangay: 'Choose a barangay from the list.'} : {}),
  };
  const scrollRef = useRef<ScrollViewInstance>(null);
  const contentRef = useRef<ViewInstance>(null);
  const storeNameRef = useRef<TextInputInstance>(null);
  const streetRef = useRef<TextInputInstance>(null);
  const barangayRef = useRef<ViewInstance>(null);
  const provinceRef = useRef<ViewInstance>(null);
  const cityRef = useRef<ViewInstance>(null);
  const contactRef = useRef<TextInputInstance>(null);
  const inputRefs = {storeName: storeNameRef, street: streetRef, barangay: barangayRef, province: provinceRef, cityMunicipality: cityRef, contactNumber: contactRef};
  const required = (field: keyof RequiredStoreFields) => ({
    error: touched[field] ? errors[field] : undefined,
    onBlur: () => setTouched(previous => ({...previous, [field]: true})),
  });
  function revealFirstError() {
    const order: (keyof RequiredStoreFields)[] = ['storeName', 'province', 'cityMunicipality', 'barangay', 'street', 'contactNumber'];
    const first = order.find(field => errors[field]);
    if (!first) return;
    // Wait for the inline messages to render before measuring the field.
    requestAnimationFrame(() => {
      const input = inputRefs[first].current;
      const content = contentRef.current;
      if (!input || !content) return;
      if ('focus' in input) input.focus();
      requestAnimationFrame(() => input.measureLayout(content, (_x, y) => {
        scrollRef.current?.scrollTo({y: Math.max(0, y - 48), animated: true});
      }, () => undefined));
    });
  }
  const [logoPath, setLogoPath] = useState(store.logo_path ?? '');
  const [logoName, setLogoName] = useState(store.logo_path ? 'Current store logo' : '');
  const [logoError, setLogoError] = useState<string>();
  const [bannerPath, setBannerPath] = useState(store.banner_path ?? '');
  const [bannerName, setBannerName] = useState(store.banner_path ? 'Current store banner' : '');
  const [bannerError, setBannerError] = useState<string>();
  const [permitError, setPermitError] = useState<string>();
  const [uploadStage, setUploadStage] = useState<UploadStage>();
  const [uploadKind, setUploadKind] = useState<'logo' | 'permit' | 'banner'>();
  const [savingPermit, setSavingPermit] = useState(false);
  const [editing, setEditing] = useState(!store.is_published);
  const [fulfillmentDirty, setFulfillmentDirty] = useState(false);
  const [confirmedFulfillment, setConfirmedFulfillment] = useState<Fulfillment>();
  const [needsStoreSave, setNeedsStoreSave] = useState(false);
  const [hoursDirty, setHoursDirty] = useState(false);
  const [confirmUnpublish, setConfirmUnpublish] = useState(false);
  const [permitOpen, setPermitOpen] = useState(false);
  const [permitFile, setPermitFile] = useState<{path: string; name: string}>();
  const [permitExpiry, setPermitExpiry] = useState('');
  const [busy, setBusy] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [feedback, setFeedback] = useState<{text: string; failed: boolean}>();
  const running = useRef(false);
  const fulfillment = useCanvasData<Fulfillment | null>(fulfillmentPath);
  const permits = useCanvasData<{items: Permit[]}>('/supplier/permits');
  const [savedPermit, setSavedPermit] = useState<Permit>();
  const currentPermit = savedPermit ?? permits.data?.items.find(permit => permit.is_current);
  const [openingPermit, setOpeningPermit] = useState(false);
  const [savedPermitError, setSavedPermitError] = useState<string>();
  const [permitPreview, setPermitPreview] = useState<{url: string; pdf: boolean}>();
  async function viewPermit() {
    if (!currentPermit || openingPermit) return;
    setOpeningPermit(true); setSavedPermitError(undefined);
    try {
      // Read the current database record on every open, rather than resolving
      // the registration file from a stale list after a replacement.
      const latest = await authorized<{items: Permit[]}>('/supplier/permits');
      const permit = latest.items.find(item => item.is_current);
      if (!permit) {setSavedPermitError('No saved business permit is available. Reload the permit status and try again.'); return;}
      setSavedPermit(permit);
      const file = await authorized<{url: string}>('/files/access', 'POST', {path: permit.file_path, kind: 'permit'});
      setPermitPreview({url: file.url, pdf: permit.file_path.toLowerCase().endsWith('.pdf')});
    } catch (failure) { setSavedPermitError(errorMessage(failure)); }
    finally { setOpeningPermit(false); }
  }
  const set = (key: keyof typeof fields, value: string) => setFields(previous => ({...previous, [key]: value}));
  const addressMissing = !fields.province.trim() || !fields.cityMunicipality.trim() || !fields.barangay.trim() || !fields.street.trim() || !fields.contactNumber.trim();
  const validName = fields.storeName.trim().length >= 3 && fields.storeName.trim().length <= 80;
  const savedFulfillment = confirmedFulfillment ?? fulfillment.data;
  const fulfillmentMissing = !savedFulfillment || (!savedFulfillment.offers_delivery && !savedFulfillment.offers_pickup) || (savedFulfillment.offers_delivery && !savedFulfillment.zones.length);
  const dirty = Object.entries(fields).some(([key, value]) => value !== ({storeName: store.store_name, province: store.province ?? '', cityMunicipality: store.city_municipality ?? '', barangay: store.barangay ?? '', street: store.street ?? '', contactNumber: store.contact_number ?? '', description: store.description ?? ''})[key as keyof typeof fields]) || logoPath !== (store.logo_path ?? '') || bannerPath !== (store.banner_path ?? '');

  async function submit(publication?: boolean) {
    if (running.current) return;
    if (publication !== false) {
      setTouched({storeName:true, province:true, cityMunicipality:true, barangay:true, street:true, contactNumber:true});
      setFeedback(undefined);
      if (locationLoading || locationError || Object.keys(errors).length) { revealFirstError(); return; }
    }
    running.current = true;
    setBusy(true);
    setPublishing(publication === true);
    setFeedback(undefined);
    if (publication !== undefined) scrollRef.current?.scrollTo({y: 0, animated: true});
    try {
      if (publication === undefined) {
        const saved = await authorized<Store>('/supplier/store', 'PATCH', {...fields, logoPath, bannerPath, contactNumber: normalizeStoreMobile(fields.contactNumber), isPublished: store.is_published});
        // Compare future edits against the confirmed save, including server
        // normalization of phone numbers and trimmed field values.
        setStore(saved);
        setFields({storeName: saved.store_name, province: saved.province ?? '', cityMunicipality: saved.city_municipality ?? '',
          barangay: saved.barangay ?? '', street: saved.street ?? '', contactNumber: saved.contact_number ?? '', description: saved.description ?? ''});
        setLogoPath(saved.logo_path ?? '');
        setBannerPath(saved.banner_path ?? '');
        setNeedsStoreSave(false);
        setFeedback({text: 'Store details saved.', failed: false});
        requestAnimationFrame(() => scrollRef.current?.scrollTo({y:0,animated:true}));
      } else {
        const result = await authorized<{is_published: boolean}>('/supplier/store/publication', 'POST', {isPublished: publication});
        if (result.is_published !== publication) throw new Error('Publication was not confirmed.');
        // Apply the confirmed server state immediately instead of waiting for
        // a focus-triggered reload when the user returns to the Store tab.
        setStore(previous => ({...previous, is_published: result.is_published}));
        setEditing(false);
        setFeedback(publication ? undefined : {text: 'Your store is unpublished.', failed: false});
        requestAnimationFrame(() => scrollRef.current?.scrollTo({y: 0, animated: true}));
      }
    } catch (failure) {
      setFeedback({text: errorMessage(failure) === 'Check the submitted values.' ? 'Store settings could not be validated. Reload and try again.' : errorMessage(failure), failed: true});
      scrollRef.current?.scrollTo({y: 0, animated: true});
    } finally { running.current = false; setBusy(false); setPublishing(false); }
  }
  async function chooseLogo() {
    if (running.current) return;
    running.current = true; setBusy(true); setLogoError(undefined); setFeedback(undefined); setUploadKind('logo');
    try {
      const uploaded = await uploadCanvasFile('logo', setUploadStage);
      if (uploaded) { setLogoPath(uploaded.path); setLogoName(uploaded.name); }
    } catch (failure) { setLogoError(errorMessage(failure)); }
    finally { running.current = false; setBusy(false); setUploadStage(undefined); setUploadKind(undefined); }
  }
  async function chooseBanner() {
    if (running.current) return;
    running.current = true; setBusy(true); setBannerError(undefined); setUploadKind('banner');
    try {
      const uploaded = await uploadCanvasFile('banner', setUploadStage);
      if (uploaded) {setBannerPath(uploaded.path); setBannerName(uploaded.name);}
    } catch (failure) {setBannerError(errorMessage(failure));}
    finally {running.current = false; setBusy(false); setUploadStage(undefined); setUploadKind(undefined);}
  }
  async function updatePermit(save: boolean) {
    if (running.current) return;
    running.current = true; setBusy(true); setPermitError(undefined); setFeedback(undefined); setUploadKind('permit'); setSavingPermit(save);
    try {
      if (save && permitFile) {
        const saved = await authorized<Permit>('/supplier/permits', 'POST', {path: permitFile.path, expiryDate: isoDate(permitExpiry)});
        setSavedPermit(saved);
        setPermitPreview(undefined); setSavedPermitError(undefined);
        setPermitOpen(false); setPermitFile(undefined); setPermitExpiry('');
        setFeedback({text: 'Business permit updated.', failed: false});
      } else {
        const uploaded = await uploadCanvasFile('permit', setUploadStage);
        if (uploaded) setPermitFile(uploaded);
      }
    } catch (failure) { setPermitError(errorMessage(failure)); }
    finally { running.current = false; setBusy(false); setUploadStage(undefined); setUploadKind(undefined); setSavingPermit(false); }
  }

  const summary = !editing;
  return <Screen title={summary ? 'Store' : 'Store setup'} scrollRef={scrollRef} contentRef={contentRef} keyboardAware
    footer={<ActionBar aboveTabBar row={!summary}>
      {summary ? <>
        <Button label="Edit store" disabled={busy} onPress={() => setEditing(true)} />
        <Button label={store.is_published ? 'Unpublish store' : 'Publish store'} type="secondary" disabled={busy || (!store.is_published && (addressMissing || fulfillmentMissing || fulfillment.loading || Boolean(fulfillment.error)))} onPress={() => store.is_published ? setConfirmUnpublish(true) : void submit(true)} />
      </> : <>
        <Button label={busy ? 'Saving…' : 'Save store'} type="secondary" style={styles.flex} disabled={busy || fulfillmentDirty || hoursDirty} onPress={() => void submit()} />
        <Button label={publishing ? 'Publishing...' : store.is_published ? 'Done' : 'Publish store'} style={styles.flex}
          disabled={busy || dirty || fulfillmentDirty || needsStoreSave || hoursDirty || addressMissing || !validName || locationLoading || Boolean(locationError) || Object.keys(errors).length > 0 || fulfillment.loading || Boolean(fulfillment.error) || fulfillmentMissing}
          onPress={() => store.is_published ? setEditing(false) : void submit(true)} />
      </>}
    </ActionBar>}
    overlay={<><ConfirmDialog visible={confirmUnpublish} title="Unpublish your store?"
      message="Buyers will not see your store or products. Open orders continue until finished."
      confirmLabel="Unpublish" cancelLabel="Keep it live"
      onCancel={() => setConfirmUnpublish(false)} onConfirm={() => { setConfirmUnpublish(false); void submit(false); }} />
      <BottomSheet visible={permitOpen} title="Upload new permit" onClose={() => { if (!busy) setPermitOpen(false); }}
        footer={<Button label={savingPermit ? 'Saving permit...' : 'Save permit'} disabled={busy || !permitFile || !isoDate(permitExpiry)} onPress={() => void updatePermit(true)} />}>
        <Button label={permitFile?.name ?? 'Choose permit file'} type="secondary" disabled={busy} onPress={() => void updatePermit(false)} />
        <Text style={[CanvasType.helper, styles.muted]}>PNG, JPEG or PDF · Up to 10 MB</Text>
        <DateOfBirthField datePurpose="expiry" label="Expiry date" placeholder="MM/DD/YYYY" value={permitExpiry} disabled={busy} keyboardType="number-pad" maxLength={10} onChangeText={value => setPermitExpiry(formatDate(value))} />
        {uploadKind === 'permit' && uploadStage ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{uploadStage === 'selecting' ? 'Choose a file.' : uploadStage === 'reading' ? 'Reading file...' : 'Uploading permit...'}</Text> : null}
        {permitFile && !uploadStage ? <Text style={[CanvasType.helper, styles.muted]}>Uploaded. Tap Save permit to apply it.</Text> : null}
        <FieldError message={permitError} />
      </BottomSheet>
      {permitPreview ? <PermitPreview key={permitPreview.url} url={permitPreview.url} pdf={permitPreview.pdf} onClose={() => setPermitPreview(undefined)} onRetry={() => {setPermitPreview(undefined); void viewPermit();}} /> : null}
      </>}>
    {feedback ? <Banner tone={feedback.failed ? 'error' : 'success'} title={feedback.text} /> : null}
    {fulfillmentDirty ? <Banner title="Save fulfillment first" message="Apply your delivery and service-area changes before saving or publishing the store." /> : null}
    {hoursDirty ? <Banner title="Save operating hours first" message="Save or discard your hours changes before saving or publishing the store." /> : null}
    {summary ? <>
      <View style={styles.status}>
        <View style={styles.successIcon}><Icon name="check" size={40} color={CanvasColors.statusSuccessText} /></View>
        <Text style={[CanvasType.title, styles.center]}>{store.is_published ? 'Your store is live' : 'Your store is saved'}</Text>
        <Text style={[CanvasType.bodySmall, styles.center, styles.muted]}>{store.is_published ? 'Buyers can now find ' + store.store_name + ' and order from you.' : 'Your store is unpublished. Edit its setup or publish when it is ready.'}</Text>
      </View>
      <Card title={store.is_published ? 'Shown to buyers' : 'Saved store details'}>
        <Text style={styles.body}>{[store.street, store.barangay, store.city_municipality, store.province].filter(Boolean).join(', ')}</Text>
        <Text style={styles.body}>{store.contact_number}</Text>
        {store.description ? <Text style={[styles.body, styles.muted]}>{store.description}</Text> : null}
      </Card>
      <OperatingHours disabled={busy} readOnly onDirty={setHoursDirty} />
      {savedFulfillment ? <Card title="Delivery or pickup">
        <InfoRow label="Available options" value={[savedFulfillment.offers_delivery ? 'Delivery' : '', savedFulfillment.offers_pickup ? 'Pickup' : ''].filter(Boolean).join(' and ')} />
        <InfoRow label="Lead time" value={`${savedFulfillment.lead_time_days} days`} />
      </Card> : null}
    </> : <>
      <Banner title={addressMissing || fulfillmentMissing ? 'Finish these to publish' : dirty ? 'Save your changes' : 'Ready to publish'}
        message={addressMissing || fulfillmentMissing ? [addressMissing ? 'Business address' : '', fulfillmentMissing ? 'delivery settings' : ''].filter(Boolean).join(' and ') + '.' : dirty ? 'Save store details and fulfillment settings before publishing.' : 'Your saved store details are ready. Publication checks are completed when you publish.'} />
      <Card title="Store details">
        <TextField label="Store name" ref={storeNameRef} value={fields.storeName} {...required('storeName')} maxLength={80} disabled={busy} onChangeText={value => set('storeName', value)} />
        <Text style={[CanvasType.label, styles.text]}>Logo (optional)</Text>
        {logoPath ? <StoreLogoPreview path={logoPath} disabled={busy} onRemove={() => {setLogoPath(''); setLogoName(''); setLogoError(undefined);}} /> : null}
        {!logoPath && store.logo_path ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">Logo removed from this draft. Tap Save store to apply.</Text> : null}
        <Pressable accessibilityRole="button" accessibilityLabel="Upload store logo" disabled={busy} onPress={() => void chooseLogo()} style={styles.upload}>
          <Icon name="upload" />
          <Text style={styles.body}>{logoName || 'Tap to upload a logo'}</Text>
          <Text style={[CanvasType.helper, styles.muted]}>PNG or JPEG · Up to 5 MB</Text>
        </Pressable>
        {uploadKind === 'logo' && uploadStage ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{uploadStage === 'selecting' ? 'Choose a file.' : uploadStage === 'reading' ? 'Reading file...' : 'Uploading logo...'}</Text> : null}
        {logoPath && !uploadStage ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{logoPath === store.logo_path ? 'Store logo saved.' : 'Uploaded, but not saved to your store yet. Tap Save store before leaving this tab.'}</Text> : null}
        <FieldError message={logoError} />
        <Text style={[CanvasType.label, styles.text]}>Banner (optional)</Text>
        {bannerPath ? <StoreLogoPreview path={bannerPath} kind="banner" disabled={busy} onRemove={() => {setBannerPath(''); setBannerName(''); setBannerError(undefined);}} /> : null}
        {!bannerPath && store.banner_path ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">Banner removed from this draft. Tap Save store to apply.</Text> : null}
        <Pressable accessibilityRole="button" accessibilityLabel="Upload store banner" disabled={busy} onPress={() => void chooseBanner()} style={styles.upload}>
          <Icon name="upload" />
          <Text style={styles.body}>{bannerName || 'Tap to upload a photo or file'}</Text>
          <Text style={[CanvasType.helper, styles.muted]}>PNG or JPEG · Up to 5 MB</Text>
        </Pressable>
        {uploadKind === 'banner' && uploadStage ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{uploadStage === 'selecting' ? 'Choose a file.' : uploadStage === 'reading' ? 'Reading file...' : 'Uploading banner...'}</Text> : null}
        {bannerPath && !uploadStage ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{bannerPath === store.banner_path ? 'Store banner saved.' : 'Uploaded. Tap Save store before leaving this tab.'}</Text> : null}
        <FieldError message={bannerError} />
        <Text style={[CanvasType.sectionTitle, styles.text]}>Business permit</Text>
        {permits.loading ? <Text style={styles.body}>Loading permit status…</Text> : permits.error ? <><Text accessibilityRole="alert">{permits.error}</Text><Button label="Retry permit status" type="tertiary" onPress={permits.reload} /></> : <Text style={[styles.body, styles.muted]}>{currentPermit ? `Business permit on file · expires ${currentPermit.expiry_date.slice(0, 10)}.` : 'No current business permit on file.'}</Text>}
        {currentPermit ? <><Text style={[CanvasType.helper, styles.muted]}>Saved file: {currentPermit.file_path.split('/').pop()}</Text><Button label={openingPermit ? 'Opening permit...' : 'View saved permit'} type="secondary" disabled={busy || openingPermit} onPress={() => void viewPermit()} /><FieldError message={savedPermitError} /></> : null}
        <Button label="Upload new permit" type="tertiary" disabled={busy} onPress={() => { setFeedback(undefined); setPermitOpen(true); }} />
      </Card>
      <Card title="Business address">
        <Text style={[CanvasType.helper, styles.muted]}>Buyers see your address and contact number.</Text>
        {locationLoading ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">Loading locations...</Text> : null}
        {locationError ? <><FieldError message="Address locations are currently unavailable. Retry to load the lists." /><Button label="Retry locations" type="secondary" onPress={() => {provinces.reload(); cities.reload(); barangays.reload();}} /></> : null}
        <View ref={provinceRef} collapsable={false}>
          <SelectField label="Province / region" value={provinceValid ? fields.province : null} options={provinces.data?.items ?? []}
            error={touched.province ? errors.province : undefined} disabled={busy || provinces.loading || !provinces.data}
            onChange={province => {setFields(previous => ({...previous, province, cityMunicipality: '', barangay: ''})); setTouched(previous => ({...previous, province: true, cityMunicipality: false, barangay: false}));}} />
        </View>
        <View ref={cityRef} collapsable={false}>
          <SelectField label="City or municipality" value={cityValid ? fields.cityMunicipality : null} options={cities.data?.items ?? []}
            error={touched.cityMunicipality ? errors.cityMunicipality : undefined} disabled={busy || !provinceValid || cities.loading || !cities.data}
            onChange={cityMunicipality => {setFields(previous => ({...previous, cityMunicipality, barangay: ''})); setTouched(previous => ({...previous, cityMunicipality: true, barangay: false}));}} />
        </View>
        <View ref={barangayRef} collapsable={false}>
          <SelectField label="Barangay" value={barangays.data?.items.includes(fields.barangay) ? fields.barangay : null} options={barangays.data?.items ?? []}
            error={touched.barangay ? errors.barangay : undefined} disabled={busy || !cityValid || barangays.loading || !barangays.data}
            onChange={barangay => {set('barangay', barangay); setTouched(previous => ({...previous, barangay: true}));}} />
        </View>
        <TextField label="Street and number" ref={streetRef} value={fields.street} {...required('street')} disabled={busy} onChangeText={value => set('street', value)} />
        <TextField label="Store mobile number (+63)" ref={contactRef} value={fields.contactNumber} {...required('contactNumber')} keyboardType="phone-pad" disabled={busy} onChangeText={value => set('contactNumber', value)} />
      </Card>
      <OperatingHours disabled={busy} onDirty={setHoursDirty} />
      <Card title="About your store">
        <TextArea label="Store description (optional)" placeholder="What you sell and where you deliver" value={fields.description} maxLength={500} editable={!busy} onChangeText={value => set('description', value)} />
      </Card>
      {fulfillment.loading ? <SkeletonCard /> : fulfillment.error ? <><Text accessibilityRole="alert">{fulfillment.error}</Text><Button label="Retry fulfillment" onPress={fulfillment.reload} /></> : savedFulfillment !== undefined ? (
        <FulfillmentFields settings={savedFulfillment} dirty={fulfillmentDirty} disabled={busy}
          onDirty={() => setFulfillmentDirty(true)}
          onSaved={settings => {
            setConfirmedFulfillment(settings);
            setFulfillmentDirty(false);
            setNeedsStoreSave(true);
          }} />
      ) : null}
      {store.is_published ? <Button type="tertiary" label="Unpublish store" disabled={busy} onPress={() => setConfirmUnpublish(true)} /> : null}
    </>}
  </Screen>;
}

function StoreLogoPreview({path, kind = 'logo', disabled = false, onRemove}: {path: string; kind?: 'logo' | 'banner'; disabled?: boolean; onRemove: () => void}) {
  const [resolved, setResolved] = useState<{path: string; url: string}>();
  const [failure, setFailure] = useState<string>();
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    void authorized<{url: string}>('/files/access', 'POST', {path, kind})
      .then(file => {if (active) {setResolved({path, url: file.url}); setFailure(undefined);}})
      .catch(error => {if (active) setFailure(errorMessage(error));});
    return () => {active = false;};
  }, [path, revision, kind]);
  return <View style={{gap: 8}}>
    <View style={{width: kind === 'banner' ? '100%' : 104, minHeight: 44, alignSelf: kind === 'logo' ? 'center' : 'stretch'}}>
    {resolved?.path === path && !failure ? <Image source={{uri: resolved.url}} style={{width: kind === 'banner' ? '100%' : 104, height: kind === 'banner' ? 140 : 104, borderRadius: 8}} contentFit={kind === 'banner' ? 'cover' : 'contain'} accessibilityLabel={`Uploaded store ${kind}`} onError={() => setFailure(`The ${kind} preview could not be loaded. Retry to check the saved image.`)} /> : !failure ? <Text style={[CanvasType.helper, styles.muted]}>Loading {kind} preview...</Text> : null}
      <Pressable accessibilityRole="button" accessibilityLabel={`Remove store ${kind}`} accessibilityState={{disabled}} disabled={disabled} onPress={onRemove} hitSlop={8} style={[styles.removeImage, kind === 'logo' && {top: -14, right: -14}]}>
        <Icon name="close" size={16} color={CanvasColors.textPrimary} />
      </Pressable>
    </View>
    <FieldError message={failure} />
    {failure ? <Button label={`Retry ${kind} preview`} type="tertiary" onPress={() => {setFailure(undefined); setRevision(value => value + 1);}} /> : null}
  </View>;
}

function FulfillmentFields({settings, dirty, disabled, onDirty, onSaved}: {
  settings: Fulfillment | null;
  dirty: boolean;
  disabled: boolean;
  onDirty: () => void;
  onSaved: (settings: Fulfillment) => void;
}) {
  const [lead, setLead] = useState(settings?.lead_time_days ?? 0);
  const [delivery, setDelivery] = useState(settings?.offers_delivery ?? false);
  const [pickup, setPickup] = useState(settings?.offers_pickup ?? false);
  const [zones, setZones] = useState<ZoneInput[]>(() => (settings?.zones ?? []).map(zone => ({key: zone.zone_id, name: zone.zone_name, cities: zone.service_areas.join(', '), fee: zone.delivery_fee})));
  const [draft, setDraft] = useState<ZoneInput>();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{text: string; failed: boolean}>();
  const running = useRef(false);
  const nextZone = useRef(1);
  const locked = busy || disabled;
  const [attempted, setAttempted] = useState(false);
  const validDraft = draft && !Object.values(zoneErrors(draft)).some(Boolean);
  async function save() {
    if (running.current || !dirty || disabled) return;
    setAttempted(true);
    if ((!delivery && !pickup) || (delivery && !zones.length)) return;
    running.current = true; setBusy(true); setFeedback(undefined);
    try {
      await authorized(fulfillmentPath, 'PUT', {leadTimeDays: lead, offersDelivery: delivery, offersPickup: pickup,
        zones: zones.map(zone => ({name: zone.name.trim(), serviceAreas: zone.cities.split(',').map(city => city.trim()).filter(Boolean), fee: zone.fee.trim()}))});
      const saved = await authorized<Fulfillment | null>(fulfillmentPath);
      if (!saved || saved.offers_delivery !== delivery || saved.offers_pickup !== pickup || saved.lead_time_days !== lead) {
        throw new Error('The saved fulfillment settings could not be confirmed. Please try again.');
      }
      onSaved(saved);
      setFeedback({text: 'Fulfillment settings saved. Tap Save store to continue.', failed: false});
    } catch (failure) { setFeedback({text: errorMessage(failure) === 'Check the submitted values.' ? 'Store settings could not be validated. Reload and try again.' : errorMessage(failure), failed: true}); }
    finally { running.current = false; setBusy(false); }
  }
  return <>
    <Card title="Delivery or pickup">
      <Text style={[CanvasType.helper, styles.muted]}>Set once for your whole store. Buyers choose from the options you offer.</Text>
      {[
        {label: 'Delivery', description: 'You deliver to the areas in your service zones.', delivery: true, pickup: false},
        {label: 'Pickup', description: 'Buyers collect the order from your store.', delivery: false, pickup: true},
        {label: 'Delivery and pickup', description: 'Buyers choose delivery or pickup.', delivery: true, pickup: true},
      ].map(option => <RadioCard key={option.label} label={option.label} description={option.description} disabled={locked}
        selected={delivery === option.delivery && pickup === option.pickup} onPress={() => { onDirty(); setDelivery(option.delivery); setPickup(option.pickup); }} />)}
      <FieldError message={attempted && !delivery && !pickup ? 'Choose delivery, pickup, or both.' : undefined} />
      <QuantityStepper label="Lead time (0 to 14 days)" value={lead} min={0} max={14} disabled={locked} onChange={value => { onDirty(); setLead(Math.min(14, Math.max(0, value))); }} />
      <Text style={[CanvasType.helper, styles.muted]}>One lead time for your whole store, in whole days. Each order keeps the lead time set when placed.</Text>
    </Card>
    <Card title="Delivery settings">
      {!zones.length ? <Text style={[styles.body, styles.muted]}>No service areas yet. Add a zone: its cities or municipalities and one delivery fee.</Text> : zones.map(zone => <View key={zone.key} style={styles.zone}>
        <View style={styles.flex}><Text style={styles.body}>{zone.name} · {formatPeso(Number(zone.fee))}</Text><Text style={[CanvasType.helper, styles.muted]}>{zone.cities}</Text></View>
        <Button label="Edit" type="tertiary" compact disabled={locked} onPress={() => setDraft({...zone})} />
      </View>)}
      <Button label="Add service area" type="tertiary" disabled={locked || zones.length >= 20} onPress={() => setDraft({key: 'draft-' + nextZone.current++, name: '', cities: '', fee: ''})} />
      <FieldError message={attempted && delivery && !zones.length ? 'Add at least one service area for delivery.' : undefined} />
      {feedback?.failed ? <FieldError message={feedback.text} /> : null}
      {feedback && !feedback.failed && dirty === false ? <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">{feedback.text}</Text> : null}
      <Button label={busy ? 'Saving…' : 'Save fulfillment'} type="secondary" disabled={locked || !dirty} onPress={() => void save()} />
    </Card>
    {draft ? <StoreAreaSheet key={draft.key} draft={draft} disabled={locked} valid={Boolean(validDraft)}
      onChange={setDraft} onCancel={() => setDraft(undefined)} onRemove={() => { onDirty(); setZones(previous => previous.filter(zone => zone.key !== draft.key)); setDraft(undefined); }}
      onSave={() => { onDirty(); setZones(previous => previous.some(zone => zone.key === draft.key) ? previous.map(zone => zone.key === draft.key ? draft : zone) : [...previous, draft]); setDraft(undefined); }} /> : null}
  </>;
}

function StoreAreaSheet({draft, disabled, valid, onChange, onCancel, onRemove, onSave}: {
  draft: ZoneInput; disabled: boolean; valid: boolean; onChange: (draft: ZoneInput) => void; onCancel: () => void; onRemove: () => void; onSave: () => void;
}) {
  const [touched, setTouched] = useState<Partial<Record<'name' | 'cities' | 'fee', boolean>>>({});
  const errors = zoneErrors(draft);
  const required = (field: 'name' | 'cities' | 'fee') => ({error: touched[field] ? errors[field] : undefined, onBlur: () => setTouched(previous => ({...previous, [field]: true}))});
  return <BottomSheet visible title="Add service area" onClose={onCancel} footer={<Button label="Use service area" disabled={disabled} onPress={() => {setTouched({name:true,cities:true,fee:true}); if(valid) onSave();}} />}>
    <Card title="Service area">
      <TextField label="Zone name" value={draft.name} {...required('name')} maxLength={50} disabled={disabled} onChangeText={name => onChange({...draft, name})} />
      <TextField label="Cities or municipalities" value={draft.cities} {...required('cities')} disabled={disabled} onChangeText={cities => onChange({...draft, cities})} />
      <Text style={[CanvasType.helper, styles.muted]}>Separate cities or municipalities with commas. One delivery fee applies to this zone.</Text>
      <TextField label="Delivery fee (₱)" value={draft.fee} {...required('fee')} keyboardType="decimal-pad" disabled={disabled} onChangeText={fee => onChange({...draft, fee})} />
      <Button label="Remove from draft" type="tertiary" disabled={disabled} onPress={onRemove} />
      <Text style={[CanvasType.helper, styles.muted]}>Save fulfillment after returning to Store setup to apply your zone changes.</Text>
    </Card>
  </BottomSheet>;
}

const styles = StyleSheet.create({
  removeImage: {position: 'absolute', top: -10, right: -10, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: CanvasColors.surfaceDefault, borderWidth: 1, borderColor: CanvasColors.borderControl},
  flex: {flex: 1},
  body: {...CanvasType.bodySmall, color: CanvasColors.textPrimary},
  text: {color: CanvasColors.textPrimary},
  muted: {color: CanvasColors.textSecondary},
  center: {textAlign: 'center', color: CanvasColors.textPrimary},
  status: {alignItems: 'center', padding: 16, gap: 12},
  successIcon: {width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: CanvasColors.statusSuccessBg},
  upload: {borderWidth: 1, borderStyle: 'dashed', borderColor: CanvasColors.borderControl, borderRadius: 8, padding: 20, alignItems: 'center', gap: 8},
  zone: {flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 8},
});
