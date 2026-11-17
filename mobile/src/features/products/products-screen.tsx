import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Banner,
  BottomSheet,
  Button,
  EmptyState,
  Icon,
  Screen,
  StatusChip,
  type StatusTone,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { productImage } from '@/features/catalog/product-images';
import { formatPeso } from '@/utils/format';

import { CATEGORIES } from './catalog';
import { products, type Product } from './products-store';

const STATES = [
  { key: 'ready', label: 'Products' },
  { key: 'empty', label: 'Empty' },
  { key: 'incomplete', label: 'Store setup incomplete' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

const STATUS_FILTERS = ['All', 'Active', 'Inactive', 'Out of stock'] as const;
type StatusFilter = (typeof STATUS_FILTERS)[number];

/** `Status / Product` (style guide 7.5): stock 0 shows Out of stock. Flagged is a later release. */
function productStatus(p: Product): { label: string; tone: StatusTone } {
  if (p.status === 'Inactive') return { label: 'Inactive', tone: 'neutral' };
  if (p.stock === 0) return { label: 'Out of stock', tone: 'error' };
  return { label: 'Active', tone: 'success' };
}

/**
 * SCR-S-05 Products (tab root): Default with Category and Status filters (Figma 2513:22840, S4.4),
 * Empty (2513:22903) and Store setup incomplete (2513:22919, S4.2). Rows open the edit form (S4.3).
 * Flagged (2513:22941) is a later release and is not built.
 */
export function ProductsScreen() {
  const list = products.useValue();
  const [state, setState] = useState<StateKey>('ready');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState<StatusFilter>('All');
  const [sheet, setSheet] = useState<'category' | 'status' | null>(null);
  const incomplete = state === 'incomplete';

  const shown =
    state === 'empty'
      ? []
      : list.filter(
          (p) => (category === 'All' || p.category === category) && (status === 'All' || productStatus(p).label === status),
        );
  const filtered = category !== 'All' || status !== 'All';

  const sheetOptions = sheet === 'category' ? ['All', ...CATEGORIES.map((c) => c.name)] : [...STATUS_FILTERS];
  const sheetValue = sheet === 'category' ? category : status;

  return (
    <Screen
      title="Products"
      topAction={
        <Button label="Add product" compact disabled={incomplete} onPress={() => router.push('/seller-product/new')} />
      }
      header={
        <>
          {state === 'empty' ? null : (
            <View style={styles.filters}>
              <FilterButton label={`Category: ${category}`} onPress={() => setSheet('category')} />
              <FilterButton label={`Status: ${status}`} onPress={() => setSheet('status')} />
            </View>
          )}
        </>
      }>
      {incomplete ? (
        <Banner tone="warning" title="Finish your store setup first" message="You can add products after your store details are complete.">
          <Button label="Go to Store setup" type="secondary" compact onPress={() => router.navigate('/seller-store')} />
        </Banner>
      ) : null}

      {shown.length === 0 ? (
        filtered && state !== 'empty' ? (
          <EmptyState
            icon="inventory_2"
            title="No products match"
            message="Change the filters to see more products."
            actionLabel="Clear filters"
            onAction={() => {
              setCategory('All');
              setStatus('All');
            }}
          />
        ) : (
          <EmptyState
            icon="inventory_2"
            title="No products yet"
            message="Add your first product so buyers can find it in your store."
            actionLabel={incomplete ? undefined : 'Add product'}
            onAction={() => router.push('/seller-product/new')}
          />
        )
      ) : (
        <View style={styles.list}>
          {shown.map((p, index) => {
            const chip = productStatus(p);
            const unit = p.saleUnit.split(' ')[0].toLowerCase();
            return (
              <Pressable
                key={p.id}
                accessibilityRole="button"
                accessibilityLabel={`${p.name}, ${chip.label}`}
                onPress={() => router.push({ pathname: '/seller-product/[productId]', params: { productId: p.id } })}
                style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && styles.pressed]}>
                <View style={styles.thumb}>
                  {productImage(p.id) ? (
                    <Image source={productImage(p.id)} contentFit="cover" style={styles.thumbImage} />
                  ) : (
                    <Icon name="photo" color={CanvasColors.textSecondary} />
                  )}
                </View>
                <View style={styles.flex}>
                  <Text style={[CanvasType.sectionTitle, styles.name]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <Text style={[CanvasType.helper, styles.muted]}>{p.category}</Text>
                  <Text style={[CanvasType.helper, styles.muted]}>
                    {formatPeso(p.price)} / {unit} · {p.stock.toLocaleString('en-US')} in stock
                  </Text>
                </View>
                <StatusChip label={chip.label} tone={chip.tone} />
              </Pressable>
            );
          })}
        </View>
      )}

      <BottomSheet visible={sheet !== null} title={sheet === 'category' ? 'Category' : 'Status'} onClose={() => setSheet(null)}>
        {sheetOptions.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: option === sheetValue }}
            onPress={() => {
              if (sheet === 'category') setCategory(option);
              else setStatus(option as StatusFilter);
              setSheet(null);
            }}
            style={styles.option}>
            <Text style={[CanvasType.body, styles.name]}>{option}</Text>
            {option === sheetValue ? <Icon name="check" color={CanvasColors.actionPrimary} /> : null}
          </Pressable>
        ))}
      </BottomSheet>
    </Screen>
  );
}

function FilterButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.filter}>
      <Text style={[CanvasType.label, styles.name]} numberOfLines={1}>
        {label}
      </Text>
      <Icon name="expand_more" size={18} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  filter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    maxWidth: '60%',
  },
  list: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: CanvasColors.borderSubtle,
  },
  pressed: {
    backgroundColor: CanvasColors.bgPrimary,
  },
  thumbImage: {
    width: 56,
    height: 56,
  },
  thumb: {
    overflow: 'hidden',
    width: 56,
    height: 56,
    borderRadius: 6,
    backgroundColor: CanvasColors.bgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
});
