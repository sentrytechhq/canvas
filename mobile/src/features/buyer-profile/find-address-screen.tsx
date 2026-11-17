import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomSheet, Button, Icon, Screen } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { SAMPLE_PLACES } from './address-store';

/**
 * SCR-B-16 Find address · Default (Figma 2595:15341): red pin and search bar,
 * "Type to search for an address". SCR-B-17 · Results (2595:15395): matching addresses.
 * Tapping one opens SCR-B-18 Confirm address (2595:15469), a bottom sheet with Back / Yes.
 * Yes opens SCR-B-19 Add to saved places with the address filled in.
 * Results come from a fixed sample list (no map or address service).
 */
export function FindAddressScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ returnTo?: string }>();
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const results = q ? SAMPLE_PLACES.filter((p) => p.toLowerCase().includes(q)) : [];

  return (
    <Screen
      plain
      title="Find address"
      onBack={() => router.back()}
      topBar={
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <View style={styles.headerRow}>
            <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={12} onPress={() => router.back()}>
              <Icon name="arrow_back" color={CanvasColors.actionPrimary} />
            </Pressable>
            <Icon name="location_on" size={20} color={CanvasColors.statusErrorBorder} />
            <Icon name="search" size={20} color={CanvasColors.textSecondary} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search address"
              placeholderTextColor={CanvasColors.textPlaceholder}
              accessibilityLabel="Search for an address"
              autoFocus
              style={[CanvasType.body, styles.input]}
            />
            {query ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10} onPress={() => setQuery('')}>
                <Icon name="close" size={20} color={CanvasColors.textSecondary} />
              </Pressable>
            ) : null}
          </View>
        </View>
      }>
      {!q ? (
        <Text style={[CanvasType.bodySmall, styles.muted, styles.center]}>Type to search for an address</Text>
      ) : results.length === 0 ? (
        <Text style={[CanvasType.bodySmall, styles.muted, styles.center]}>
          No addresses match “{query.trim()}”. Check the spelling and try again.
        </Text>
      ) : (
        <View style={styles.list}>
          {results.map((place, i) => (
            <Pressable
              key={place}
              accessibilityRole="button"
              onPress={() => setPicked(place)}
              style={({ pressed }) => [styles.row, i > 0 && styles.divider, pressed && styles.pressed]}>
              <Icon name="location_on" size={20} color={CanvasColors.textSecondary} />
              <Text style={[CanvasType.bodySmall, styles.text]}>{place}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <BottomSheet
        visible={picked !== null}
        title="Confirm address"
        onClose={() => setPicked(null)}
        footer={
          <View style={styles.buttons}>
            <Button label="Back" type="secondary" onPress={() => setPicked(null)} style={styles.flex} />
            <Button
              label="Yes"
              style={styles.flex}
              onPress={() => {
                const address = picked ?? '';
                setPicked(null);
                router.push({ pathname: '/address/new', params: { address, returnTo: params.returnTo ?? '/address' } });
              }}
            />
          </View>
        }>
        <Text style={[CanvasType.body, styles.text]}>Are you sure this is the right address?</Text>
        <Text style={[CanvasType.bodySmall, styles.muted, styles.picked]}>{picked}</Text>
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  headerRow: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 48,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  input: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  list: {
    margin: 16,
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: CanvasRadius.card,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: CanvasColors.borderSubtle,
  },
  pressed: {
    opacity: 0.6,
  },
  text: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  center: {
    textAlign: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  picked: {
    marginTop: 8,
  },
  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
});
