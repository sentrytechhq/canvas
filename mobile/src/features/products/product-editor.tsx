import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionBar, Banner, Button, Card, ConfirmDialog, FieldError, Icon, Screen, SelectField, TextArea, TextField } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, CanvasApiError, errorMessage } from '@/utils/canvas-api';
import { uploadCanvasFile } from '@/utils/canvas-files';
import { ProductPhoto } from './product-presentation';
import { ChoiceValueField, choiceTextKey } from './choice-value-field';
import { LiveSpecification } from './live-specification';

export type Rule = {type: string; values?: string[]; unit?: string; minimum?: number; maximum?: number};
type Definition = {
  category: string; item_type: string; required_specs: string[]; allowed_specs: string[];
  sale_units: string[]; field_rules: Record<string, Rule>;
};
export type EditableProduct = {
  product_id: string; name: string; category: string; item_type: string; sale_unit: string; brand: string;
  country_of_origin: string; specifications: Record<string, string | number | boolean>; pieces_per_pack: number;
  description: string; image_paths: string[]; price_per_pack: string; stock: number; max_deliverable_qty: number;
  status?: string;
  open_order_count?: number;
};

export function ProductEditorScreen({product, onBack, onSaved}: {product?: EditableProduct; onBack?: () => void; onSaved?: () => void} = {}) {
  const result = useCanvasData<{items: Definition[]}>('/catalog/definitions');
  if (result.data?.items.length) return <Fields product={product} definitions={result.data.items} onBack={onBack ?? (() => router.back())} onSaved={onSaved ?? (() => router.dismissTo({pathname:'/(supplier)/(tabs)/seller-products',params:{notice:'Product changes saved.',refresh:String(Date.now())}}))} />;
  return <Screen title={product ? 'Edit product' : 'Add product'} onBack={onBack ?? (() => router.back())}>
    {result.loading ? <Text>Loading catalog definitions.</Text> : null}
    {result.error ? <><Text accessibilityRole="alert">{result.error}</Text><Button label="Retry definitions" onPress={result.reload} /></> : null}
    {result.data?.items.length === 0 ? <Text>No catalog definitions are available.</Text> : null}
  </Screen>;
}

