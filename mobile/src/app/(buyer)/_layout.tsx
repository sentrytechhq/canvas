import { Stack } from 'expo-router';

/** Buyer area (navigation.md 3.2). The buyer-only auth gate is not built yet (frontend only). */
export default function BuyerLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
