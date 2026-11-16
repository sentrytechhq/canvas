import { StyleSheet, View } from 'react-native';

import { Button, MenuGroup, MenuRow, Screen, Toast, useToast } from '@/components/canvas';

import { signOut } from './sign-out';

/**
 * SCR-B-13 Account Settings (Figma 2513:21791).
 * B1.4 owns the Sign out button. The rows open screens built by B1.5 and the
 * legal sheets from B1.1; until then they show a short "coming" note.
 * The back arrow drawn in Figma is left out: this is a tab root (navigation.md 1.6).
 */
export function BuyerAccountScreen() {
  const toast = useToast();
  const later = (what: string) => () => toast.show(`${what} comes with B1.5.`);

  return (
    <Screen title="Account Settings" overlay={<Toast message={toast.message} tone="info" />}>
      <MenuGroup title="Profile and location">
        <MenuRow icon="person" label="Manage my profile" onPress={later('Manage my profile')} />
        <MenuRow icon="location_on" label="Saved addresses" onPress={later('Saved addresses')} last />
      </MenuGroup>
      <MenuGroup title="Security">
        <MenuRow icon="lock" label="Change password" onPress={later('Change password')} last />
      </MenuGroup>
      <MenuGroup title="Legal">
        <MenuRow icon="shield" label="Privacy Policy" onPress={later('Privacy Policy')} />
        <MenuRow icon="description" label="Terms and Conditions" onPress={later('Terms and Conditions')} last />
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
