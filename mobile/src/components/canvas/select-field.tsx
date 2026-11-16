import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { BottomSheet } from './bottom-sheet';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { FieldError } from './field-error';
import { Icon } from './icon';

type BaseProps = {
  label: string;
  placeholder?: string;
  options: readonly string[];
  error?: string;
  disabled?: boolean;
  helper?: string;
};

type SingleProps = BaseProps & { multiple?: false; value: string | null; onChange: (value: string) => void };
type MultiProps = BaseProps & { multiple: true; value: string[]; onChange: (value: string[]) => void };

/**
 * `Form / Dropdown` (style guide 7.2): pick from a fixed list in a bottom sheet.
 * With `multiple`, the sheet shows checkboxes and a Done button.
 */
export function SelectField(props: SingleProps | MultiProps) {
  const { label, placeholder = 'Select from the list', options, error, disabled = false, helper } = props;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const hasError = Boolean(error);

  const shown = props.multiple ? props.value.join(', ') : props.value ?? '';

  function openSheet() {
    if (props.multiple) setDraft(props.value);
    setOpen(true);
  }

  return (
    <View>
      <Text style={[CanvasType.label, styles.label, disabled && styles.disabledText]}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${shown || placeholder}`}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={openSheet}
        style={[styles.box, hasError && styles.boxError, disabled && styles.boxDisabled]}>
        <Text
          numberOfLines={1}
          style={[CanvasType.body, styles.value, !shown && styles.placeholder, disabled && styles.disabledText]}>
          {shown || placeholder}
        </Text>
        <Icon name="expand_more" color={disabled ? CanvasColors.textDisabled : CanvasColors.textPrimary} />
      </Pressable>
      {helper && !hasError ? <Text style={[CanvasType.helper, styles.helper]}>{helper}</Text> : null}
      <FieldError message={error} />

      <BottomSheet
        visible={open}
        title={label}
        onClose={() => setOpen(false)}
        footer={
          props.multiple ? (
            <Button
              label="Done"
              fullWidth
              onPress={() => {
                props.onChange(draft);
                setOpen(false);
              }}
            />
          ) : undefined
        }>
        {options.map((option) =>
          props.multiple ? (
            <Checkbox
              key={option}
              label={option}
              checked={draft.includes(option)}
              onChange={(checked) =>
                setDraft((prev) => (checked ? [...prev, option] : prev.filter((o) => o !== option)))
              }
            />
          ) : (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: props.value === option }}
              onPress={() => {
                props.onChange(option);
                setOpen(false);
              }}
              style={styles.option}>
              <Text style={[CanvasType.body, styles.optionText]}>{option}</Text>
              {props.value === option ? <Icon name="check" color={CanvasColors.actionPrimary} /> : null}
            </Pressable>
          ),
        )}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: CanvasColors.textPrimary,
    marginBottom: 8,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: CanvasSize.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    borderRadius: CanvasRadius.field,
    paddingHorizontal: 15,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  boxError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
    paddingHorizontal: 14,
  },
  boxDisabled: {
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.buttonDisabledFill,
  },
  value: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  placeholder: {
    color: CanvasColors.textPlaceholder,
  },
  disabledText: {
    color: CanvasColors.textDisabled,
  },
  helper: {
    color: CanvasColors.textSecondary,
    marginTop: 6,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  optionText: {
    color: CanvasColors.textPrimary,
  },
});
