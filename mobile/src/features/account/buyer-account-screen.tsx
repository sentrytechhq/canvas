import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, MenuGroup, MenuRow, Screen, Toast, useToast } from '@/components/canvas';
import { LegalSheet, type LegalSheetKind } from '@/features/buyer-registration';

import { signOut } from './sign-out';

const NOTICES: Record<string, string> = {
  'profile-saved': 'Profile saved.',
  'email-changed': 'Email changed. Use the new email next time you sign in.',
};

/**
 * SCR-B-13 Account Settings (Figma 2513:21791).
 * B1.4 owns the Sign out button. B1.5 wires the rows: Manage my profile (SCR-B-14),
 * Saved addresses (SCR-B-18), Change password (SCR-B-15) and the two legal sheets.
 * The back arrow drawn in Figma is left out: this is a tab root (navigation.md 1.6).
 */
export function BuyerAccountScreen() {
  const toast = useToast();
  const params = useLocalSearchParams<{ notice?: string }>();
  const [legal, setLegal] = useState<LegalSheetKind | null>(null);

  useEffect(() => {
    const text = params.notice ? NOTICES[params.notice] : undefined;
    if (text) {
      toast.show(text);
      router.setParams({ notice: undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.notice]);

  return (
    <Screen
      title="Account Settings"
      overlay={
        <>
          <Toast message={toast.message} tone="success" />
          <LegalSheet kind={legal} onClose={() => setLegal(null)} />
        </>
      }>
      <MenuGroup title="Profile and location">
        <MenuRow icon="person" label="Manage my profile" onPress={() => router.push('/account/profile')} />
        <MenuRow icon="location_on" label="Saved addresses" onPress={() => router.push('/address')} last />
      </MenuGroup>
      <MenuGroup title="Security">
        <MenuRow icon="lock" label="Change password" onPress={() => router.push('/account/password')} last />
      </MenuGroup>
      <MenuGroup title="Legal">
        <MenuRow icon="shield" label="Privacy Policy" onPress={() => setLegal('privacy')} />
        <MenuRow icon="description" label="Terms and Conditions" onPress={() => setLegal('terms')} last />
      </MenuGroup>
      <View style={styles.signOut}>
        <Button label="Sign out" type="secondary" fullWidth onPress={() => signOut('buyer')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  signOut: {
    marginTop: 0,
  },
});
