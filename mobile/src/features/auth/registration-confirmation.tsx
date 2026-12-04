import { Redirect, useFocusEffect } from 'expo-router';
import { useCallback, useState, type ReactNode } from 'react';
import { ActivityIndicator } from 'react-native';
import { authorized, type AccountRole } from '@/utils/canvas-api';

export function RegistrationConfirmation({role, children}: {role: AccountRole; children: ReactNode}) {
  const [verified, setVerified] = useState<boolean>();
  useFocusEffect(useCallback(() => {
    let active = true;
    void authorized('/' + role + '/profile').then(
      () => { if (active) setVerified(true); },
      () => { if (active) setVerified(false); },
    );
    return () => { active = false; };
  }, [role]));
  if (verified === undefined) return <ActivityIndicator accessibilityLabel="Checking account" />;
  if (!verified) return <Redirect href="/sign-in" />;
  return children;
}
