import { RegistrationConfirmation } from '@/features/auth/registration-confirmation';
import { SupplierWelcomeScreen } from '@/features/supplier-registration';

export default function WelcomeRoute() {
  return <RegistrationConfirmation role="supplier"><SupplierWelcomeScreen /></RegistrationConfirmation>;
}
