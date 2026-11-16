import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';
import { PlaceholderScreen } from '@/features/buyer-registration';

/** SCR-B-02 Catalog and search (Buyer home). Placeholder until B2.1 is built. */
export default function BuyerHomeScreen() {
  return (
    <PlaceholderScreen title="Shop" note="Placeholder. Catalog and search comes with B2.1.">
      <Text style={[CanvasType.sectionTitle, styles.title]}>Preview built screens</Text>
      <View style={styles.links}>
        <Link href="/register-buyer" style={[CanvasType.bodySmall, styles.link]}>
          B1.1 Buyer registration
        </Link>
        <Link href={{ pathname: '/product/[productId]', params: { productId: 'cement' } }} style={[CanvasType.bodySmall, styles.link]}>
          B4.2 Quantity above stock
        </Link>
        <Link href="/checkout/delivery" style={[CanvasType.bodySmall, styles.link]}>
          B4.2 Over delivery limit and pickup choice
        </Link>
        <Link href="/checkout/cash-payment" style={[CanvasType.bodySmall, styles.link]}>
          B4.5 Cash payment (placeholder)
        </Link>
        <Link href="/checkout/confirmation" style={[CanvasType.bodySmall, styles.link]}>
          B4.6 Order confirmation
        </Link>
        <Link href={{ pathname: '/order/[orderId]', params: { orderId: 'CN-10241', state: 'no-answer' } }} style={[CanvasType.bodySmall, styles.link]}>
          B5.4 Order updates and exceptions
        </Link>
      </View>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: CanvasColors.textPrimary,
  },
  links: {
    gap: 12,
  },
  link: {
    color: CanvasColors.textLink,
    textDecorationLine: 'underline',
  },
});
