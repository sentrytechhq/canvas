import { router } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  DemoStatePicker,
  Screen,
  SelectField,
  TextArea,
  TextField,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { CATEGORIES, categoryByName, NEW_VALUE_MAX } from './catalog';
import { PhotoPicker } from './photo-picker';
import { ORIGINS, products, SALE_UNITS, type Product } from './products-store';
import { SpecificationField } from './specification-field';

type Draft = {
  photos: number;
  name: string;
  brand: string;
  category: string | null;
  itemType: string | null;
  description: string;
  specs: Record<string, string>;
  saleUnit: string | null;
  price: string;
  pieces: string;
  stock: string;
  maxDeliverable: string;
  origin: string | null;
};

type Errors = Partial<Record<Exclude<keyof Draft, 'specs'>, string>> & { specs?: Record<string, string | undefined> };

const EMPTY: Draft = {
  photos: 0,
  name: '',
  brand: '',
  category: null,
  itemType: null,
  description: '',
  specs: {},
  saleUnit: null,
  price: '',
  pieces: '',
  stock: '',
  maxDeliverable: '',
  origin: null,
};

export function draftFromProduct(p: Product): Draft {
  return {
    photos: p.photos,
    name: p.name,
    brand: p.brand,
    category: p.category,
    itemType: p.itemType,
    description: p.description,
    specs: p.specs,
    saleUnit: p.saleUnit,
    price: p.price.toFixed(2),
    pieces: String(p.piecesPerUnit),
    stock: String(p.stock),
    maxDeliverable: String(p.maxDeliverable),
    origin: p.origin,
  };
}

const WHOLE = /^\d+$/;
const MONEY = /^\d+(\.\d{1,2})?$/;

function validate(d: Draft): Errors {
  const errors: Errors = {};
  if (d.photos < 1) errors.photos = 'Add at least one photo.';
  if (!d.name.trim()) errors.name = 'Enter the product name.';
  if (!d.category) errors.category = 'Pick a category.';
  if (!d.itemType) errors.itemType = 'Pick an item type.';
  if (!d.saleUnit) errors.saleUnit = 'Pick a sale unit.';
  if (!MONEY.test(d.price) || Number(d.price) <= 0) errors.price = 'Enter a price above 0, like 340.00.';
  if (!WHOLE.test(d.pieces) || Number(d.pieces) < 1) errors.pieces = 'Enter a whole number, 1 or more.';
  if (!WHOLE.test(d.stock)) errors.stock = 'Enter a whole number, 0 or more.';
  if (!WHOLE.test(d.maxDeliverable)) errors.maxDeliverable = 'Enter a whole number, 0 or more.';
  if (!d.origin) errors.origin = 'Pick the country of origin.';
  const specErrors: Record<string, string | undefined> = {};
  categoryByName(d.category)?.specs.forEach((spec) => {
    const value = (d.specs[spec.name] ?? '').trim();
    if (spec.required && !value) {
      specErrors[spec.name] =
        spec.kind === 'choice' ? 'Add the new value or pick an existing one.' : 'Enter a number. The unit is fixed.';
    } else if (spec.kind === 'choice' && value.length > NEW_VALUE_MAX) {
      specErrors[spec.name] = `New value: ${value.length} characters. Shorten it, or pick an existing value.`;
    }
  });
  if (Object.values(specErrors).some(Boolean)) errors.specs = specErrors;
  return errors;
}

const STATES = [
  { key: 'online', label: 'Online' },
  { key: 'offline', label: 'Connection lost' },
] as const;
type ConnectionState = (typeof STATES)[number]['key'];

type ProductFormProps = {
  title?: string;
  /** Existing product for the edit form (S4.3). */
  product?: Product;
  /** Extra content above the photos card, e.g. the "In open orders" notice. */
  notice?: ReactNode;
  /** Extra buttons under Save in the action bar, e.g. Set inactive and Remove product. */
  extraActions?: ReactNode;
};

/**
 * SCR-S-06 Product form (S4.1 specifications, S4.2 creation and photos).
 * States: Photo rejected (Figma 2513:23070), Field errors (2513:23116), Required specification
 * empty (2513:23202), Connection lost (2513:23026: product not saved, typed values kept).
 * Layout follows the filled edit frame 2513:22983; no empty new-product frame is drawn (S4.2 gap 1).
 */
