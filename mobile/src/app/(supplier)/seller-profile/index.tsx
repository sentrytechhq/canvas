import { EditProfileScreen } from '@/features/buyer-profile';

/** SCR-S-11 Edit profile, supplier (S1.5). Same screen as the buyer, without Full name. */
export default function SellerProfileRoute() {
  return <EditProfileScreen role="seller" />;
}
