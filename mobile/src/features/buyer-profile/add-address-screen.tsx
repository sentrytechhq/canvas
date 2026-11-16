import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { ActionBar, Button, Card, MobileNumberField, Screen, TextField } from '@/components/canvas';

import { addressNotice, deliveryAddress, savedAddresses } from './address-store';

type Field = 'name' | 'details' | 'note' | 'landmark' | 'contactName' | 'contactNumber';
const REQUIRED: Field[] = ['name', 'contactName', 'contactNumber'];

/**
 * SCR-B-19 Add to saved places (Figma 2596:15279) with the address filled in from Find address,
 * and SCR-B-20 Required field missing (2596:15365): "Required" under Name, Contact name and
 * Contact number. Save address returns to SCR-B-21 with the toast "Address saved.".
 */
export function AddAddressScreen() {
  const params = useLocalSearchParams<{ address?: string; returnTo?: string }>();
  const [values, setValues] = useState<Record<Field, string>>({
    name: '',
    details: '',
    note: '',
    landmark: '',
    contactName: '',
    contactNumber: '',
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  const set = (field: Field) => (text: string) => {
    setValues((v) => ({ ...v, [field]: text }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  function save() {
    const missing: Partial<Record<Field, string>> = {};
    REQUIRED.forEach((f) => {
      if (!values[f].trim()) missing[f] = 'Required';
    });
    setErrors(missing);
    if (Object.keys(missing).length > 0) return;
    savedAddresses.set((prev) => [
      ...prev,
      { id: String(Date.now()), address: params.address ?? '', ...values, contactNumber: `+63 ${values.contactNumber}` },
    ]);
    addressNotice.set('Address saved.');
    if (params.returnTo === '/home') {
      // Set address from the catalog (AC-B-043): the saved place becomes the delivery address.
      deliveryAddress.set(params.address ?? null);
      router.dismissTo('/home');
      return;
    }
    router.dismissTo(params.returnTo === '/checkout/delivery' ? '/checkout/delivery' : '/address');
  }

  return (
    <Screen
      title="Add to saved places"
      onBack={() => router.back()}
      footer={
        <ActionBar>
          <Button label="Save address" fullWidth onPress={save} />
          <Button label="Cancel" type="secondary" fullWidth onPress={() => router.back()} />
        </ActionBar>
      }>
      <Card>
        <TextField label="Name" placeholder="Home, Site office…" value={values.name} onChangeText={set('name')} error={errors.name} />
        <TextField label="Address" value={params.address ?? ''} disabled />
        <TextField label="Address details" placeholder="Floor, unit number" value={values.details} onChangeText={set('details')} />
        <TextField label="Delivery note" placeholder="Note for delivery" value={values.note} onChangeText={set('note')} />
        <TextField label="Landmark (optional)" placeholder="Nearby landmark" value={values.landmark} onChangeText={set('landmark')} />
        <TextField
          label="Contact name"
          placeholder="Full name"
          value={values.contactName}
          onChangeText={set('contactName')}
          error={errors.contactName}
        />
        <MobileNumberField
          label="Contact number"
          placeholder="000 000 0000"
          value={values.contactNumber}
          onChangeText={set('contactNumber')}
          error={errors.contactNumber}
        />
      </Card>
    </Screen>
  );
}
