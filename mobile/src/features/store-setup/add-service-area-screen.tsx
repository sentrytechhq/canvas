import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { ActionBar, Button, Card, Screen, SelectField, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { SERVICE_AREA_OPTIONS, serviceZones } from './service-areas';

type Errors = Partial<Record<'name' | 'areas' | 'fee', string>>;

/**
 * SCR-S-03 Add service area (S3.1): Default (Figma 2513:22454), Filled (2513:22480),
 * Required field missing (2513:22506). Save adds the zone under Delivery settings.
 */
export function AddServiceAreaScreen() {
  const [name, setName] = useState('');
  const [areas, setAreas] = useState<string[]>([]);
  const [fee, setFee] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  function save() {
    const amount = Number(fee);
    const next: Errors = {
      name: name.trim() ? undefined : 'Enter a zone name.',
      areas: areas.length ? undefined : 'Add at least one service area.',
      fee: fee.trim() && amount > 0 ? undefined : 'Enter a delivery fee for this zone.',
    };
    setErrors(next);
    if (next.name || next.areas || next.fee) return;
    serviceZones.set((prev) => [...prev, { id: `z${Date.now()}`, name: name.trim(), areas, fee: amount }]);
    router.back();
  }

  return (
    <Screen
      title="Add service area"
      onBack={() => router.back()}
      footer={
        <ActionBar row>
          <Button label="Cancel" type="secondary" onPress={() => router.back()} style={styles.flex} />
          <Button label="Save service area" onPress={save} style={styles.flex} />
        </ActionBar>
      }>
      <Card title="Service area">
        <Text style={[CanvasType.helper, styles.muted]}>A zone is a named group of areas with one delivery fee.</Text>
        <TextField
          label="Zone name"
          placeholder="e.g. Antipolo City"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setErrors((e) => ({ ...e, name: undefined }));
          }}
          error={errors.name}
        />
        <SelectField
          multiple
          label="Cities or municipalities in this zone"
          options={SERVICE_AREA_OPTIONS}
          value={areas}
          onChange={(value) => {
            setAreas(value);
            setErrors((e) => ({ ...e, areas: undefined }));
          }}
          error={errors.areas}
        />
        <Text style={[CanvasType.helper, styles.muted]}>
          A service area is a city or municipality from the fixed list. The team seeds a small list for the test area.
        </Text>
        <TextField
          label="Delivery fee for this zone (₱)"
          placeholder="0.00"
          value={fee}
          onChangeText={(text) => {
            setFee(text.replace(/[^\d.]/g, ''));
            setErrors((e) => ({ ...e, fee: undefined }));
          }}
          keyboardType="decimal-pad"
          error={errors.fee}
        />
        {errors.fee ? null : <Text style={[CanvasType.helper, styles.muted]}>One fee for all zones is allowed.</Text>}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
