import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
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
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';
import { formatPeso } from '@/utils/format';
import { CartIcon } from '@/features/cart/cart-assets';

import { CoverageChip } from './coverage-chip';
import { ShopBottomNav } from './shop-state';
import { catalogProduct, type ProductRecord } from './live-catalog';

/**
 * SCR-B-04 Product details (B3.1). Default (Figma 2513:15555) and Out of stock (2513:15885).
 * Includes the B4.2 quantity limit (2513:15817): the stepper stops at the stock and names it.
 * B4.1 adds Added to cart (2513:15747: success toast with a View cart shortcut) and
 * Out of reach (2513:15649: message, Add to cart off).
 * The Flag link and frames, Reviews and Message supplier are later releases and are not built.
 */
export function ProductDetailsScreen() {
  const { productId, addressId } = useLocalSearchParams<{ productId: string; addressId?: string }>();
  const {data, loading, error: loadError, reload} = useCanvasData<ProductRecord>(productId ? '/catalog/products/' + encodeURIComponent(productId) + (addressId ? '?addressId=' + encodeURIComponent(addressId) : '') : null);
  const product = data && catalogProduct(data);
  const supplier = data && {id: data.store_id, name: data.store_name};
  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(0);
  const [adding, setAdding] = useState(false);
  const addingRequest = useRef(false);
  const [addFailed, setAddFailed] = useState(false);
  const images = product?.imageUrls ?? [];
  const image = images[photo] ?? images[0];
  const toast = useToast();

  const back = () => (router.canGoBack() ? router.back() : router.replace('/home'));

  if (!product || !supplier) {
    return (
      <Screen title="Product details" onBack={back}>
        <EmptyState
          icon="inventory_2"
          title={loading ? "Loading product…" : "This product is unavailable"}
          message={loadError ?? (loading ? 'Fetching the listing.' : 'This listing could not be found.')}
          actionLabel={loadError ? "Retry" : undefined}
          onAction={reload}
        />
      </Screen>
    );
  }

  const outOfStock = product.stock <= 0;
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

  async function addToCart() {
    if (!product || addingRequest.current || !Number.isInteger(quantity) || quantity < 1 || quantity > stock) return;
    addingRequest.current = true;
    setAddFailed(false);
    setAdding(true);
    try {
      await authorized('/buyer/cart/items', 'POST', { productId: product.id, quantity });
      toast.show('Added to cart');
    } catch (error) {
      setAddFailed(true);
      toast.show(errorMessage(error));
    } finally {
      addingRequest.current = false;
      setAdding(false);
    }
  }

  return (
    <Screen
      title="Product details"
      onBack={back}
      footer={<ShopBottomNav />}
      overlay={
        toast.message ? (
          <View style={styles.snack} accessibilityLiveRegion="polite">
            {addFailed ? <Icon name="error" size={20} color={CanvasColors.statusErrorBorder} /> : <CartIcon name="check" size={20} />}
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
        <View style={styles.photo} accessibilityLabel={`Photo ${photo + 1} of ${images.length}`}>
          {image ? (
            <Image source={image} contentFit="cover" style={styles.photoImage} />
          ) : (
            <Icon name="photo" size={48} color={CanvasColors.textDisabled} />
          )}
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbs}>
          {images.map((source, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={`Show photo ${i + 1}`}
              onPress={() => setPhoto(i)}
              style={[styles.thumb, i === photo && styles.thumbActive]}>
              {image ? <Image source={source} contentFit="cover" style={styles.thumbImage} /> : null}
            </Pressable>
          ))}
        </ScrollView>
      </View>



      <Card style={{padding: 16, gap: 12}}>
        <Text style={[CanvasType.title, styles.text, {fontSize: 22, lineHeight: 28}]} accessibilityRole="header">{product.name}</Text>
        <View style={styles.storeRow}>
          <View style={styles.logo}><Text style={[CanvasType.label, styles.logoText]}>{supplier.name.charAt(0)}</Text></View>
          <View style={styles.flex}><Text style={[CanvasType.label, styles.text]}>{supplier.name}</Text><Text style={[CanvasType.helper, styles.muted]}>{[data?.city_municipality, data?.province].filter(Boolean).join(', ')}</Text></View>
          <Text accessibilityRole="link" onPress={() => router.push({pathname: '/store/[storeId]', params: {storeId: supplier.id, ...(addressId ? {addressId} : {})}})} style={[CanvasType.helper, styles.link]}>View store ›</Text>
        </View>
        <View style={styles.priceRow}><Text style={[CanvasType.heading, styles.price]}>{formatPeso(product.price)}</Text><Text style={[CanvasType.bodySmall, styles.muted]}>/ {product.unit}</Text><StatusChip label={outOfStock ? 'Out of stock' : 'In stock'} tone={outOfStock ? 'error' : 'success'} /></View>
        <Text style={[CanvasType.helper, styles.muted]}>Item price set by the supplier</Text>
        {product.coverage ? <CoverageChip coverage={product.coverage} /> : null}
        {product.deliveryFee != null && product.deliveryCity ? <Text style={[CanvasType.helper, styles.muted]}>Delivery fee to {product.deliveryCity}: {formatPeso(Number(product.deliveryFee))}</Text> : null}
        <Text style={[CanvasType.bodySmall, styles.muted]}>{product.description}</Text>
        <QuantityStepper label={`Quantity (${product.unitPlural})`} value={outOfStock ? 0 : quantity} min={1} max={stock} disabled={outOfStock} onChange={value => setQuantity(Math.min(value, stock))} error={error} />
        <Text style={[CanvasType.helper, styles.muted]}>{stock} {product.unitPlural} available</Text>
        <View style={styles.footerRow}><Text style={[CanvasType.bodySmall, styles.muted, styles.flex]}>Item subtotal</Text><Text style={[CanvasType.sectionTitle, styles.text]}>{formatPeso(outOfStock ? 0 : product.price * Math.max(Math.min(quantity, stock), 0))}</Text></View>
        <Button loading={adding} label={adding ? 'Adding to cart…' : 'Add to cart'} disabled={outOfStock || invalid || quantity > stock || adding} onPress={addToCart} fullWidth />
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
    paddingTop: 16,
  },
  thumb: {
    width: 64,
    height: 100,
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
    borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: CanvasColors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: CanvasColors.actionOnPrimary,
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
