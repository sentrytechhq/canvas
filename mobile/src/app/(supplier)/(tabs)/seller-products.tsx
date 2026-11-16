import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';
import { PlaceholderScreen } from '@/features/buyer-registration';

/** SCR-S-05 Products. Placeholder until S4.2 and S4.4 are built. */
export default function SellerProductsScreen() {
  return (
    <PlaceholderScreen title="Products" note="Placeholder. The Products list comes with S4.2 and S4.4.">
      <Link href="/seller-product/new" style={[CanvasType.bodySmall, styles.link]}>
        Open the product form (S4.1 specifications)
      </Link>
    </PlaceholderScreen>
  );
}

const styles = StyleSheet.create({
  link: {
    color: CanvasColors.textLink,
    textDecorationLine: 'underline',
  },
});
