import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  Checkbox,
  DemoStatePicker,
  EmptyState,
  RadioCard,
  Screen,
  SelectField,
  TextArea,
  TextField,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { savedAddresses } from '@/features/buyer-profile';
import { cartLines, removeLine, supplierCarts } from '@/features/cart';
import { StepBar } from '@/features/cart/step-bar';
import { leadLabel } from '@/features/catalog/catalog-data';
import { formatPeso } from '@/utils/format';

import { CITIES, DELIVERY_LIMIT, PROVINCES, checkoutAddress, checkoutFulfillment, readyBy, type CheckoutAddress } from './checkout-store';

type StateKey = 'default' | 'missing' | 'out-of-reach' | 'over-limit';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'missing', label: 'Required field missing' },
  { key: 'out-of-reach', label: 'Supplier out of reach' },
  { key: 'over-limit', label: 'Over delivery limit' },
] as const;

const RECIPIENT = 'Juan Dela Cruz · +63 917 123 4567';

/**
 * SCR-B-06 Delivery information (B4.3). Frames: Default 2513:16570, Required field missing 2513:16664,
 * Supplier out of reach 2513:16709, Multi-supplier cart 2513:16762. Keeps the B4.2 parts: the
 * Over delivery limit notice (2513:16614) and the Delivery / Pickup choice per supplier (AC-B-095).
 * Checkout covers every supplier cart: one address, one order per supplier.
 * The Recipient card is read-only (decision 03.11: no recipient fields).
 */
