import { router } from 'expo-router';
import { EmptyState, Screen } from '@/components/canvas';

export function prototypeUnavailable(title: string) {
  return function UnavailableScreen() {
    return (
      <Screen title={title} onBack={() => { if (router.canGoBack()) router.back(); }}>
        <EmptyState icon="info" title="Unavailable in this build" message="This screen is still being connected to your Canvas account." />
      </Screen>
    );
  };
}
