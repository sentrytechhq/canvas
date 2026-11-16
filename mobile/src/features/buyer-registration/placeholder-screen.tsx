import type { ReactNode } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TopBar } from '@/components/canvas';
import { CanvasColors, CanvasSize, CanvasType } from '@/constants/theme';

type PlaceholderScreenProps = {
  title: string;
  /** Which component will build this screen properly, e.g. "B1.2". */
  note: string;
  onBack?: () => void;
  children?: ReactNode;
};

/**
 * Stand-in for screens owned by other components (Sign in, code screen, Buyer home).
 * They exist only so the B1.1 sample flow can be walked end to end.
 */
export function PlaceholderScreen({ title, note, onBack, children }: PlaceholderScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <TopBar title={title} onBack={onBack} />
      <View style={[styles.body, { paddingBottom: 32 + insets.bottom }]}>
        <View style={styles.banner}>
          <Text style={[CanvasType.bodySmall, styles.bannerText]}>{note}</Text>
        </View>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  body: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: CanvasSize.screenGutter,
    gap: 16,
  },
  banner: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CanvasColors.statusInfoBorder,
    backgroundColor: CanvasColors.statusInfoBg,
  },
  bannerText: {
    color: CanvasColors.statusInfoText,
  },
});
