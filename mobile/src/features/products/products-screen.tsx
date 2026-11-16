import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Banner, Button, DemoStatePicker, Screen } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { products } from './products-store';

const STATES = [
  { key: 'ready', label: 'Store ready' },
  { key: 'incomplete', label: 'Store setup incomplete' },
] as const;
type StateKey = (typeof STATES)[number]['key'];

/**
 * SCR-S-05 Products (tab root). S4.2 part: Add product, and the Store setup incomplete state
 * (Figma 2513:22919, AC-S-057): Add product disabled with "Go to Store setup".
 * The full list with filters and the empty state come with S4.4.
 */
export function ProductsScreen() {
  const list = products.use();
  const [state, setState] = useState<StateKey>('ready');
  const incomplete = state === 'incomplete';

  return (
    <Screen
      title="Products"
      topAction={
        <Button label="Add product" compact disabled={incomplete} onPress={() => router.push('/seller-product/new')} />
      }
      header={<DemoStatePicker states={STATES} value={state} onChange={setState} />}>
      {incomplete ? (
        <Banner tone="warning" title="Finish your store setup first" message="You can add products after your store details are complete.">
          <Button label="Go to Store setup" type="secondary" compact onPress={() => router.navigate('/seller-store')} />
        </Banner>
      ) : null}
      {list.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/seller-product/[productId]', params: { productId: p.id } })}
          style={styles.row}>
          <Text style={[CanvasType.sectionTitle, styles.name]}>{p.name}</Text>
          <Text style={[CanvasType.helper, styles.muted]}>
            {formatPeso(p.price)} / {p.saleUnit.split(' ')[0].toLowerCase()} · {p.stock} in stock
          </Text>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    padding: 16,
    gap: 4,
  },
  name: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
