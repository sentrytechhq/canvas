import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  ConfirmDialog,
  DemoStatePicker,
  FileUpload,
  MobileNumberField,
  QuantityStepper,
  RadioCard,
  Screen,
  SelectField,
  StatusChip,
  TextArea,
  TextField,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatMobile } from '@/features/buyer-registration';
import { CITIES, PROVINCES } from '@/features/checkout/checkout-store';
import { formatPeso } from '@/utils/format';

import { serviceZones } from './service-areas';
import { storeProfile, storePublished, type StoreProfile } from './store-profile';

type StateKey = 'live' | 'missing' | 'published' | 'unpublished' | 'permit-expired';

const STATES = [
  { key: 'live', label: 'Live demo' },
  { key: 'missing', label: 'Required field missing' },
  { key: 'published', label: 'Published' },
  { key: 'unpublished', label: 'Unpublished' },
  { key: 'permit-expired', label: 'Permit expired' },
] as const;

const DAYS = ['Monday to Friday', 'Monday to Saturday', 'Monday to Sunday'] as const;
const TIMES = ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'] as const;
const FULFILLMENT = [
  { key: 'Delivery', description: 'You deliver to the areas in your service zones.' },
  { key: 'Pickup', description: 'Buyers collect the order from your store.' },
  { key: 'Delivery and pickup', description: 'Buyers choose delivery or pickup.' },
] as const;

type Errors = Partial<Record<keyof StoreProfile | 'zones', string>>;

const FILLED: Partial<StoreProfile> = {
  street: '12 Sumulong Highway',
  barangay: 'Mayamot',
  province: 'Rizal',
  city: 'Antipolo City',
  mobile: '917 000 1234',
  description: 'Cement, steel and lumber for builders in Rizal.',
};

/**
 * SCR-S-03 Store setup (S2.1, tab root). Frames: Default 2513:22411, Required field missing
 * 2513:22533, Published 2513:22623, Unpublish store 2513:22573. Keeps the S2.2 cash card and the
 * S3.1 Delivery settings card. Figma draws Publish as Disabled until complete; here it checks the
 * form and shows the missing fields instead, so the Required field missing state can be reached.
 */
