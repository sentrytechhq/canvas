import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Banner, Button, Card, EmptyState, Screen, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';

import { catalogProduct, type CatalogPage, type StoreRecord } from './live-catalog';
import { ProductCard } from './product-card';
import { ShopBottomNav, storeHours } from './shop-state';
import { CoverageChip } from './coverage-chip';
import { ProductGrid } from './product-grid';

/**
 * SCR-B-03 Supplier store (B2.3). Frames: Default 2513:15393, Permit expired 2698:81,
 * No products yet 2513:15478, Store unavailable 2513:15507, Loading 2513:15536.
 * The rating is left out: reviews are a later release (spec gap 1; Figma hides it too).
 * S2.1 "View store as a buyer" renders this screen with `previewId`.
 */
export function StoreScreen({ previewId }: { previewId?: string } = {}) {
  const params = useLocalSearchParams<{ storeId: string; addressId?: string }>();
  const storeId = previewId ?? params.storeId;
  const key = storeId ? encodeURIComponent(storeId) : null;
  const details = useCanvasData<StoreRecord>(key && !previewId ? '/catalog/stores/' + key : null);
  const products = useCanvasData<CatalogPage>(key && details.data ? '/catalog/stores/' + key + '/products?limit=100' + (params.addressId ? '&addressId=' + encodeURIComponent(params.addressId) : '') : null);
  const store = details.data && {
    name: details.data.store_name,
    description: details.data.description,
    contact: details.data.contact_number,
    address: [details.data.street, details.data.barangay, details.data.city_municipality, details.data.province].filter(Boolean).join(', '),
  };

  const back = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  const picker = null;

  if (!store) {
    return (
      <Screen title="Store" onBack={back} footer={<ShopBottomNav />}>
        {picker}
        {details.loading ? <><SkeletonCard /><SkeletonCard /></> : details.error && details.errorCode !== 'NOT_FOUND' ? <Banner tone="error" title={details.error}><Button label="Try again" onPress={details.reload} /></Banner> : <EmptyState
          icon="storefront"
          title={details.loading ? "Loading store…" : "This store is unavailable"}
          message="The supplier isn’t taking orders right now. Browse other suppliers instead."
          actionLabel="Browse products"
          onAction={() => router.dismissTo('/home')}
        />}
      </Screen>
    );
  }

  const expired = details.data?.permit_status === 'expired_or_missing';
  const shown = (products.data?.items ?? []).map(catalogProduct);

  return (
    <Screen title={store.name} onBack={back} footer={<ShopBottomNav />}>
      {picker}
      {details.data?.banner_url ? <Image source={{uri: details.data.banner_url}} style={styles.banner} contentFit="cover" accessibilityLabel={`${store.name} banner`} /> : <View style={styles.banner}><Text style={[CanvasType.helper, styles.muted]}>Store banner image</Text></View>}
      <Card style={{paddingVertical: 24}}>
        <View style={styles.head}>
          <View style={styles.logo}>
            {details.data?.logo_url ? <Image source={{uri: details.data.logo_url}} style={{width: 56, height: 56}} contentFit="cover" /> : <Text style={[CanvasType.heading, styles.logoText]}>{store.name.charAt(0)}</Text>}
          </View>
          <View style={styles.headText}>
            <Text style={[CanvasType.sectionTitle, styles.text]} accessibilityRole="header">
              {store.name}
            </Text>
            {shown[0]?.coverage ? <CoverageChip coverage={shown[0].coverage} /> : details.data?.fulfillment && !details.data.fulfillment.offers_delivery ? <CoverageChip coverage="pickup" /> : null}
          </View>
        </View>
        <Text style={[CanvasType.bodySmall, styles.text]}>{store.description}</Text>
        {(
          [
            ['Address', store.address],
            ['Contact', store.contact],
            ['Hours', storeHours(details.data?.hours)],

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
      {products.loading ? (
        <View style={styles.skeletons} accessibilityLabel="Loading products">
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : products.error ? <Text accessibilityRole="alert">{products.error}</Text> : shown.length === 0 ? (
        <EmptyState icon="inventory_2" title="No products yet" message="This store has not added products. Check back later." />
      ) : (
        <ProductGrid>
          {shown.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              showCoverage={false}
              showInStock
              onPress={() => router.push({ pathname: '/product/[productId]', params: { productId: p.id, ...(params.addressId ? {addressId: params.addressId} : {}) } })}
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
