import { Redirect, Stack, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { getSession, type AccountRole } from '@/utils/canvas-api';

export default function RoleLayout() {
  const [role, setRole] = useState<AccountRole | null>();
  useFocusEffect(useCallback(() => {
    let active = true;
    void getSession().then(value => { if (active) setRole(value?.role ?? null); }, () => { if (active) setRole(null); });
    return () => { active = false; };
  }, []));
  if (role === undefined) return <ActivityIndicator accessibilityLabel="Checking session" />;
  if (!role) return <Redirect href="/sign-in" />;
  if (role !== 'buyer') return <Redirect href={'/dashboard'} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
