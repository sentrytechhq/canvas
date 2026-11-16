import { Banner, Screen } from '@/components/canvas';
import { OrderStateLinks } from '@/features/supplier-orders';

/** SCR-S-07 Orders (supplier dashboard). Placeholder until S5.1 / S7.1; lists the order states to preview. */
export default function DashboardScreen() {
  return (
    <Screen title="Orders">
      <Banner tone="neutral" title="Placeholder" message="The Orders dashboard comes with S5.1 and S7.1." />
      <OrderStateLinks />
    </Screen>
  );
}
