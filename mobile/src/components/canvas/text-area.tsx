import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { CanvasColors, CanvasFont, CanvasRadius, CanvasType } from '@/constants/theme';

import { FieldError } from './field-error';

type TextAreaProps = Omit<TextInputProps, 'style' | 'multiline'> & {
  label: string;
  error?: string;
  helper?: string;
};

/** `Form / Text area` (style guide 7.2): multi-line text. */
export function TextArea({ label, error, helper, onFocus, onBlur, ...inputProps }: TextAreaProps) {
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(error);
  return (
    <View>
      <Text style={[CanvasType.label, styles.label]}>{label}</Text>
      <TextInput
        multiline
        accessibilityLabel={label}
        aria-invalid={hasError}
        placeholderTextColor={CanvasColors.textPlaceholder}
        selectionColor={CanvasColors.actionPrimary}
        textAlignVertical="top"
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[styles.input, focused && styles.focused, hasError && styles.error]}
        {...inputProps}
      />
      {helper && !hasError ? <Text style={[CanvasType.helper, styles.helper]}>{helper}</Text> : null}
      <FieldError message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: CanvasColors.textPrimary,
    marginBottom: 8,
  },
  input: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    borderRadius: CanvasRadius.field,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontFamily: CanvasFont,
    fontSize: 16,
    color: CanvasColors.textPrimary,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  focused: {
    borderWidth: 2,
    borderColor: CanvasColors.actionPrimary,
    paddingHorizontal: 14,
  },
  error: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
    paddingHorizontal: 14,
  },
  helper: {
    color: CanvasColors.textSecondary,
    marginTop: 6,
  },
});
