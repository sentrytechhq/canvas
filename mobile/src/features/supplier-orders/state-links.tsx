import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { SAMPLE_ORDER } from './sample-data';
import { ORDER_STATES } from './states';

/** Preview list of every SCR-S-08 sample state, for walking the screens before S5.1 builds the dashboard. */
export function OrderStateLinks() {
  return (
    <Card title="Order details states (preview)">
      <View style={styles.list}>
        {ORDER_STATES.map((s) => (
          <Text
            key={s.key}
            accessibilityRole="link"
            onPress={() =>
              router.push({ pathname: '/seller-order/[orderId]', params: { orderId: SAMPLE_ORDER.id, state: s.key } })
            }
            style={[CanvasType.bodySmall, styles.link]}>
            {s.component} · {s.label}
          </Text>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 10,
  },
  link: {
    color: CanvasColors.textLink,
    textDecorationLine: 'underline',
  },
});
