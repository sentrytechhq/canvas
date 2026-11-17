import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  Divider,
  EmptyState,
  Icon,
  InfoRow,
  QuantityStepper,
  Screen,
  StatusChip,
} from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { cartLines, removeLine, setLineQty, supplierCarts } from './cart-store';
import { productImage } from '@/features/catalog/product-images';
import { StepBar } from './step-bar';

type StateKey = 'default' | 'address' | 'unavailable' | 'price' | 'invalid';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'address', label: 'Address changed' },
  { key: 'unavailable', label: 'Item unavailable' },
  { key: 'price', label: 'Price changed' },
  { key: 'invalid', label: 'Invalid quantity' },
] as const;

const NEW_PRICE = 360;
const QTY_ERROR = 'Enter a whole number of 1 or more';

/**
 * SCR-B-05 Cart for one supplier (B4.1). Frames: Default 2513:16221, Address changed 2513:16342,
 * Item unavailable 2513:16429, Price changed 2513:16492, Invalid quantity 2747:41697.
 * One supplier cart is one order, so "Two suppliers" (2513:16279) is shown on All carts.
 * No bottom bar on this screen. "Cart from costing" is not built (Project Costing removed).
 */
export function CartScreen() {
  const { supplierId } = useLocalSearchParams<{ supplierId: string }>();
  const lines = cartLines.useValue();
  const cart = supplierCarts(lines).find((c) => c.supplier.id === supplierId);
  const [demo, setDemo] = useState<StateKey>('default');
  const [qtyErrors, setQtyErrors] = useState<Record<string, string | undefined>>({});

  const back = () => (router.canGoBack() ? router.back() : router.replace('/carts'));

  if (!cart) {
    return (
      <Screen title="Cart" onBack={back}>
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

  const { supplier } = cart;
  const unavailableId = demo === 'unavailable' ? cart.items[cart.items.length - 1]?.productId : undefined;
  const outOfReach = demo === 'address';
  const priceChangedId = demo === 'price' ? cart.items[0]?.productId : undefined;
  const active = cart.items.filter((l) => l.productId !== unavailableId);
  const gone = cart.items.filter((l) => l.productId === unavailableId);
  const priceOf = (id: string, base: number) => (id === priceChangedId ? NEW_PRICE : base);
  const itemsSubtotal = active.reduce((sum, l) => sum + priceOf(l.productId, l.product.price) * l.qty, 0);
  const fee = supplier.coverage === 'delivers' && !outOfReach ? supplier.deliveryFee : 0;
  const total = itemsSubtotal + fee;
  const canOrder = active.length > 0 && !outOfReach;

  function changeQty(id: string, value: number, stock: number) {
    if (!Number.isInteger(value) || value < 1) {
      setQtyErrors((e) => ({ ...e, [id]: QTY_ERROR }));
      return;
    }
    if (value > stock) {
      setLineQty(id, stock);
      setQtyErrors((e) => ({ ...e, [id]: `Only ${stock} available` }));
      return;
    }
    setQtyErrors((e) => ({ ...e, [id]: undefined }));
    setLineQty(id, value);
  }

  function chooseDemo(key: StateKey) {
    setDemo(key);
    const first = cart?.items[0]?.productId;
    setQtyErrors(key === 'invalid' && first ? { [first]: QTY_ERROR } : {});
  }

  const firstPriceItem = cart.items.find((l) => l.productId === priceChangedId);

  return (
    <Screen
      title="Cart"
      onBack={back}
      header={<StepBar current="Cart" />}
      footer={
        <ActionBar>
          <View style={styles.totalRow}>
            <Text style={[CanvasType.bodySmall, styles.muted]}>Total (incl. fees)</Text>
            <Text style={[CanvasType.title, styles.text]}>{formatPeso(total)}</Text>
          </View>
          <Divider />
          <Button
            label="Place order"
            fullWidth
            disabled={!canOrder}
            onPress={() => router.push({ pathname: '/checkout/delivery', params: { supplierId: supplier.id } })}
          />
        </ActionBar>
      }>

      {outOfReach ? (
        <Banner
          tone="warning"
          title="We checked your cart for your new address"
          message="This store does not deliver to your address. Change your address or remove these items."
        />
      ) : null}
      {gone.length ? (
        <Banner
          tone="warning"
          title="Some items are no longer available"
          message="They were moved below and won’t be included at checkout."
        />
      ) : null}
      {firstPriceItem ? (
        <Banner
          tone="info"
          title="A price changed"
          message={`${firstPriceItem.product.name} is now ${formatPeso(NEW_PRICE)} / ${firstPriceItem.product.unit}. Check your total before you continue.`}
        />
      ) : null}

      <Card>
        <View style={styles.storeRow}>
          <Icon name="storefront" size={20} color={CanvasColors.textPrimary} />
          <Text style={[CanvasType.sectionTitle, styles.text, styles.flex]}>{supplier.name}</Text>
          <Text
            accessibilityRole="link"
            onPress={() => router.push({ pathname: '/store/[storeId]', params: { storeId: supplier.id } })}
            style={[CanvasType.label, styles.link]}>
            Store
          </Text>
        </View>
        {active.map((line) => {
          const price = priceOf(line.productId, line.product.price);
          const changed = line.productId === priceChangedId;
          return (
            <View key={line.productId} style={styles.line}>
              <Divider />
              <View style={styles.lineTop}>
                <View style={styles.thumb}>
                  {productImage(line.productId) ? (
                    <Image source={productImage(line.productId)} contentFit="cover" style={styles.thumbImage} />
                  ) : (
                    <Icon name="photo" size={24} color={CanvasColors.textDisabled} />
                  )}
                </View>
                <View style={styles.flex}>
                  <Text style={[CanvasType.label, styles.text]}>{line.product.name}</Text>
                  <Text style={[CanvasType.helper, styles.muted]}>{line.product.description}</Text>
                  <View style={styles.priceRow}>
                    {changed ? (
                      <Text style={[CanvasType.helper, styles.oldPrice]}>{formatPeso(line.product.price)}</Text>
                    ) : null}
                    <Text style={[CanvasType.bodySmall, styles.text]}>
                      {formatPeso(price)} / {line.product.unit}
                    </Text>
                  </View>
                  {outOfReach ? <StatusChip label="Out of reach" tone="neutral" /> : null}
                </View>
              </View>
              <QuantityStepper
                label={`Quantity (${line.product.unitPlural})`}
                hideLabel
                value={line.qty}
                max={line.product.stock}
                onChange={(v) => changeQty(line.productId, v, line.product.stock)}
                error={qtyErrors[line.productId]}
              />
              <View style={styles.lineBottom}>
                <Text accessibilityRole="button" onPress={() => removeLine(line.productId)} style={[CanvasType.label, styles.removeLink]}>
                  Remove
                </Text>
                <Text style={[CanvasType.bodySmall, styles.muted]}>
                  Subtotal <Text style={[CanvasType.sectionTitle, styles.text]}>{formatPeso(price * line.qty)}</Text>
                </Text>
              </View>
            </View>
          );
        })}
        <Divider />
        <Text accessibilityRole="button" onPress={() => router.dismissTo('/home')} style={[CanvasType.label, styles.link]}>
          + Add more items
        </Text>
      </Card>

      {gone.length ? (
        <Card title="No longer available">
          {gone.map((line) => (
            <View key={line.productId} style={styles.goneRow}>
              <Text style={[CanvasType.bodySmall, styles.muted, styles.flex]}>{line.product.name}</Text>
              <Text accessibilityRole="button" onPress={() => removeLine(line.productId)} style={[CanvasType.label, styles.remove]}>
                Remove
              </Text>
            </View>
          ))}
        </Card>
      ) : null}

      <Card title="Order summary">
        <InfoRow label="Items subtotal" value={formatPeso(itemsSubtotal)} />
        <InfoRow
          label="Delivery fee"
          value={supplier.coverage === 'pickup' ? 'Pickup, no fee' : outOfReach ? 'Not available' : formatPeso(fee)}
        />
        <Divider />
        <InfoRow label="Total" value={formatPeso(total)} strong />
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
  remove: {
    color: CanvasColors.statusErrorText,
  },
  removeLink: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
  },
  flex: {
    flex: 1,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  line: {
    gap: 12,
  },
  lineTop: {
    flexDirection: 'row',
    gap: 12,
  },
  thumbImage: {
    width: 72,
    height: 72,
  },
  thumb: {
    overflow: 'hidden',
    width: 72,
    height: 72,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.buttonDisabledFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  oldPrice: {
    color: CanvasColors.textSecondary,
    textDecorationLine: 'line-through',
  },
  lineBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
