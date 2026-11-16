import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Banner, Button, Card, InfoRow, QuantityStepper, Screen, StatusChip, Toast, useToast } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { SAMPLE_PRODUCT as product } from './sample-data';

/**
 * SCR-B-04 Product details · Quantity above stock (Figma 2513:15817), B4.2.
 * Only the quantity part is built here: the stepper stops at the available stock
 * and the message names the maximum (AC-B-094, AC-B-091). Photo, specifications and
 * coverage come with B3.1; Add to cart comes with B4.1.
 */
export function ProductQuantityScreen() {
  const [quantity, setQuantity] = useState(product.stock);
  const toast = useToast();

  const over = quantity > product.stock;
  const atLimit = quantity >= product.stock;
  const invalid = quantity < 1;
  const error = over || atLimit
    ? `Only ${product.stock} ${product.unitPlural} available`
    : invalid
      ? `Enter a quantity of 1 or more`
      : undefined;

  return (
    <Screen
      title="Product details"
      onBack={() => router.back()}
      overlay={<Toast message={toast.message} />}>
      <Banner
        tone="neutral"
        title="Partly built"
        message="This screen shows the B4.2 quantity limit only. Photo, specifications and delivery coverage come with B3.1."
      />
      <Card>
        <Text style={[CanvasType.heading, styles.name]}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={[CanvasType.heading, styles.price]}>{formatPeso(product.price)}</Text>
          <Text style={[CanvasType.bodySmall, styles.muted]}>/ {product.unit}</Text>
          <StatusChip label="In stock" tone="success" />
        </View>
        <Text style={[CanvasType.bodySmall, styles.muted]}>{product.description}</Text>
        <QuantityStepper
          label={`Quantity (${product.unitPlural})`}
          value={quantity}
          max={product.stock}
          onChange={(value) => setQuantity(Math.min(value, product.stock))}
          error={error}
        />
        <InfoRow label="Item subtotal" value={formatPeso(product.price * Math.max(quantity, 0))} strong />
        <Button
          label="Add to cart"
          fullWidth
          disabled={invalid}
          onPress={() => toast.show('Added to cart (sample only, B4.1 builds the cart).')}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: {
    color: CanvasColors.textPrimary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
});
