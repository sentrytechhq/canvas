import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { FieldError } from './field-error';
import { Icon } from './icon';

type FileUploadProps = {
  label: string;
  /** Text inside the drop box, e.g. "Tap to upload a photo or file". */
  hint?: string;
  /** Under the box, e.g. "Mayor's Permit, DTI or SEC · PNG, JPEG or PDF". */
  helper?: string;
  /** Show the helper inside the box under the hint instead of below it (store setup). */
  helperInside?: boolean;
  files: string[];
  onChange: (files: string[]) => void;
  /** Most files allowed; the box hides at the limit. */
  max?: number;
  /** Sample name given to a picked file (frontend only, no real picker). */
  sampleName?: string;
  error?: string;
};

/**
 * `Form / File upload` (Figma, style guide 7.2): dashed box that adds a file, then one row per file
 * with Remove. Frontend only: tapping adds a sample file name; nothing is uploaded.
 */
export function FileUpload({
  label,
  hint = 'Tap to upload a photo or file',
  helper,
  helperInside,
  files,
  onChange,
  max = 1,
  sampleName = 'photo',
  error,
}: FileUploadProps) {
  const full = files.length >= max;
  const add = () => onChange([...files, `${sampleName}-${files.length + 1}.jpg`]);

  return (
    <View style={styles.wrap}>
      <Text style={[CanvasType.label, styles.label]}>{label}</Text>
      {files.map((file) => (
        <View key={file} style={styles.file}>
          <Icon name="description" size={20} color={CanvasColors.textSecondary} />
          <Text style={[CanvasType.bodySmall, styles.fileName]} numberOfLines={1}>
            {file}
          </Text>
          <Text
            accessibilityRole="button"
            accessibilityLabel={`Remove ${file}`}
            onPress={() => onChange(files.filter((f) => f !== file))}
            style={[CanvasType.label, styles.remove]}>
            Remove
          </Text>
        </View>
      ))}
      {full ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label}. ${hint}`}
          onPress={add}
          style={({ pressed }) => [styles.box, error ? styles.boxError : null, pressed && styles.pressed]}>
          <Icon name="upload" size={24} color={CanvasColors.textPrimary} />
          <Text style={[CanvasType.label, styles.hint]}>{hint}</Text>
          {helperInside && helper ? <Text style={[CanvasType.helper, styles.helper]}>{helper}</Text> : null}
        </Pressable>
      )}
      {helper && !helperInside ? <Text style={[CanvasType.helper, styles.helper]}>{helper}</Text> : null}
      <FieldError message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    color: CanvasColors.textPrimary,
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 20,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  boxError: {
    borderColor: CanvasColors.statusErrorBorder,
  },
  pressed: {
    opacity: 0.7,
  },
  hint: {
    color: CanvasColors.textPrimary,
  },
  helper: {
    color: CanvasColors.textSecondary,
  },
  file: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
  },
  fileName: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  remove: {
    color: CanvasColors.statusErrorText,
  },
});