export function DeliveryScreen() {
  const lines = cartLines.useValue();
  const saved = savedAddresses.useValue();
  const fulfillment = checkoutFulfillment.useValue();
  const [address, setAddress] = useState<CheckoutAddress>(checkoutAddress.get());
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutAddress, string>>>({});
  const [saveAddress, setSaveAddress] = useState(false);
  const [note, setNote] = useState('');
  const [demo, setDemo] = useState<StateKey>('default');
  const toast = useToast();

  const carts = supplierCarts(lines);
  const choice = (id: string) => fulfillment[id] ?? 'delivery';
  const setChoice = (id: string, value: 'delivery' | 'pickup') => checkoutFulfillment.set((prev) => ({ ...prev, [id]: value }));

  const savedOptions = ['Home · Antipolo, Rizal', ...saved.map((s) => `${s.name} · ${s.address}`)];
  const [savedPick, setSavedPick] = useState<string | null>('Home · Antipolo, Rizal');

  const outOfReachId = demo === 'out-of-reach' ? carts[0]?.supplier.id : undefined;
  const overLimit = demo === 'over-limit';

  const update = (key: keyof CheckoutAddress) => (value: string) => {
    setAddress((a) => ({ ...a, [key]: value, ...(key === 'province' ? { city: null } : {}) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSavedPick(null);
  };

  function chooseDemo(key: StateKey) {
    setDemo(key);
    if (key === 'missing') {
      setAddress((a) => ({ ...a, street: '', province: null, city: null }));
      setErrors({ street: 'Enter the street and number', province: 'Choose a province', city: 'Choose a city or municipality' });
    } else {
      setAddress(checkoutAddress.get());
      setErrors({});
    }
    if (key === 'over-limit' && carts[0]) setChoice(carts[0].supplier.id, 'delivery');
  }

  const blockedByLimit = overLimit && carts.some((c) => c.items.some((l) => l.productId === DELIVERY_LIMIT.productId) && choice(c.supplier.id) === 'delivery');
  const blockedByReach = outOfReachId !== undefined && choice(outOfReachId) === 'delivery' && carts.some((c) => c.supplier.id === outOfReachId);

  function next() {
    const missing: typeof errors = {};
    if (!address.street.trim()) missing.street = 'Enter the street and number';
    if (!address.barangay.trim()) missing.barangay = 'Enter the barangay';
    if (!address.province) missing.province = 'Choose a province';
    if (!address.city) missing.city = 'Choose a city or municipality';
    setErrors(missing);
    if (Object.keys(missing).length > 0) {
      toast.show('Fill in the required fields.');
      return;
    }
    checkoutAddress.set(address);
    router.push('/checkout/review');
  }

  if (carts.length === 0) {
    return (
      <Screen title="Checkout" onBack={() => router.back()}>
        <EmptyState
          icon="shopping_cart"
          title="Still looking?"
          message="You haven’t added anything to your cart"
          actionLabel="Browse products"
          onAction={() => router.dismissTo('/home')}
        />
      </Screen>
    );
  }

  return (
    <Screen
      title="Checkout"
      onBack={() => router.back()}
      header={<StepBar current="Checkout" />}
      footer={
        <ActionBar>
          <Button label="Continue" fullWidth disabled={blockedByLimit || blockedByReach} onPress={next} />
        </ActionBar>
      }
      overlay={<Toast message={toast.message} tone="error" bottom={120} />}>
      <DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />
      <View>
        <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
          Delivery information
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>One address for all supplier orders.</Text>
      </View>

      {carts
        .filter((c) => c.supplier.id === outOfReachId && choice(c.supplier.id) === 'delivery')
        .map((c) => (
          <Banner
            key={`reach-${c.supplier.id}`}
            tone="error"
            title="Supplier out of reach"
            message={`${c.supplier.name} does not deliver to this address. Remove its items or choose Pickup only.`}>
            <Button
              label="Remove items"
              type="secondary"
              fullWidth
              onPress={() => c.items.forEach((l) => removeLine(l.productId))}
            />
            <Button label="Pickup only" type="secondary" fullWidth onPress={() => setChoice(c.supplier.id, 'pickup')} />
          </Banner>
        ))}

      {overLimit
        ? carts
            .filter((c) => choice(c.supplier.id) === 'delivery')
            .flatMap((c) => c.items.filter((l) => l.productId === DELIVERY_LIMIT.productId).map((l) => ({ c, l })))
            .map(({ c, l }) => (
              <Banner
                key={`limit-${c.supplier.id}`}
                tone="error"
                title={`${l.product.name} is over the delivery limit`}
                message={`You have ${DELIVERY_LIMIT.sampleInCart} ${l.product.unitPlural}. ${c.supplier.name} delivers at most ${DELIVERY_LIMIT.max} ${l.product.unitPlural} of ${l.product.name} per order. Choose one:`}>
                <Button
                  label={`Reduce ${l.product.name} to ${DELIVERY_LIMIT.max} ${l.product.unitPlural}`}
                  type="secondary"
                  fullWidth
                  onPress={() => router.push({ pathname: '/cart/[supplierId]', params: { supplierId: c.supplier.id } })}
                />
                <Button
                  label={`Switch ${c.supplier.name} to Pickup only`}
                  type="secondary"
                  fullWidth
                  onPress={() => setChoice(c.supplier.id, 'pickup')}
                />
                <Text style={[CanvasType.helper, styles.muted]}>
                  One order is either delivery or pickup, never both. Pickup has no delivery fee.
                </Text>
              </Banner>
            ))
        : null}

      <Card title="Recipient">
        <Text style={[CanvasType.bodySmall, styles.text]}>{RECIPIENT}</Text>
        <Text style={[CanvasType.helper, styles.muted]}>From your account. The supplier uses this to contact you.</Text>
      </Card>

      <Card title="Delivery address">
        <SelectField
          label="Saved addresses"
          placeholder="Choose a saved address"
          options={savedOptions}
          value={savedPick}
          onChange={(v) => {
            setSavedPick(v);
            setAddress(checkoutAddress.get());
            setErrors({});
          }}
        />
        <Text
          accessibilityRole="link"
          onPress={() => router.push({ pathname: '/address/find', params: { returnTo: '/checkout/delivery' } })}
          style={[CanvasType.label, styles.link]}>
          Find an address
        </Text>
        <TextField
          label="Street and number"
          placeholder="Lot, block, street"
          value={address.street}
          onChangeText={update('street')}
          error={errors.street}
        />
        <TextField label="Barangay" value={address.barangay} onChangeText={update('barangay')} error={errors.barangay} />
        <SelectField
          label="Province"
          placeholder="Select a province"
          options={PROVINCES}
          value={address.province}
          onChange={update('province')}
          error={errors.province}
        />
        <SelectField
          label="City or municipality"
          placeholder="Select a city or municipality"
          options={address.province ? CITIES[address.province] : []}
          value={address.city}
          onChange={update('city')}
          error={errors.city}
          disabled={!address.province}
        />
        <TextField
          label="Landmark (optional)"
          placeholder="Near the covered court"
          value={address.landmark}
          onChangeText={update('landmark')}
        />
        <Checkbox checked={saveAddress} onChange={setSaveAddress} label="Save this address" />
      </Card>

      <Card title="Lead time and ready-by">
        {carts.map(({ supplier }) => (
          <View key={supplier.id} style={styles.supplier}>
            <Text style={[CanvasType.label, styles.text]}>{supplier.name}</Text>
            <Text style={[CanvasType.helper, styles.muted]}>
              Lead time {leadLabel(supplier.leadDays)} · ready by about {readyBy(supplier.leadDays)}
            </Text>
            <View style={styles.choices} accessibilityRole="radiogroup">
              <RadioCard
                label="Delivery"
                description={
                  supplier.fulfillment === 'Pickup' ? 'Not offered by this store' : `Delivery fee ${formatPeso(supplier.deliveryFee)}`
                }
                disabled={supplier.fulfillment === 'Pickup'}
                selected={choice(supplier.id) === 'delivery' && supplier.fulfillment !== 'Pickup'}
                onPress={() => setChoice(supplier.id, 'delivery')}
              />
              <RadioCard
                label="Pickup only"
                description="Pick up at the store. No delivery fee."
                selected={choice(supplier.id) === 'pickup' || supplier.fulfillment === 'Pickup'}
                onPress={() => setChoice(supplier.id, 'pickup')}
              />
            </View>
          </View>
        ))}
        <Text style={[CanvasType.helper, styles.muted]}>
          Delivery is by lead time; there are no delivery slots. The ready-by date counts from when the supplier accepts, plus 24
          hours of grace.
        </Text>
        <TextArea
          label="Delivery note (optional)"
          placeholder="Gate color, who receives the order, best time to call"
          value={note}
          onChangeText={setNote}
          maxLength={200}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
  },
  supplier: {
    gap: 6,
  },
  choices: {
    gap: 8,
  },
});
