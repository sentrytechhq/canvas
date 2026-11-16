import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ActionBar, Banner, Button, Card, RadioCard, Screen, Toast, useToast } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { SAMPLE_SUPPLIERS, type Fulfillment } from './sample-data';

/**
 * SCR-B-06 Delivery information · Over delivery limit (Figma 2513:16614), B4.2.
 * Built here: the over-limit notice with its two choices, and the Delivery / Pickup
 * choice per supplier (AC-B-095). Recipient, address and notes come with B4.3.
 */
export function DeliveryLimitScreen() {
  const [choice, setChoice] = useState<Record<string, Fulfillment>>({
    'abc-hardware': 'delivery',
    buildmart: 'delivery',
  });
  const toast = useToast();

  const blocking = SAMPLE_SUPPLIERS.filter((s) => s.overLimit && choice[s.id] === 'delivery');

  return (
    <Screen
      title="Checkout"
      onBack={() => router.back()}
      footer={
        <ActionBar>
          <Button
            label="Continue to review"
            fullWidth
            disabled={blocking.length > 0}
            onPress={() => toast.show('Review and pay comes with B4.4.')}
          />
        </ActionBar>
      }
      overlay={<Toast message={toast.message} tone="info" bottom={120} />}>
      <View>
        <Text style={[CanvasType.heading, styles.heading]} accessibilityRole="header">
          Delivery information
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>One address for all supplier orders.</Text>
      </View>

      {blocking.map((supplier) => {
        const limit = supplier.overLimit!;
        return (
          <Banner
            key={supplier.id}
            tone="error"
            title={`${limit.product} is over the delivery limit`}
            message={`You have ${limit.inCart} ${limit.unitPlural}. ${supplier.name} delivers at most ${limit.max} ${limit.unitPlural} of ${limit.product} per order. Choose one:`}>
            <Button
              label={`Reduce ${limit.product} to ${limit.max} ${limit.unitPlural}`}
              type="secondary"
              fullWidth
              onPress={() => router.push({ pathname: '/cart/[supplierId]', params: { supplierId: supplier.id } })}
            />
            <Button
              label={`Switch ${supplier.name} to Pickup only`}
              type="secondary"
              fullWidth
              onPress={() => setChoice((prev) => ({ ...prev, [supplier.id]: 'pickup' }))}
            />
            <Text style={[CanvasType.helper, styles.muted]}>
              One order is either delivery or pickup, never both. Pickup has no delivery fee.
            </Text>
          </Banner>
        );
      })}

      {SAMPLE_SUPPLIERS.map((supplier) => (
        <Card key={supplier.id} title={supplier.name}>
          <Text style={[CanvasType.helper, styles.muted]}>{supplier.leadTime}</Text>
          <View style={styles.choices} accessibilityRole="radiogroup">
            <RadioCard
              label="Delivery"
              description={`Delivery fee ${formatPeso(supplier.deliveryFee)}`}
              selected={choice[supplier.id] === 'delivery'}
              onPress={() => setChoice((prev) => ({ ...prev, [supplier.id]: 'delivery' }))}
            />
            <RadioCard
              label="Pickup only"
              description="Pick up at the store. No delivery fee."
              selected={choice[supplier.id] === 'pickup'}
              onPress={() => setChoice((prev) => ({ ...prev, [supplier.id]: 'pickup' }))}
            />
          </View>
        </Card>
      ))}

      <Banner
        tone="neutral"
        title="Partly built"
        message="Recipient, delivery address, lead time and notes come with B4.3."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  choices: {
    gap: 8,
  },
});
