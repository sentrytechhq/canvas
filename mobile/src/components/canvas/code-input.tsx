import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputInstance } from 'react-native';

import { CanvasColors, CanvasFont, CanvasRadius, CanvasType } from '@/constants/theme';

import { FieldError } from './field-error';

type CodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  length?: number;
  error?: string;
};

/**
 * `Form / Code input` (style guide 7.2): six boxes, numeric keypad.
 * One hidden input holds the code so typing, paste and delete all work; the boxes
 * show the digits and the box being typed into.
 */
export function CodeInput({ value, onChange, label = '6-digit code', length = 6, error }: CodeInputProps) {
  const inputRef = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(error);

  return (
    <View>
      <Text style={[CanvasType.label, styles.label]}>{label}</Text>
      <Pressable onPress={() => inputRef.current?.focus()} style={styles.row} accessible={false}>
        {Array.from({ length }, (_, index) => {
          const active = focused && index === Math.min(value.length, length - 1);
          return (
            <View
              key={index}
              style={[styles.box, active && styles.boxActive, hasError && styles.boxError]}>
              <Text style={styles.digit}>{value[index] ?? ''}</Text>
            </View>
          );
        })}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, length))}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={length}
          accessibilityLabel={label}
          aria-invalid={hasError}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          caretHidden
          style={styles.hidden}
        />
      </Pressable>
      <FieldError message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: CanvasColors.textPrimary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  box: {
    flex: 1,
    height: 52,
    maxWidth: 52,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CanvasColors.surfaceDefault,
  },
  boxActive: {
    borderWidth: 2,
    borderColor: CanvasColors.actionPrimary,
  },
  boxError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
  },
  digit: {
    fontFamily: CanvasFont,
    fontSize: 22,
    fontWeight: '500',
    color: CanvasColors.textPrimary,
  },
  hidden: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
});
