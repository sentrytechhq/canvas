import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, EmptyState, Screen, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { deliveryAddress } from '@/features/buyer-profile';

import { PRODUCTS, supplierById } from './catalog-data';
import { CoverageChip } from './coverage-chip';
import { ProductCard } from './product-card';
import { ProductGrid } from './product-grid';

type StateKey = 'default' | 'expired' | 'empty' | 'unavailable' | 'loading';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'expired', label: 'Permit expired' },
  { key: 'empty', label: 'No products yet' },
  { key: 'unavailable', label: 'Store unavailable' },
  { key: 'loading', label: 'Loading' },
] as const;

/**
 * SCR-B-03 Supplier store (B2.3). Frames: Default 2513:15393, Permit expired 2698:81,
 * No products yet 2513:15478, Store unavailable 2513:15507, Loading 2513:15536.
 * The rating is left out: reviews are a later release (spec gap 1; Figma hides it too).
 * S2.1 "View store as a buyer" renders this screen with `previewId`.
 */
export function StoreScreen({ previewId }: { previewId?: string } = {}) {
  const params = useLocalSearchParams<{ storeId: string }>();
  const storeId = previewId ?? params.storeId;
  const [demo, setDemo] = useState<StateKey>('default');
  const address = deliveryAddress.useValue();
  const store = supplierById(storeId);
  const products = PRODUCTS.filter((p) => p.supplierId === storeId);

  const back = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  const picker = null;

  if (!store || demo === 'unavailable') {
    return (
      <Screen title={store?.name ?? 'Store'} onBack={back}>
        {picker}
        <EmptyState
          icon="storefront"
          title="This store is unavailable"
          message="The supplier isn’t taking orders right now. Browse other suppliers instead."
          actionLabel="Browse products"
          onAction={() => router.dismissTo('/home')}
        />
      </Screen>
    );
  }

  const expired = demo === 'expired';
  const shown = demo === 'empty' ? [] : products;

  return (
    <Screen title={store.name} onBack={back}>
      {picker}
      <View style={styles.banner} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text style={[CanvasType.helper, styles.muted]}>Store banner image</Text>
      </View>
      <Card>
        <View style={styles.head}>
          <View style={styles.logo}>
            <Text style={[CanvasType.heading, styles.logoText]}>{store.name.charAt(0)}</Text>
          </View>
          <View style={styles.headText}>
            <Text style={[CanvasType.sectionTitle, styles.text]} accessibilityRole="header">
              {store.name}
            </Text>
            {address ? <CoverageChip coverage={store.coverage} /> : null}
          </View>
        </View>
        <Text style={[CanvasType.bodySmall, styles.text]}>{store.description}</Text>
        {(
          [
            ['Address', store.address],
            ['Contact', store.contact],
            ['Hours', store.hours],
          ] as const
        ).map(([label, value]) => (
          <View key={label} style={styles.infoRow}>
            <Text style={[CanvasType.helper, styles.muted, styles.infoLabel]}>{label}</Text>
            <Text style={[CanvasType.helper, styles.text, styles.infoValue]}>{value}</Text>
          </View>
        ))}
        <View style={styles.permit}>
          <Text style={[CanvasType.helper, expired ? styles.error : styles.text]}>
            {expired ? 'Business permit expired' : 'Business permit on file · Not verified by Canvas'}
          </Text>
          <Text style={[CanvasType.helper, styles.muted]}>Test prototype: suppliers are not verified by Canvas</Text>
        </View>
      </Card>

      <Text style={[CanvasType.sectionTitle, styles.text]} accessibilityRole="header">
        Products
      </Text>
      {demo === 'loading' ? (
        <View style={styles.skeletons} accessibilityLabel="Loading products">
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : shown.length === 0 ? (
        <EmptyState icon="inventory_2" title="No products yet" message="This store has not added products. Check back later." />
      ) : (
        <ProductGrid>
          {shown.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              showCoverage={false}
              onPress={() => router.push({ pathname: '/product/[productId]', params: { productId: p.id } })}
            />
          ))}
        </ProductGrid>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 96,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.buttonDisabledFill,
    justifyContent: 'flex-end',
    padding: 12,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headText: {
    flex: 1,
    gap: 4,
    alignItems: 'flex-start',
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: CanvasColors.actionOnPrimary,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  infoLabel: {
    width: 56,
  },
  infoValue: {
    flex: 1,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  error: {
    color: CanvasColors.statusErrorText,
    fontWeight: '500',
  },
  permit: {
    padding: 12,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.buttonDisabledFill,
    gap: 4,
  },
  skeletons: {
    gap: 12,
  },
});
