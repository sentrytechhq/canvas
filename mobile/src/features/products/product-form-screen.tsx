import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { ActionBar, Banner, Button, Card, Screen, SelectField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { CATEGORIES, categoryByName, NEW_VALUE_MAX } from './catalog';
import { SpecificationField } from './specification-field';

/**
 * SCR-S-06 Product form. S4.1 part: Category, Item type and the specification fields
 * (AC-S-076 to AC-S-082). Photos, details, price and stock come with S4.2.
 */
export function ProductFormScreen() {
  const [category, setCategory] = useState<string | null>(null);
  const [itemType, setItemType] = useState<string | null>(null);
  const [specs, setSpecs] = useState<Record<string, string>>({});
  const [specErrors, setSpecErrors] = useState<Record<string, string | undefined>>({});

  const current = categoryByName(category);

  function checkSpecs() {
    const errors: Record<string, string | undefined> = {};
    current?.specs.forEach((spec) => {
      const value = (specs[spec.name] ?? '').trim();
      if (spec.required && !value) {
        errors[spec.name] = spec.kind === 'choice' ? 'Add the new value or pick an existing one.' : 'Enter a number. The unit is fixed.';
      } else if (spec.kind === 'choice' && value.length > NEW_VALUE_MAX) {
        errors[spec.name] = `New value: ${value.length} characters. Shorten it, or pick an existing value.`;
      }
    });
    setSpecErrors(errors);
  }

  return (
    <Screen
      title="Add product"
      onBack={() => router.back()}
      footer={
        <ActionBar>
          <Button label="Check specifications" fullWidth onPress={checkSpecs} />
        </ActionBar>
      }>
      <Banner tone="neutral" title="Partly built" message="Photos, product details, price and stock come with S4.2." />
      <Card title="Category and specifications">
        <SelectField
          label="Category"
          options={CATEGORIES.map((c) => c.name)}
          value={category}
          onChange={(value) => {
            setCategory(value);
            setItemType(null);
            setSpecs({});
            setSpecErrors({});
          }}
        />
        <SelectField
          label="Item type"
          options={current?.itemTypes ?? []}
          value={itemType}
          onChange={setItemType}
          disabled={!current}
          helper={current ? undefined : 'Pick a category first.'}
        />
        {current ? (
          current.specs.map((spec) => (
            <SpecificationField
              key={spec.name}
              spec={spec}
              value={specs[spec.name] ?? ''}
              onChange={(value) => {
                setSpecs((prev) => ({ ...prev, [spec.name]: value }));
                setSpecErrors((prev) => ({ ...prev, [spec.name]: undefined }));
              }}
              error={specErrors[spec.name]}
            />
          ))
        ) : (
          <Text style={[CanvasType.helper, styles.muted]}>Specifications show after you pick a category.</Text>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
});
