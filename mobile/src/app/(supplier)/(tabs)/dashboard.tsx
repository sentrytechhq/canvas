import { BellButton } from '@/features/notifications';
import { SupplierDashboardScreen } from '@/features/supplier-orders';

/** SCR-S-07 Orders, supplier dashboard (S7.1 Completed tab; S5.1 adds the other tabs). Bell opens S8.1 notifications. */
export default function DashboardScreen() {
  return <SupplierDashboardScreen topAction={<BellButton role="seller" unread={2} />} />;
}