export function ProductFormScreen({ title = 'Add product', product, notice, extraActions }: ProductFormProps) {
  const [draft, setDraft] = useState<Draft>(product ? draftFromProduct(product) : EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [connection, setConnection] = useState<ConnectionState>('online');
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const category = categoryByName(draft.category);
  const unitWord = (draft.saleUnit ?? 'unit').split(' ')[0].toLowerCase();

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function save() {
    const found = validate(draft);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    setSaving(true);
    setFailed(false);
    timer.current = setTimeout(() => {
      setSaving(false);
      if (connection === 'offline') {
        setFailed(true);
        return;
      }
      const saved: Product = {
        id: product?.id ?? `p${Date.now()}`,
        name: draft.name.trim(),
        brand: draft.brand.trim(),
        category: draft.category!,
        itemType: draft.itemType!,
        description: draft.description.trim(),
        specs: draft.specs,
        saleUnit: draft.saleUnit!,
        price: Number(draft.price),
        piecesPerUnit: Number(draft.pieces),
        stock: Number(draft.stock),
        maxDeliverable: Number(draft.maxDeliverable),
        origin: draft.origin!,
        photos: draft.photos,
        status: product?.status ?? 'Active',
        openOrders: product?.openOrders ?? 0,
      };
      products.set((prev) => (product ? prev.map((p) => (p.id === product.id ? saved : p)) : [saved, ...prev]));
      router.back();
    }, 900);
  }

  return (
    <Screen
      title={title}
      onBack={() => router.back()}
      header={<DemoStatePicker states={STATES} value={connection} onChange={setConnection} />}
      footer={
        <ActionBar>
          <Button label={saving ? 'Saving…' : 'Save product'} fullWidth disabled={saving} onPress={save} />
          {extraActions}
        </ActionBar>
      }>
      {failed ? (
        <Banner
          tone="error"
          title="Product not saved"
          message="The connection was lost. What you typed is still here. Try again when you are back online.">
          <Button label="Try again" type="secondary" compact onPress={save} />
        </Banner>
      ) : null}
      {notice}

      <Card title="Photos (at least one)">
        <PhotoPicker count={draft.photos} onChange={(n) => set('photos', n)} error={errors.photos} />
      </Card>

      <Card title="Product details">
        <TextField label="Product name" placeholder="e.g. Portland Cement 40 kg" value={draft.name} onChangeText={(t) => set('name', t)} error={errors.name} />
        <TextField label="Brand (optional)" placeholder="e.g. Republic" value={draft.brand} onChangeText={(t) => set('brand', t)} />
        <TextField label="Condition" value="New" disabled />
        <SelectField
          label="Category"
          options={CATEGORIES.map((c) => c.name)}
          value={draft.category}
          onChange={(value) => {
            setDraft((prev) => ({ ...prev, category: value, itemType: null, specs: {} }));
            setErrors((prev) => ({ ...prev, category: undefined, specs: undefined }));
          }}
          error={errors.category}
        />
        <SelectField
          label="Item type"
          options={category?.itemTypes ?? []}
          value={draft.itemType}
          onChange={(value) => set('itemType', value)}
          disabled={!category}
          helper={category ? undefined : 'Pick a category first.'}
          error={errors.itemType}
        />
        <TextArea
          label="Description (details only)"
          placeholder="What the product is and what it is for"
          value={draft.description}
          onChangeText={(t) => set('description', t)}
          helper="Specifications go in the fields below."
        />
      </Card>

      {category ? (
        <Card title="Specifications">
          {category.specs.map((spec) => (
            <SpecificationField
              key={spec.name}
              spec={spec}
              value={draft.specs[spec.name] ?? ''}
              onChange={(value) => {
                setDraft((prev) => ({ ...prev, specs: { ...prev.specs, [spec.name]: value } }));
                setErrors((prev) => ({ ...prev, specs: { ...prev.specs, [spec.name]: undefined } }));
              }}
              error={errors.specs?.[spec.name]}
            />
          ))}
        </Card>
      ) : null}

      <Card title="Price and stock">
        <View style={styles.pair}>
          <View style={styles.flex}>
            <SelectField label="Sale unit" options={SALE_UNITS} value={draft.saleUnit} onChange={(v) => set('saleUnit', v)} error={errors.saleUnit} />
          </View>
          <View style={styles.flex}>
            <TextField
              label={`Price per ${unitWord} (₱)`}
              placeholder="0.00"
              value={draft.price}
              onChangeText={(t) => set('price', t.replace(/[^\d.]/g, ''))}
              keyboardType="decimal-pad"
              error={errors.price}
            />
          </View>
        </View>
        <TextField label={`Pieces per ${unitWord}`} placeholder="1" value={draft.pieces} onChangeText={(t) => set('pieces', t)} keyboardType="number-pad" error={errors.pieces} />
        <TextField label={`Available stock (${unitWord}s)`} placeholder="0" value={draft.stock} onChangeText={(t) => set('stock', t)} keyboardType="number-pad" error={errors.stock} />
        <TextField
          label={`Maximum deliverable quantity (${unitWord}s)`}
          placeholder="0"
          value={draft.maxDeliverable}
          onChangeText={(t) => set('maxDeliverable', t)}
          keyboardType="number-pad"
          error={errors.maxDeliverable}
        />
        <Text style={[CanvasType.helper, styles.muted]}>
          Stock of 0 shows Out of stock to buyers. Buyers cannot order more than the maximum deliverable quantity. Enter 0 if
          this product is pickup only.
        </Text>
      </Card>

      <Card title="Origin">
        <SelectField label="Country of origin" options={ORIGINS} value={draft.origin} onChange={(v) => set('origin', v)} error={errors.origin} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pair: {
    flexDirection: 'row',
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