export function StoreSetupScreen() {
  const zones = serviceZones.useValue();
  const profile = storeProfile.useValue();
  const published = storePublished.useValue();
  const [errors, setErrors] = useState<Errors>({});
  const [demo, setDemo] = useState<StateKey>('live');
  const [unpublished, setUnpublished] = useState(false);
  const [confirmUnpublish, setConfirmUnpublish] = useState(false);
  const toast = useToast();

  const set = <K extends keyof StoreProfile>(key: K, value: StoreProfile[K]) => {
    storeProfile.set((p) => ({ ...p, [key]: value, ...(key === 'province' ? { city: null } : {}) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const delivers = profile.fulfillment !== 'Pickup';
  const missingAddress = !profile.street.trim() || !profile.barangay.trim() || !profile.province || !profile.city || !profile.mobile;
  const missingZones = delivers && zones.length === 0;
  const todo = [missingAddress ? 'Business address' : null, missingZones ? 'delivery settings' : null].filter(Boolean);
  const permitExpired = demo === 'permit-expired';

  function check(): Errors {
    const found: Errors = {};
    if (!profile.name.trim()) found.name = 'Enter your store name.';
    if (!profile.street.trim()) found.street = 'Enter the street and number.';
    if (!profile.barangay.trim()) found.barangay = 'Enter the barangay.';
    if (!profile.province) found.province = 'Choose a province.';
    if (!profile.city) found.city = 'Choose a city or municipality.';
    if (profile.mobile.replace(/\D/g, '').length !== 10) found.mobile = 'Enter a mobile number like +63 000 000 0000.';
    if (missingZones) found.zones = 'Add at least one service area.';
    return found;
  }

  function publish() {
    const found = check();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.show('Fill in the missing fields to publish.');
      return;
    }
    storePublished.set(true);
    setUnpublished(false);
  }

  function chooseDemo(key: StateKey) {
    setDemo(key);
    setUnpublished(key === 'unpublished');
    if (key === 'missing') {
      storeProfile.set((p) => ({ ...p, street: '', barangay: '', province: null, city: null, mobile: '' }));
      storePublished.set(false);
      setErrors({
        street: 'Enter the street and number.',
        barangay: 'Enter the barangay.',
        province: 'Choose a province.',
        city: 'Choose a city or municipality.',
        mobile: 'Enter a mobile number like +63 000 000 0000.',
        ...(zones.length === 0 ? { zones: 'Add at least one service area.' } : {}),
      });
      return;
    }
    setErrors({});
    if (key === 'published' || key === 'permit-expired') {
      storeProfile.set((p) => ({ ...p, ...FILLED }));
      storePublished.set(true);
    } else if (key === 'unpublished') {
      storeProfile.set((p) => ({ ...p, ...FILLED }));
      storePublished.set(false);
    } else {
      storePublished.set(false);
    }
  }

  return (
    <Screen
      title="Store setup"
      header={<DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />}
      footer={
        <ActionBar aboveTabBar row>
          <Button label="Save" type="secondary" style={styles.flex} onPress={() => toast.show('Store details saved.')} />
          {published ? (
            <Button label="Unpublish store" type="secondary" style={styles.flex} onPress={() => setConfirmUnpublish(true)} />
          ) : (
            <Button label="Publish store" style={styles.flex} onPress={publish} />
          )}
        </ActionBar>
      }
      overlay={
        <>
          <Toast message={toast.message} tone="info" bottom={110} />
          <ConfirmDialog
            visible={confirmUnpublish}
            title="Unpublish your store?"
            message="Buyers will not see your store or products. Open orders continue until finished."
            confirmLabel="Unpublish"
            cancelLabel="Keep it live"
            onCancel={() => setConfirmUnpublish(false)}
            onConfirm={() => {
              setConfirmUnpublish(false);
              storePublished.set(false);
              setUnpublished(true);
            }}
          />
        </>
      }>
      {published ? (
        <Banner tone="success" title="Your store is live" message={`Buyers can now find ${profile.name} and order from you.`}>
          <View style={styles.liveRow}>
            <StatusChip label="Shown to buyers" tone="success" />
            <Text accessibilityRole="link" onPress={() => router.push('/seller-store-preview')} style={[CanvasType.label, styles.link]}>
              View store as a buyer
            </Text>
          </View>
        </Banner>
      ) : unpublished ? (
        <Banner tone="neutral" title="Store unpublished" message="Buyers cannot see it. Open orders continue until finished." />
      ) : todo.length ? (
        <Banner tone="warning" title="Finish these to publish" message={`${todo.join(' and ').replace(/^./, (c) => c.toUpperCase())}.`} />
      ) : (
        <Banner tone="info" title="Ready to publish" message="Everything buyers need is filled in." />
      )}

      <Card title="Store details">
        <TextField label="Store name" value={profile.name} onChangeText={(t) => set('name', t)} error={errors.name} />
        <FileUpload label="Logo (optional)" hint="Tap to upload a logo" helper="PNG or JPEG" files={profile.logo} onChange={(f) => set('logo', f)} sampleName="logo" />
        <FileUpload
          label="Banner (optional)"
          hint="Tap to upload a banner"
          helper="PNG or JPEG"
          files={profile.banner}
          onChange={(f) => set('banner', f)}
          sampleName="banner"
        />
        <View style={styles.permit}>
          <Text style={[CanvasType.label, styles.text]}>Business permit</Text>
          {permitExpired ? (
            <Text style={[CanvasType.bodySmall, styles.error]}>
              Business permit expired on Jan 3, 2027. Your store shows “Business permit expired” until you upload a new one.
            </Text>
          ) : (
            <Text style={[CanvasType.bodySmall, styles.muted]}>
              Business permit on file · expires Jan 3, 2027. When it expires your store shows “Business permit expired” until you
              upload a new one.
            </Text>
          )}
          <Text accessibilityRole="button" onPress={() => toast.show('New permit uploaded (sample only).')} style={[CanvasType.label, styles.link]}>
            Upload new permit
          </Text>
        </View>
      </Card>

      <Card title="Business address">
        <Text style={[CanvasType.helper, styles.muted]}>Buyers see your address and contact number.</Text>
        <TextField label="Street and number" placeholder="Lot, street" value={profile.street} onChangeText={(t) => set('street', t)} error={errors.street} />
        <TextField label="Barangay" value={profile.barangay} onChangeText={(t) => set('barangay', t)} error={errors.barangay} />
        <SelectField label="Province" placeholder="Select a province" options={PROVINCES} value={profile.province} onChange={(v) => set('province', v)} error={errors.province} />
        <SelectField
          label="City or municipality"
          placeholder="Select a city or municipality"
          options={profile.province ? CITIES[profile.province] : []}
          value={profile.city}
          onChange={(v) => set('city', v)}
          error={errors.city}
          disabled={!profile.province}
        />
        <MobileNumberField
          label="Store mobile number"
          placeholder="000 000 0000"
          value={profile.mobile}
          onChangeText={(t) => set('mobile', formatMobile(t))}
          maxLength={12}
          error={errors.mobile}
        />
      </Card>

      <Card title="Operating hours">
        <SelectField label="Days" options={DAYS} value={profile.days} onChange={(v) => set('days', v)} />
        <View style={styles.row}>
          <View style={styles.flex}>
            <SelectField label="Opens" options={TIMES} value={profile.opens} onChange={(v) => set('opens', v)} />
          </View>
          <View style={styles.flex}>
            <SelectField label="Closes" options={TIMES} value={profile.closes} onChange={(v) => set('closes', v)} />
          </View>
        </View>
        <TextArea
          label="Store description (optional)"
          placeholder="What you sell and where you deliver"
          value={profile.description}
          onChangeText={(t) => set('description', t)}
          maxLength={300}
        />
      </Card>

      <Card title="Delivery or pickup">
        <Text style={[CanvasType.helper, styles.muted]}>
          Set once for your whole store. Delivery is the default; pickup is offered only if you declare it.
        </Text>
        {FULFILLMENT.map((f) => (
          <RadioCard key={f.key} label={f.key} description={f.description} selected={profile.fulfillment === f.key} onPress={() => set('fulfillment', f.key)} />
        ))}
        <QuantityStepper
          label="Lead time (0 to 14 days)"
          value={profile.leadDays}
          min={0}
          max={14}
          onChange={(v) => set('leadDays', Math.max(0, Math.min(14, v)))}
        />
        <Text style={[CanvasType.helper, styles.muted]}>
          One lead time for your whole store, in whole days. Each order keeps the lead time set at Place Order.
        </Text>
      </Card>

      {/* PLACEHOLDER S2.2: no frame exists; states the cash-only rule (AC-S-052). Confirm if a screen is needed. */}
      <Card title="Payment">
        <Text style={[CanvasType.bodySmall, styles.text]}>Cash only</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          Buyers pay in cash: cash on delivery for delivery orders and cash on pickup for pickup orders. Online payment
          is not available yet.
        </Text>
      </Card>

      <Card title="Delivery settings">
        {zones.length === 0 ? (
          <Text style={[CanvasType.bodySmall, errors.zones ? styles.error : styles.muted]}>
            {errors.zones ?? 'No service areas yet. Add a zone: its cities or municipalities and one delivery fee.'}
          </Text>
        ) : (
          zones.map((zone) => (
            <View key={zone.id} style={styles.zone}>
              <View style={styles.flex}>
                <Text style={[CanvasType.bodySmall, styles.text]}>
                  Service area: {zone.name} · {formatPeso(zone.fee).replace('.00', '')}
                </Text>
                <Text style={[CanvasType.helper, styles.muted]}>{zone.areas.join(', ')}</Text>
              </View>
              <Text
                accessibilityRole="button"
                accessibilityLabel={`Remove ${zone.name}`}
                onPress={() => serviceZones.set((prev) => prev.filter((z) => z.id !== zone.id))}
                style={[CanvasType.label, styles.remove]}>
                Remove
              </Text>
            </View>
          ))
        )}
        <Pressable accessibilityRole="button" onPress={() => router.push('/seller-service-area')}>
          <Text style={[CanvasType.label, styles.add]}>+ Add service area</Text>
        </Pressable>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  liveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  permit: {
    gap: 4,
  },
  zone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  error: {
    color: CanvasColors.statusErrorText,
  },
  link: {
    color: CanvasColors.textLink,
  },
  remove: {
    color: CanvasColors.statusErrorBorder,
    textDecorationLine: 'underline',
  },
  add: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
  },
});
