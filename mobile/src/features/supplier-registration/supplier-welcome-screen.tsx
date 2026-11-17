import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Icon, TopBar } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

/**
 * SCR-S-13 Registration successful, supplier (S1.1, Figma 2652:15848).
 * The Figma illustration is not exported yet, so a check mark stands in for it.
 * The back arrow drawn in Figma is left out: going back would return to the
 * code screen, and "Set up your store" clears the history (navigation.md 2.2).
 */
export function SupplierWelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title="Create a seller account" />

      <View style={styles.body}>
        <View style={styles.illustration} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Icon name="check_circle" size={72} color={CanvasColors.statusSuccessBorder} />
        </View>
        <Text style={[CanvasType.heading, styles.title]} accessibilityRole="header">
          You are registered
        </Text>
        <Text style={[CanvasType.bodySmall, styles.message]}>
          Your seller account is ready. Set up your store so buyers can find your products.
        </Text>
        <Text style={[CanvasType.label, styles.status]}>Status: Active (auto-approved)</Text>
      </View>

      <View style={[styles.actionBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.handle} />
        <Button label="Set up your store" fullWidth onPress={() => router.replace('/seller-store')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  status: {
    color: CanvasColors.statusSuccessText,
  },
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: CanvasSize.screenGutter,
    paddingTop: 48,
    gap: 12,
  },
  illustration: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: CanvasColors.statusSuccessBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    color: CanvasColors.textPrimary,
    textAlign: 'center',
  },
  message: {
    color: CanvasColors.textSecondary,
    textAlign: 'center',
    maxWidth: 320,
  },
  actionBar: {
    paddingTop: 16,
    paddingHorizontal: CanvasSize.screenGutter,
    borderTopLeftRadius: CanvasRadius.actionBar,
    borderTopRightRadius: CanvasRadius.actionBar,
    backgroundColor: CanvasColors.surfaceDefault,
    borderTopWidth: 1,
    borderColor: CanvasColors.borderSubtle,
  },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: CanvasColors.handle,
    marginBottom: 16,
  },
});
