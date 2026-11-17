import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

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
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { deliveryAddress } from '@/features/buyer-profile';
import { addToCart as addLine } from '@/features/cart/cart-store';
import { formatPeso } from '@/utils/format';

import { leadLabel, productById, supplierById } from './catalog-data';
import { CoverageChip } from './coverage-chip';
import { productImage } from './product-images';

type StateKey = 'default' | 'out-of-stock';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'out-of-stock', label: 'Out of stock' },
] as const;

const PHOTO_COUNT = 3;

/**
 * SCR-B-04 Product details (B3.1). Default (Figma 2513:15555) and Out of stock (2513:15885).
 * Includes the B4.2 quantity limit (2513:15817): the stepper stops at the stock and names it.
 * B4.1 adds Added to cart (2513:15747: success toast with a View cart shortcut) and
 * Out of reach (2513:15649: message, Add to cart off).
 * The Flag link and frames, Reviews and Message supplier are later releases and are not built.
 */
export function ProductDetailsScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const product = productById(productId);
  const supplier = supplierById(product?.supplierId);
  const address = deliveryAddress.useValue();
  const [demo, setDemo] = useState<StateKey>(product && product.stock <= 0 ? 'out-of-stock' : 'default');
  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(0);
  const image = product ? productImage(product.id) : undefined;
  const toast = useToast();

  const back = () => (router.canGoBack() ? router.back() : router.replace('/home'));

  if (!product || !supplier) {
    return (
      <Screen title="Product details" onBack={back}>
        <EmptyState
          icon="inventory_2"
          title="This product is unavailable"
          message="It may have been removed by the supplier."
          actionLabel="Browse products"
          onAction={() => router.dismissTo('/home')}
        />
      </Screen>
    );
  }

  const outOfStock = demo === 'out-of-stock';
  const stock = outOfStock ? 0 : product.stock;
  const atLimit = !outOfStock && quantity >= stock;
  const invalid = quantity < 1;
  const error = outOfStock
    ? undefined
    : quantity > stock || atLimit
      ? `Only ${stock} ${product.unitPlural} available`
      : invalid
        ? 'Enter a quantity of 1 or more'
        : undefined;

  const city = address?.includes('Antipolo') ? 'Antipolo City' : 'your address';
  const feeLine =
    supplier.coverage === 'delivers'
      ? `Delivery fee to ${city}: ${formatPeso(supplier.deliveryFee)}`
      : supplier.coverage === 'pickup'
        ? 'Pickup at the store only. No delivery fee.'
        : 'This store does not deliver to your address.';

  const outOfReach = Boolean(address) && supplier.coverage === 'out';

  function addToCart() {
    addLine(product!.id, quantity);
    toast.show(`Added to cart: ${quantity} ${quantity === 1 ? product!.unit : product!.unitPlural}`);
  }

  return (
    <Screen
      title="Product details"
      onBack={back}
      footer={
        <ActionBar>
          <View style={styles.footerRow}>
            <View style={styles.flex}>
              <Text style={[CanvasType.helper, styles.muted]}>Item subtotal</Text>
              <Text style={[CanvasType.sectionTitle, styles.text]}>
                {formatPeso(outOfStock ? 0 : product.price * Math.max(Math.min(quantity, stock), 0))}
              </Text>
            </View>
            <Button label="Add to cart" disabled={outOfStock || invalid || outOfReach} onPress={addToCart} style={styles.flex} />
          </View>
        </ActionBar>
      }
      overlay={
        toast.message ? (
          <View style={styles.snack} accessibilityLiveRegion="polite">
            <Icon name="check_circle" size={20} color={CanvasColors.statusSuccessBorder} />
            <Text style={[CanvasType.bodySmall, styles.snackText]}>{toast.message}</Text>
            <Text
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/cart/[supplierId]', params: { supplierId: supplier.id } })}
              style={[CanvasType.label, styles.snackAction]}>
              View cart
            </Text>
          </View>
        ) : null
      }>
      <View>
        <View style={styles.photo} accessibilityLabel={`Photo ${photo + 1} of ${PHOTO_COUNT}`}>
          {image ? (
            <Image source={image} contentFit="cover" style={styles.photoImage} />
          ) : (
            <Icon name="photo" size={48} color={CanvasColors.textDisabled} />
          )}
          <Text style={[CanvasType.helper, styles.counter]}>
            {photo + 1} / {PHOTO_COUNT}
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbs}>
          {Array.from({ length: PHOTO_COUNT }, (_, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={`Show photo ${i + 1}`}
              onPress={() => setPhoto(i)}
              style={[styles.thumb, i === photo && styles.thumbActive]}>
              {image ? <Image source={image} contentFit="cover" style={styles.thumbImage} /> : null}
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {outOfReach ? (
        <Banner
          tone="warning"
          title="This store does not deliver to your address"
          message="Change your delivery address or browse stores that deliver to you."
        />
      ) : null}

      <Card>
        <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[CanvasType.heading, styles.price]}>{formatPeso(product.price)}</Text>
          <Text style={[CanvasType.bodySmall, styles.muted]}>/ {product.unit}</Text>
          <StatusChip label={outOfStock ? 'Out of stock' : 'In stock'} tone={outOfStock ? 'error' : 'success'} />
        </View>
        <Text style={[CanvasType.helper, styles.muted]}>Item price set by the supplier</Text>
        {address ? <CoverageChip coverage={supplier.coverage} /> : null}
        <Text style={[CanvasType.bodySmall, styles.text]}>{address ? feeLine : 'Set your delivery address to see the delivery fee.'}</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>{product.description}</Text>
      </Card>

      <Card>
        <View style={styles.storeRow}>
          <View style={styles.logo}>
            <Text style={[CanvasType.label, styles.logoText]}>{supplier.name.charAt(0)}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={[CanvasType.label, styles.text]}>{supplier.name}</Text>
            <Text style={[CanvasType.helper, styles.muted]}>
              {supplier.city} | {leadLabel(supplier.leadDays)}
            </Text>
          </View>
          <Text
            accessibilityRole="link"
            onPress={() => router.push({ pathname: '/store/[storeId]', params: { storeId: supplier.id } })}
            style={[CanvasType.label, styles.link]}>
            View store ›
          </Text>
        </View>
      </Card>

      <Card>
        <QuantityStepper
          label={`Quantity (${product.unitPlural})`}
          value={outOfStock ? 0 : quantity}
          min={1}
          max={stock}
          disabled={outOfStock}
          onChange={(value) => setQuantity(Math.min(value, stock))}
          error={error}
        />
        <Text style={[CanvasType.helper, styles.muted]}>
          {stock} {product.unitPlural} available
        </Text>
      </Card>

      <Card title="Specifications">
        <InfoRow label="Category" value={product.category} />
        <Divider />
        {product.specs.map((s) => (
          <InfoRow key={s.name} label={s.name} value={s.value} />
        ))}
        <Divider />
        <InfoRow label="Available stock" value={`${stock} ${product.unitPlural}`} />
        <InfoRow label={`Price per ${product.unit}`} value={formatPeso(product.price)} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  photoImage: {
    ...StyleSheet.absoluteFill,
    borderRadius: CanvasRadius.card,
  },
  thumbImage: {
    flex: 1,
    borderRadius: 6,
  },
  photo: {
    height: 220,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.buttonDisabledFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counter: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    color: CanvasColors.actionOnPrimary,
    backgroundColor: CanvasColors.scrim,
  },
  thumbs: {
    gap: 8,
    paddingTop: 8,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: CanvasColors.buttonDisabledFill,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: {
    borderColor: CanvasColors.brandOrange,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
  },
  price: {
    color: CanvasColors.textPrimary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: CanvasColors.bgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: CanvasColors.actionPrimary,
  },
  snack: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 120,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: CanvasColors.toastBg,
  },
  snackText: {
    flex: 1,
    color: CanvasColors.actionOnPrimary,
  },
  snackAction: {
    color: CanvasColors.brandOrange,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  flex: {
    flex: 1,
  },
});
