import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { CanvasColors, CanvasType } from '@/constants/theme';
import { PlaceholderScreen } from '@/features/buyer-registration';

/** SCR-B-02 Catalog and search (Buyer home). Placeholder until B2.1 is built. */
export default function BuyerHomeScreen() {
  return (
    <PlaceholderScreen title="Shop" note="Sample only. Catalog and search comes with B2.1. The B1.1 flow ends here.">
      <Link href="/register-buyer" style={[CanvasType.bodySmall, styles.link]}>
        Run Buyer registration again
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
