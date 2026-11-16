import { router } from 'expo-router';

import { PlaceholderScreen } from '@/features/buyer-registration';

/** SCR-B-05 Cart. Placeholder until B4.1 is built ("Reduce quantity" from B4.2 lands here). */
export default function CartScreen() {
  return <PlaceholderScreen title="Cart" note="Placeholder. The cart comes with B4.1." onBack={() => router.back()} />;
}
