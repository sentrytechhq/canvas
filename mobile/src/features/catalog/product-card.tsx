import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon, StatusChip } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { leadLabel, supplierById, type CatalogProduct } from './catalog-data';
import { CoverageChip } from './coverage-chip';
import { productImage } from './product-images';
import { ShopIcon } from './shop-assets';

type ProductCardProps = {
  product: CatalogProduct;
  onPress: () => void;
  /** Omit on the supplier store, where the name is the page itself. */
  onSupplierPress?: () => void;
  /** Hidden while the buyer has no delivery address (AC-B-043). */
  showCoverage?: boolean;
  /** Spec value that matched the search, shown as "Spec: Grade 60" (AC-B-044). */
  specMatch?: string | null;
  /** Photo area height; the Shop tab grid varies it so the two columns stagger as drawn. */
  photoHeight?: number;
  /** Green "In stock" chip, drawn on the Shop tab cards. */
  showInStock?: boolean;
};

/**
 * Product card (Other UI): photo, name, orange price with "/ unit", grey pin line
 * "City | N days", supplier name link, stock chip and coverage badge.
 * Out of stock items stay tappable (AC-B-040).
 */
export function ProductCard({
  product,
  onPress,
  onSupplierPress,
  showCoverage = true,
  specMatch,
  photoHeight,
  showInStock = false,
}: ProductCardProps) {
  const supplier = product.imageUrls === undefined ? supplierById(product.supplierId) : undefined;
  const city = product.supplierCity ?? supplier?.city;
  const days = product.leadDays ?? supplier?.leadDays;
  const coverage = product.coverage ?? supplier?.coverage;
  const outOfStock = product.stock <= 0;
  const image = product.imageUrls === undefined ? productImage(product.id) : product.imageUrls[0];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatPeso(product.price)} per ${product.unit}${outOfStock ? ', out of stock' : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.photo, photoHeight ? { height: photoHeight } : null]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {image ? (
          <Image source={image} contentFit="cover" style={StyleSheet.absoluteFill} />
        ) : (
          <Icon name="photo" size={32} color={CanvasColors.textDisabled} />
        )}
      </View>
      <View style={styles.body}>
        <Text style={[CanvasType.label, styles.name]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[CanvasType.sectionTitle, styles.price]}>
          {formatPeso(product.price)}
          <Text style={[CanvasType.helper, styles.muted]}> / {product.unit}</Text>
        </Text>
        {city ? <View style={styles.pinRow}>
          <ShopIcon name="pin" size={14} />
          <Text style={[CanvasType.helper, styles.muted]} numberOfLines={1}>
            {city}{days != null ? ` | ${leadLabel(days)}` : ''}
          </Text>
        </View>
        : null}
        {specMatch ? <Text style={[CanvasType.helper, styles.spec]}>Spec: {specMatch}</Text> : null}
        {onSupplierPress && (product.supplierName || supplier) ? (
          <Text accessibilityRole="link" onPress={onSupplierPress} style={[CanvasType.helper, styles.link]} numberOfLines={1}>
            {product.supplierName ?? supplier?.name}
          </Text>
        ) : null}
        <View style={styles.chips}>
          {outOfStock ? <StatusChip label="Out of stock" tone="error" /> : null}
          {!outOfStock && showInStock ? <StatusChip label="In stock" tone="success" /> : null}
          {showCoverage && coverage ? <CoverageChip coverage={coverage} /> : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: CanvasRadius.card,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.85,
  },
  photo: {
    height: 120,
    backgroundColor: CanvasColors.buttonDisabledFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: 12,
    gap: 4,
  },
  name: {
    color: CanvasColors.textPrimary,
  },
  price: {
    color: CanvasColors.priceOrange,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  spec: {
    color: CanvasColors.statusInfoText,
  },
  link: {
    color: CanvasColors.textLink,
    textDecorationLine: 'underline',
  },
  chips: {
    gap: 4,
    marginTop: 4,
  },
});
