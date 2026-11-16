import { Stack } from 'expo-router';

/** Sign-in, registration and code screens: no bottom bar (style guide 8.4). */
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
