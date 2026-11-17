import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BottomSheet, FieldError, Icon } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

const MAX_PHOTOS = 9;
const SAMPLE_PHOTO = require('@/assets/images/products/cement.jpg');

type PhotoPickerProps = {
  count: number;
  onChange: (count: number) => void;
  error?: string;
};

/**
 * "Photos (at least one)" on SCR-S-06 (S4.2). Frontend only: no device picker yet, so
 * "+ Add" offers two sample files to show the accepted and the rejected (over 5 MB) cases
 * (Figma 2513:23070, AC-S-059).
 */
export function PhotoPicker({ count, onChange, error }: PhotoPickerProps) {
  const [open, setOpen] = useState(false);
  const [rejected, setRejected] = useState(false);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {Array.from({ length: count }, (_, i) => (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={`Photo ${i + 1}${i === 0 ? ', cover' : ''}. Remove`}
            onPress={() => onChange(count - 1)}
            style={styles.photo}>
            <Image source={SAMPLE_PHOTO} contentFit="cover" style={StyleSheet.absoluteFill} />
            {i === 0 ? <Text style={[CanvasType.helper, styles.cover]}>Cover</Text> : null}
          </Pressable>
        ))}
        {count < MAX_PHOTOS ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add photo"
            onPress={() => setOpen(true)}
            style={[styles.photo, styles.add, Boolean(error) && styles.addError]}>
            <Icon name="add" color={CanvasColors.textSecondary} />
            <Text style={[CanvasType.helper, styles.muted]}>Add</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={[CanvasType.helper, styles.muted]}>
        JPG or PNG, up to 5 MB each. {count} of {MAX_PHOTOS} added. The first photo is the cover.
      </Text>
      <FieldError message={rejected ? 'This file is over 5 MB. Use a JPG or PNG up to 5 MB.' : error} />

      <BottomSheet visible={open} title="Add a photo" onClose={() => setOpen(false)}>
        <SheetOption
          label="sample-cement.jpg · 1.2 MB"
          onPress={() => {
            setRejected(false);
            onChange(count + 1);
            setOpen(false);
          }}
        />
        <SheetOption
          label="large-photo.png · 6.4 MB"
          onPress={() => {
            setRejected(true);
            setOpen(false);
          }}
        />
      </BottomSheet>
    </View>
  );
}

function SheetOption({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.option}>
      <Icon name="photo" size={20} color={CanvasColors.textSecondary} />
      <Text style={[CanvasType.body, styles.optionText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  photo: {
    width: 72,
    height: 72,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: CanvasColors.bgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cover: {
    position: 'absolute',
    bottom: 2,
    color: CanvasColors.actionOnPrimary,
    textShadowColor: CanvasColors.scrim,
    textShadowRadius: 4,
  },
  add: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  addError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  demo: {
    color: CanvasColors.statusInfoText,
    marginBottom: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  optionText: {
    color: CanvasColors.textPrimary,
  },
});
