import { router } from 'expo-router';

import { ActionBar, Button, MenuGroup, MenuRow, Screen, Toast, useToast } from '@/components/canvas';

import { signOut } from './sign-out';

/**
 * SCR-S-11 Account (Figma 2513:25427). S1.4 owns Sign out, pinned in the action bar
 * above the bottom tabs. Profile, password and legal rows come with S1.5.
 * The back arrow drawn in Figma is left out: this is a tab root (navigation.md 1.6).
 */
export function SellerAccountScreen() {
  const toast = useToast();
  const later = (what: string) => () => toast.show(`${what} comes with S1.5.`);

  return (
    <Screen
      title="Account Settings"
      footer={
        <ActionBar aboveTabBar>
          <Button label="Sign out" type="secondary" fullWidth onPress={() => signOut('seller')} />
        </ActionBar>
      }
      overlay={<Toast message={toast.message} tone="info" bottom={110} />}>
      <MenuGroup title="Profile and location">
        <MenuRow icon="person" label="Manage my profile" onPress={later('Manage my profile')} />
        <MenuRow icon="location_on" label="Store location" onPress={() => router.navigate('/seller-store')} last />
      </MenuGroup>
      <MenuGroup title="Security">
        <MenuRow icon="lock" label="Change password" onPress={later('Change password')} last />
      </MenuGroup>
      <MenuGroup title="Legal">
        <MenuRow icon="shield" label="Privacy Policy" onPress={later('Privacy Policy')} />
        <MenuRow icon="description" label="Terms and Conditions" onPress={later('Terms and Conditions')} last />
      </MenuGroup>
    </Screen>
  );
}
