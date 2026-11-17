import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ConfirmDialog, Icon, Screen, Toast, useToast } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { addressNotice, savedAddresses } from './address-store';

/**
 * SCR-B-15 Saved addresses · Empty (Figma 2595:15294) and SCR-B-21 · With entry (2596:15483):
 * "Add new" row, entries with pin, name, address (one line) and trash. Trash opens
 * SCR-B-22 Delete saved address (2596:15540), a centered dialog with Go back / Yes.
 * Editing an existing address is not drawn (spec gap 5), so entries are not tappable.
 */
export function SavedAddressesScreen() {
  const list = savedAddresses.useValue();
  const notice = addressNotice.useValue();
  const [deleting, setDeleting] = useState<string | null>(null);
  const toast = useToast();
  const showToast = toast.show;

  useEffect(() => {
    if (notice) {
      showToast(notice);
      addressNotice.set(null);
    }
  }, [notice, showToast]);

  return (
    <Screen plain title="Saved addresses" onBack={() => router.back()} overlay={<Toast message={toast.message} />}>
      <View style={styles.group}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/address/find', params: { returnTo: '/address' } })}
          style={({ pressed }) => [styles.row, styles.divider, pressed && styles.pressed]}>
          <View style={styles.plus}>
            <Icon name="add" size={16} color={CanvasColors.textSecondary} />
          </View>
          <View style={styles.body}>
            <Text style={[CanvasType.label, styles.text]}>Add new</Text>
            <Text style={[CanvasType.helper, styles.muted]}>Save your favorite places</Text>
          </View>
        </Pressable>
        {list.map((entry, index) => (
          <View key={entry.id} style={[styles.row, styles.divider]}>
            <Icon name="location_on" size={20} color={CanvasColors.statusErrorBorder} />
            <View style={styles.body}>
              <Text style={[CanvasType.label, styles.text]}>{entry.name}</Text>
              <Text numberOfLines={1} ellipsizeMode="tail" style={[CanvasType.helper, styles.muted]}>
                {entry.address}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Delete ${entry.name}`}
              hitSlop={12}
              onPress={() => setDeleting(entry.id)}>
              <Icon name="delete" size={20} color={CanvasColors.textSecondary} />
            </Pressable>
          </View>
        ))}
      </View>

      {list.length === 0 ? (
        <View style={styles.empty}>
          <Icon name="location_on" size={40} color={CanvasColors.textSecondary} />
          <Text style={[CanvasType.sectionTitle, styles.text]}>Save your favorite places</Text>
          <Text style={[CanvasType.bodySmall, styles.muted, styles.center]}>
            Add home, a site office or a warehouse to pick it quickly at checkout.
          </Text>
        </View>
      ) : null}

      <ConfirmDialog
        visible={deleting !== null}
        title="Delete saved address"
        message="Are you sure you want to delete this saved address?"
        cancelLabel="Go back"
        confirmLabel="Yes"
        destructive
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          savedAddresses.set((prev) => prev.filter((a) => a.id !== deleting));
          setDeleting(null);
          showToast('Address deleted.');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: {
    paddingHorizontal: 16,
  },
  plus: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: CanvasColors.buttonDisabledFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 8,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  pressed: {
    opacity: 0.6,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  center: {
    textAlign: 'center',
  },
  empty: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
});
