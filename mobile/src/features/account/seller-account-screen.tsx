import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { ActionBar, MenuGroup, MenuRow, Screen, Toast, useToast } from '@/components/canvas';
import { LegalSheet, type LegalSheetKind } from '@/features/legal';

import { SignOutButton } from './sign-out-button';

const NOTICES: Record<string, string> = {
  'profile-saved': 'Profile updated.',
  'email-changed': 'Email changed. Use the new email next time you sign in.',
};

/**
 * SCR-S-11 Account (Figma 2513:25427). S1.4 owns Sign out, pinned in the action bar
 * above the bottom tabs. S1.5 wires Manage my profile (2513:25497, with Verify new email and
 * Profile updated), Change password (2513:25571) and the legal sheets. Download my data and
 * Delete account are later releases and are not shown (Figma hides them too).
 * The back arrow drawn in Figma is left out: this is a tab root (navigation.md 1.6).
 */
export function SellerAccountScreen() {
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
      footer={
        <ActionBar aboveTabBar>
          <SignOutButton role="seller" />
        </ActionBar>
      }
      overlay={
        <>
          <Toast message={toast.message} tone="success" bottom={110} />
          <LegalSheet kind={legal} supplier onClose={() => setLegal(null)} />
        </>
      }>
      <MenuGroup title="Profile and location">
        <MenuRow icon="person" label="Manage my profile" onPress={() => router.push('/seller-profile')} />
        <MenuRow icon="location_on" label="Store location" onPress={() => router.navigate('/seller-store')} last />
      </MenuGroup>
      <MenuGroup title="Security">
        <MenuRow icon="lock" label="Change password" onPress={() => router.push('/seller-profile/password')} last />
      </MenuGroup>
      <MenuGroup title="Legal">
        <MenuRow icon="shield" label="Privacy Policy" onPress={() => setLegal('privacy')} />
        <MenuRow icon="description" label="Terms and Conditions" onPress={() => setLegal('terms')} />
        <MenuRow icon="description" label="Supplier agreement" onPress={() => setLegal('supplier_terms')} last />
      </MenuGroup>
    </Screen>
  );
}
