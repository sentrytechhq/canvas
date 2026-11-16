import { StyleSheet, Text } from 'react-native';

import { Checkbox } from '@/components/canvas';

import type { LegalSheetKind } from './legal-sheet';

type ConsentCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Opens the Terms or Privacy sheet; the screen owns the LegalSheet. */
  onOpen: (kind: LegalSheetKind) => void;
  error?: string;
  disabled?: boolean;
  /** Supplier registration links the Supplier Terms and Conditions. */
  supplier?: boolean;
};

/**
 * Consent line (style guide B1.1 field 7, `Form / Checkbox`): "I agree to the Terms and
 * Conditions and have read the Privacy Policy". The bold words are links to the sheets.
 * Used on Buyer registration, Supplier registration and Sign in (both tabs).
 */
export function ConsentCheckbox({ checked, onChange, onOpen, error, disabled, supplier = false }: ConsentCheckboxProps) {
  const terms = supplier ? 'Supplier Terms and Conditions' : 'Terms and Conditions';

  return (
    <Checkbox
      checked={checked}
      onChange={onChange}
      error={error}
      disabled={disabled}
      accessibilityLabel={`I agree to the ${terms} and have read the Privacy Policy`}
      label={
        <>
          I agree to the{' '}
          <Text accessibilityRole="link" style={styles.link} onPress={() => onOpen('terms')}>
            {terms}
          </Text>{' '}
          and have read the{' '}
          <Text accessibilityRole="link" style={styles.link} onPress={() => onOpen('privacy')}>
            Privacy Policy
          </Text>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  link: {
    fontWeight: '700',
  },
});
