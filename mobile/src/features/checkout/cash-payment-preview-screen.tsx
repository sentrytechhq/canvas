import { router } from 'expo-router';

import { Banner, Screen } from '@/components/canvas';

import { CashPaymentCard } from './cash-payment-card';

/** PLACEHOLDER preview of the B4.5 cash payment card, both variants. Review and pay itself is B4.4. */
export function CashPaymentPreviewScreen() {
  return (
    <Screen title="Cash payment (preview)" onBack={() => router.back()}>
      <Banner tone="neutral" title="Placeholder" message="B4.5 has no Figma frames. These cards show the cash text the spec quotes; B4.4 places them on Review and pay." />
      <CashPaymentCard total={8800} />
      <CashPaymentCard pickup total={8800} />
    </Screen>
  );
}
