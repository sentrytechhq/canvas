import { forwardRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { CanvasColors, CanvasFont, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { FieldError, type FieldErrorAction } from './field-error';

type BaseFieldProps = Omit<TextInputProps, 'style' | 'editable'> & {
  label: string;
  error?: string;
  /** Inline link after the error text. */
  errorAction?: FieldErrorAction;
  /** Error border with no message under this field (the message sits under another field). */
  invalid?: boolean;
  disabled?: boolean;
};

type FieldShellProps = BaseFieldProps & {
  /** Fixed text before the input, e.g. "+63". */
  prefix?: string;
  /** Element after the input, e.g. the Show toggle. */
  trailing?: ReactNode;
};

/**
 * Shared shell for `Form / Text field`, `Form / Mobile number` and `Form / Password`.
 * States: Default, Focused, Filled, Disabled, Error (style guide 7.2).
 */
export const FieldShell = forwardRef<TextInputInstance, FieldShellProps>(function FieldShell(
  { label, error, errorAction, invalid = false, disabled = false, prefix, trailing, onFocus, onBlur, ...inputProps },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(error) || invalid;

  return (
    <View>
      <Text style={[CanvasType.label, styles.label, disabled && styles.disabledText]}>{label}</Text>
      <View
        style={[
          styles.box,
          focused && styles.boxFocused,
          hasError && styles.boxError,
          disabled && styles.boxDisabled,
        ]}>
        {prefix ? (
          <View style={styles.prefix}>
            <Text style={[CanvasType.body, styles.prefixText, disabled && styles.disabledText]}>{prefix}</Text>
          </View>
        ) : null}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          accessibilityState={{ disabled }}
          aria-invalid={hasError}
          editable={!disabled}
          placeholderTextColor={disabled ? CanvasColors.textDisabled : CanvasColors.textPlaceholder}
          selectionColor={CanvasColors.actionPrimary}
          style={[styles.input, disabled && styles.disabledText]}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...inputProps}
        />
        {trailing}
      </View>
      <FieldError message={error} action={errorAction} />
    </View>
  );
});

/** `Form / Text field` */
export const TextField = forwardRef<TextInputInstance, BaseFieldProps>(function TextField(props, ref) {
  return <FieldShell ref={ref} {...props} />;
});

/**
 * `Form / Mobile number` with the fixed +63 prefix, as drawn in Figma.
 * Style guide section 11 item 4: prefix vs. free entry is still open.
 */
export const MobileNumberField = forwardRef<TextInputInstance, BaseFieldProps>(function MobileNumberField(props, ref) {
  return <FieldShell ref={ref} prefix="+63" keyboardType="phone-pad" textContentType="telephoneNumber" {...props} />;
});

/** `Form / Password` with a Show / Hide toggle. */
export const PasswordField = forwardRef<TextInputInstance, BaseFieldProps>(function PasswordField(props, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <FieldShell
      ref={ref}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      trailing={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? `Hide ${props.label}` : `Show ${props.label}`}
          disabled={props.disabled}
          hitSlop={8}
          onPress={() => setVisible((value) => !value)}
          style={styles.toggle}>
          <Text style={[CanvasType.label, styles.toggleText, props.disabled && styles.disabledText]}>
            {visible ? 'Hide' : 'Show'}
          </Text>
        </Pressable>
      }
    />
  );
});

const styles = StyleSheet.create({
  label: {
    color: CanvasColors.textPrimary,
    marginBottom: 8,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: CanvasSize.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.surfaceDefault,
    // Keep the content still when the border grows from 1 to 2 px.
    paddingHorizontal: 15,
  },
  boxFocused: {
    borderWidth: 2,
    borderColor: CanvasColors.actionPrimary,
    paddingHorizontal: 14,
  },
  boxError: {
    borderWidth: 2,
    borderColor: CanvasColors.statusErrorBorder,
    paddingHorizontal: 14,
  },
  boxDisabled: {
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.buttonDisabledFill,
    paddingHorizontal: 15,
  },
  prefix: {
    paddingRight: 12,
    marginRight: 12,
    borderRightWidth: 1,
    borderRightColor: CanvasColors.borderSubtle,
  },
  prefixText: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    fontFamily: CanvasFont,
    fontSize: 16,
    color: CanvasColors.textPrimary,
    paddingVertical: 0,
  },
  toggle: {
    paddingLeft: 12,
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  toggleText: {
    color: CanvasColors.textPrimary,
  },
  disabledText: {
    color: CanvasColors.textDisabled,
  },
});