function Fields({product, definitions, onSaved, onBack}: {product?: EditableProduct; definitions: Definition[]; onSaved: () => void; onBack: () => void}) {
  const [category, setCategory] = useState(product?.category ?? '');
  const [itemType, setType] = useState(product?.item_type ?? '');
  const [unit, setUnit] = useState(product?.sale_unit ?? '');
  const [origin, setOrigin] = useState(product?.country_of_origin ?? '');
  const [specs, setSpecs] = useState<Record<string, string>>(() => Object.fromEntries(
    Object.entries(product?.specifications ?? {}).map(([key, value]) => [key, String(value)]),
  ));
  const [fields, setFields] = useState({
    name: product?.name ?? '', brand: product?.brand ?? '', description: product?.description ?? '',
    pieces: String(product?.pieces_per_pack ?? 1), price: product?.price_per_pack ?? '',
    stock: String(product?.stock ?? 0), cap: String(product?.max_deliverable_qty ?? 0),
  });
  const [photos, setPhotos] = useState(() => (product?.image_paths ?? []).map((path, index) => ({path, name: 'Image ' + (index + 1)})));
  const [confirmedBrand, setConfirmedBrand] = useState(product?.brand ?? '');
  const [confirmedSpecs, setConfirmedSpecs] = useState<Record<string, string>>(() => Object.fromEntries(
    Object.entries(product?.specifications ?? {}).map(([key, value]) => [key, String(value)]),
  ));
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string>();
  const [photoError, setPhotoError] = useState<string>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [offline, setOffline] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const pending = useRef(false);
  const lastOperation = useRef<() => Promise<void>>(async () => {});
  const definition = definitions.find(row => row.category === category && row.item_type === itemType)
    ?? (itemType.trim() ? definitions.find(row => row.category === category && row.item_type === 'Other') : undefined);

  async function run(operation: () => Promise<void>) {
    if (pending.current) return;
    pending.current = true;
    lastOperation.current = operation;
    setBusy(true);
    setFeedback(undefined);
    setOffline(false);
    try {
      await operation();
    } catch (error) {
      const network = error instanceof CanvasApiError && error.code === 'NETWORK';
      setOffline(network);
      setFeedback(network ? 'Product not saved. No internet connection. What you typed is kept.' : errorMessage(error));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  async function attach() {
    setPhotoError(undefined);
    try {
      const uploaded = await uploadCanvasFile('product');
      if (uploaded) setPhotos(previous => [...previous, uploaded]);
    } catch (error) {
      setPhotoError(error instanceof CanvasApiError && error.code === 'FILE_SIZE'
        ? 'This file is over 5 MB. Use a JPG or PNG up to 5 MB.' : errorMessage(error));
    }
  }

  async function save() {
    const invalid: Record<string, string> = {};
    if (fields.name.trim().length < 3) invalid.name = 'Enter a product name of at least 3 characters.';
    if (!fields.brand.trim()) invalid.brand = 'Enter a brand, or choose Generic.';
    else if (choiceTextKey(fields.brand) !== choiceTextKey(confirmedBrand)) invalid.brand = 'Select an existing brand or confirm your new value.';
    if (!category) invalid.category = 'Choose a category.';
    if (!itemType.trim()) invalid.itemType = 'Choose an item type.';
    if (fields.description.trim().length < 10) invalid.description = 'Enter a description of at least 10 characters.';
    if (!photos.length) invalid.photos = 'Add at least one photo.';
    if (!unit.trim()) invalid.unit = 'Choose a unit.';
    if (!origin) invalid.origin = 'Choose a country.';
    if (!/^\d+(\.\d{1,2})?$/.test(fields.price) || Number(fields.price) <= 0 || Number(fields.price) > 1000000) invalid.price = 'Enter an amount above 0, up to ₱1,000,000.';
    for (const key of ['pieces', 'stock', 'cap'] as const) {
      if (!/^\d+$/.test(fields[key]) || Number(fields[key]) < (key === 'pieces' ? 1 : 0) || Number(fields[key]) > (key === 'pieces' ? 10000 : 100000)) invalid[key] = key === 'pieces' ? 'Enter a whole number from 1 to 10,000.' : 'Enter a whole number from 0 to 100,000.';
    }
    for (const key of definition?.allowed_specs ?? []) {
      const rule = definition!.field_rules[key], value = specs[key]?.trim();
      if (!value && definition!.required_specs.includes(key)) invalid['spec:' + key] = `Choose a value for ${key}.`;
      else if (value && rule?.type === 'choice' && choiceTextKey(value) !== choiceTextKey(confirmedSpecs[key] ?? '')) invalid['spec:' + key] = 'Select an existing value or confirm your new value.';
      else if (value && rule?.type === 'number' && (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0 || Number(value) < (rule.minimum ?? 0) || Number(value) > (rule.maximum ?? Infinity))) invalid['spec:' + key] = `Enter a number from ${rule.minimum ?? 0} to ${rule.maximum ?? 'the allowed maximum'}.`;
      else if (value && rule?.type !== 'number' && (value.length > 50 || (rule?.type === 'enum' && !rule.values?.includes(value)))) invalid['spec:' + key] = 'Pick an existing value or use 50 characters or fewer.';
    }
    setErrors(invalid);
    if (Object.keys(invalid).length || !definition) return;
    const specifications = Object.fromEntries(definition.allowed_specs.flatMap(key => {
      const value = specs[key]?.trim();
      if (!value) return [];
      return [[key, definition.field_rules[key]?.type === 'number' ? Number(value) : value]];
    }));
    for (const key of definition.allowed_specs) {
      const value = specs[key]?.trim(), rule = definition.field_rules[key];
      if (value && rule?.type === 'choice' && !rule.values?.includes(value)) {
        const saved = await authorized<{value: string}>('/supplier/specification-values', 'POST', {category, itemType: definition.item_type, key, value});
        specifications[key] = saved.value;
      }
    }
    const shared = {
      name: fields.name.trim(), brand: fields.brand.trim(), description: fields.description.trim(),
      category, itemType: itemType.trim(), saleUnit: unit.trim(), countryOfOrigin: origin,
      specifications, piecesPerPack: Number(fields.pieces), imagePaths: photos.map(photo => photo.path),
      pricePerPack: fields.price, stock: Number(fields.stock), maxDeliverableQty: Number(fields.cap),
    };
    if (product) await authorized('/supplier/products/' + product.product_id, 'PATCH', {...shared, expectedStock: product.stock});
    else await authorized('/supplier/products', 'POST', shared);
    onSaved();
  }

  async function changeStatus(remove = false) {
    if (!product) return;
    if (remove) await authorized('/supplier/products/' + product.product_id, 'DELETE');
    else await authorized('/supplier/products/' + product.product_id + '/status', 'PATCH', {status: product.status === 'inactive' ? 'active' : 'inactive'});
    onSaved();
  }
  const saleName = unit.split(' ')[0]?.toLowerCase() || 'pack';
  function resetDefinition() {
    setSpecs({});
    setConfirmedSpecs({});
    setUnit('');
    setOrigin('');
  }
  return <Screen title={product ? 'Edit product' : 'Add product'} keyboardAware onBack={() => { if (!busy) onBack(); }}
    header={feedback ? <Banner tone="error" title={feedback} /> : undefined}
    overlay={<ConfirmDialog visible={confirmRemove} title="Remove this product?" message="Buyers will no longer see it. Carts that hold it show it as unavailable. Placed orders are not changed." confirmLabel="Remove product" cancelLabel="Keep product" destructive onCancel={() => setConfirmRemove(false)} onConfirm={() => {setConfirmRemove(false); void run(() => changeStatus(true));}} />}
    footer={<ActionBar><Button label={busy ? 'Saving…' : offline ? 'Try again' : 'Save product'} disabled={busy} onPress={() => void run(offline ? lastOperation.current : save)} />{product ? <View style={styles.row}><Button style={styles.flex} label={product.status === 'inactive' ? 'Set active' : 'Set inactive'} type="secondary" disabled={busy} onPress={() => void run(() => changeStatus())} /><Button style={styles.flex} label="Remove product" type="destructive" disabled={busy} onPress={() => setConfirmRemove(true)} /></View> : null}</ActionBar>}>
    {product?.open_order_count ? <Banner tone="info" title={`This product is in ${product.open_order_count} open ${product.open_order_count === 1 ? 'order' : 'orders'}`} message="Placed orders keep their price and details. Your changes apply to new orders only." /> : null}
    <Card title="Photos (at least one)" style={styles.card}>
      <View style={styles.photos}>
        {photos.map((photo, index) => <View key={photo.path} style={styles.photo}>
          <ProductPhoto path={photo.path} label={index === 0 ? 'Cover photo' : photo.name} />
          <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${photo.name}`} disabled={busy} onPress={() => setPhotos(previous => previous.filter(item => item.path !== photo.path))} style={styles.remove}><Icon name="close" size={16} /></Pressable>
        </View>)}
        {photos.length < 9 ? <Pressable accessibilityRole="button" accessibilityLabel="Add product photo" disabled={busy} onPress={() => void run(attach)} style={styles.addPhoto}><Icon name="add" /><Text style={styles.helper}>Add</Text></Pressable> : null}
      </View>
      <FieldError message={photoError ?? errors.photos} />
      <Text style={styles.helper}>JPG or PNG, up to 5 MB each. {photos.length} of 9 added. The first photo is the cover.</Text>
    </Card>
    <Card title="Product details" style={styles.card}>
      <TextField maxLength={150} error={errors.name} label="Product name" value={fields.name} disabled={busy} onChangeText={name => setFields(previous => ({...previous, name}))} />
      <ChoiceValueField error={errors.brand} label="Brand" value={fields.brand} disabled={busy}
        endpoint="/supplier/brands/suggestions" confirmed={Boolean(fields.brand && choiceTextKey(fields.brand) === choiceTextKey(confirmedBrand))}
        onConfirm={setConfirmedBrand} onChange={brand => setFields(previous => ({...previous, brand}))} />
      <TextField label="Condition" value="New" disabled />
      <SelectField error={errors.category} label="Category" options={[...new Set(definitions.map(row => row.category))]} value={category || null} disabled={busy}
        onChange={value => {setCategory(value ?? ''); setType(''); resetDefinition();}} />
      {category ? <EditableChoice key={category} label="Item type" error={errors.itemType} options={definitions.filter(row => row.category === category && !['Other', 'physical'].includes(row.item_type)).map(row => row.item_type)} value={itemType} maxLength={50} disabled={busy} onChange={value => {setType(value); resetDefinition();}} /> : null}
      <TextArea maxLength={2000} error={errors.description} label="Description (details only)" value={fields.description} editable={!busy} onChangeText={description => setFields(previous => ({...previous, description}))} />
    </Card>
      <Card title="Price and stock" style={styles.card}>
        <View style={styles.row}>
          <View style={styles.flex}><EditableChoice key={category + itemType} label="Sale unit" error={errors.unit} options={definition?.sale_units ?? []} value={unit} maxLength={30} disabled={busy || !definition} onChange={setUnit} /></View>
          <View style={styles.flex}><TextField label={`Price per ${saleName} (₱)`} error={errors.price} value={fields.price} disabled={busy} keyboardType="decimal-pad" onChangeText={price => setFields(previous => ({...previous, price}))} /></View>
        </View>
        <TextField label={`Pieces per ${saleName}`} error={errors.pieces} value={fields.pieces} disabled={busy} keyboardType="number-pad" onChangeText={pieces => setFields(previous => ({...previous, pieces}))} />
        <TextField label={`Available stock (${saleName}s)`} error={errors.stock} value={fields.stock} disabled={busy} keyboardType="number-pad" onChangeText={stock => setFields(previous => ({...previous, stock}))} />
        <TextField label={`Maximum deliverable quantity (${saleName}s)`} error={errors.cap} value={fields.cap} disabled={busy} keyboardType="number-pad" onChangeText={cap => setFields(previous => ({...previous, cap}))} />
        <Text style={styles.helper}>Stock of 0 shows Out of stock to buyers. Buyers cannot order more than the maximum deliverable quantity. Enter 0 if this product is pickup only.</Text>
      </Card>
      {definition?.allowed_specs.map(key => <LiveSpecification key={category + ':' + definition.item_type + ':' + key}
        category={category} itemType={definition.item_type} specKey={key} rule={definition.field_rules[key]}
        value={specs[key] ?? ''} disabled={busy} error={errors['spec:' + key]}
        confirmed={Boolean(specs[key] && choiceTextKey(specs[key]) === choiceTextKey(confirmedSpecs[key] ?? ''))}
        onConfirm={value => setConfirmedSpecs(previous => ({...previous, [key]: value}))}
        onChange={value => setSpecs(previous => ({...previous, [key]: value}))} />)}
      <Card title="Origin" style={styles.card}><SelectField error={errors.origin} label="Country of origin" options={definition?.field_rules.$countryOfOrigin?.values ?? []} value={origin || null} disabled={busy || !definition} onChange={value => setOrigin(value ?? '')} /></Card>
  </Screen>;
}

function EditableChoice({label, options, value, onChange, disabled, maxLength, error}: {
  label: string; options: string[]; value: string; onChange: (value: string) => void; disabled: boolean; maxLength: number; error?: string;
}) {
  const [custom, setCustom] = useState(Boolean(value && !options.includes(value)));
  const enter = 'Enter another…';
  return <View style={{gap: 8}}>
    {custom ? <>
      <TextField error={error} label={label} placeholder={`Type ${label.toLowerCase()}`} value={value} maxLength={maxLength} disabled={disabled} onChangeText={onChange} />
      <Button compact type="secondary" label="Choose from options" disabled={disabled} onPress={() => {setCustom(false); onChange('');}} />
    </> : <SelectField error={error} label={label} options={[...options, enter]} value={value || null} disabled={disabled}
      onChange={next => {if (next === enter) {setCustom(true); onChange('');} else onChange(next);}} />}
  </View>;
}

const styles = StyleSheet.create({
  card: {gap: 16},
  photos: {flexDirection: 'row', flexWrap: 'wrap', gap: 8}, photo: {width: 72, height: 72},
  remove: {position: 'absolute', top: 0, right: 0, backgroundColor: CanvasColors.surfaceDefault, borderRadius: 12, padding: 4},
  addPhoto: {width: 72, height: 72, alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 1, borderStyle: 'dashed', borderColor: CanvasColors.borderControl, borderRadius: 8},
  helper: {...CanvasType.helper, color: CanvasColors.textSecondary}, row: {flexDirection: 'row', gap: 12}, flex: {flex: 1, minWidth: 0},
});
