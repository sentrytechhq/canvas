import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { TextField } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { NEW_VALUE_MAX, type Spec } from './catalog';

type SpecificationFieldProps = {
  spec: Spec;
  value: string;
  onChange: (value: string) => void;
  /** Error from Save (required value missing). */
  error?: string;
};

/**
 * Specification input on SCR-S-06 (S4.1):
 * - Choice: text field with matching existing values first, then "Add" for a new value
 *   (Figma 2513:23154, 2513:23202, 2743:17004).
 * - Number: number only, fixed unit shown (Figma 2743:17156).
 */
export function SpecificationField({ spec, value, onChange, error }: SpecificationFieldProps) {
  const [focused, setFocused] = useState(false);
  const label = `Specification: ${spec.name}${spec.required ? '' : ' (optional)'}`;

  if (spec.kind === 'number') {
    const notNumber = value !== '' && !/^\d+(\.\d+)?$/.test(value);
    return (
      <View>
        <TextField
          label={`${label} (${spec.unit})`}
          placeholder={`0 ${spec.unit}`}
          value={value}
          onChangeText={onChange}
          keyboardType="decimal-pad"
          error={notNumber ? 'Enter a number. The unit is fixed.' : error}
        />
      </View>
    );
  }

  const typed = value.trim();
  const isExisting = spec.values.includes(typed);
  const matches = typed ? spec.values.filter((v) => v.toLowerCase().includes(typed.toLowerCase())) : spec.values;
  const tooLong = !isExisting && typed.length > NEW_VALUE_MAX;
  const showList = focused && !isExisting;

  return (
    <View>
      <TextField
        label={label}
        placeholder="Type to search values"
        value={value}
        onChangeText={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        error={
          tooLong
            ? `New value: ${typed.length} characters. Shorten it, or pick an existing value.`
            : error
        }
      />
      {!error && !tooLong ? (
        <Text style={[CanvasType.helper, styles.hint]}>Pick an existing value or add a new one.</Text>
      ) : null}
      {showList ? (
        <View style={styles.list} accessibilityRole="list">
          {matches.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              onPress={() => onChange(option)}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
              <Text style={[CanvasType.body, styles.optionText]}>{option}</Text>
            </Pressable>
          ))}
          {typed && !isExisting && !tooLong ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                onChange(typed);
                setFocused(false);
              }}
              style={({ pressed }) => [styles.option, styles.newOption, pressed && styles.pressed]}>
              <Text style={[CanvasType.label, styles.add]}>+ Add “{typed}” as a new value</Text>
              <Text style={[CanvasType.helper, styles.hint]}>
                A new value is shared with other suppliers and cannot be renamed or deleted later.
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  hint: {
    color: CanvasColors.textSecondary,
    marginTop: 6,
  },
  list: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.surfaceDefault,
    overflow: 'hidden',
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  newOption: {
    borderBottomWidth: 0,
    backgroundColor: '#FFF3EA',
  },
  pressed: {
    backgroundColor: CanvasColors.bgPrimary,
  },
  optionText: {
    color: CanvasColors.textPrimary,
  },
  add: {
    color: CanvasColors.actionPrimary,
  },
});
