import { RegistrationConfirmation } from '@/features/auth/registration-confirmation';
import { WelcomeScreen } from '@/features/buyer-registration';

export default function WelcomeRoute() {
  return <RegistrationConfirmation role="buyer"><WelcomeScreen /></RegistrationConfirmation>;
}
