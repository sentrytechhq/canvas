import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Banner, Card, Screen } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

import { serviceZones } from './service-areas';

/**
 * SCR-S-03 Store setup (tab root). Built here: the Delivery settings card of S3.1
 * (Figma 2513:22573): one row per zone with Remove, and "Add service area".
 * Store details, address, hours, delivery or pickup and publication come with S2.1.
 */
export function StoreSetupScreen() {
  const zones = serviceZones.useValue();

  return (
    <Screen title="Store setup">
      <Banner
        tone="neutral"
        title="Partly built"
        message="Store details, business address, operating hours, delivery or pickup and Publish come with S2.1."
      />

      {/* PLACEHOLDER S2.2: no frame exists; states the cash-only rule (AC-S-052). Confirm if a screen is needed. */}
      <Card title="Payment">
        <Text style={[CanvasType.bodySmall, styles.text]}>Cash only</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>
          Buyers pay in cash: cash on delivery for delivery orders and cash on pickup for pickup orders. Online payment
          is not available yet.
        </Text>
      </Card>

      <Card title="Delivery settings">
        {zones.length === 0 ? (
          <Text style={[CanvasType.bodySmall, styles.muted]}>No service areas yet. Add one so buyers in that area can order delivery.</Text>
        ) : (
          zones.map((zone) => (
            <View key={zone.id} style={styles.zone}>
              <View style={styles.flex}>
                <Text style={[CanvasType.bodySmall, styles.text]}>
                  Service area: {zone.name} · {formatPeso(zone.fee).replace('.00', '')}
                </Text>
                <Text style={[CanvasType.helper, styles.muted]}>{zone.areas.join(', ')}</Text>
              </View>
              <Text
                accessibilityRole="button"
                accessibilityLabel={`Remove ${zone.name}`}
                onPress={() => serviceZones.set((prev) => prev.filter((z) => z.id !== zone.id))}
                style={[CanvasType.label, styles.remove]}>
                Remove
              </Text>
            </View>
          ))
        )}
        <Pressable accessibilityRole="button" onPress={() => router.push('/seller-service-area')}>
          <Text style={[CanvasType.label, styles.add]}>+ Add service area</Text>
        </Pressable>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  zone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  remove: {
    color: CanvasColors.statusErrorBorder,
    textDecorationLine: 'underline',
  },
  add: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
  },
});
