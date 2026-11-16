import { Stack } from 'expo-router';

/** Supplier area (navigation.md 3.2). The supplier-only auth gate is not built yet (frontend only). */
export default function SupplierLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
