import { StyleSheet, Text, View } from 'react-native';

import { BottomSheet, Button } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { LEGAL_LAST_UPDATED, PRIVACY_SECTIONS, TERMS_SECTIONS } from './legal-text';

export type LegalSheetKind = 'terms' | 'privacy';

type LegalSheetProps = {
  kind: LegalSheetKind | null;
  onClose: () => void;
  /** Supplier registration shows the Supplier Terms and Conditions (Figma 2874:12391). */
  supplier?: boolean;
};

/**
 * Terms and Conditions sheet (Figma 2871:7) and Privacy Policy sheet (2871:75).
 * "I agree" shows on the Terms sheet only and just closes it; whether it also
 * ticks the consent box is not decided (spec gap 6), so it does not.
 */
export function LegalSheet({ kind, onClose, supplier = false }: LegalSheetProps) {
  const isTerms = kind === 'terms';
  const sections = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  return (
    <BottomSheet
      visible={kind !== null}
      title={isTerms ? (supplier ? 'Supplier Terms and Conditions' : 'Terms and Conditions') : 'Privacy Policy'}
      onClose={onClose}
      footer={isTerms ? <Button label="I agree" fullWidth onPress={onClose} /> : undefined}>
      <Text style={[CanvasType.helper, styles.updated]}>{LEGAL_LAST_UPDATED}</Text>
      {sections.map((section) => (
        <View key={section.heading} style={styles.section}>
          <Text style={[CanvasType.sectionTitle, styles.heading]}>{section.heading}</Text>
          <Text style={[CanvasType.bodySmall, styles.body]}>{section.body}</Text>
        </View>
      ))}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  updated: {
    color: CanvasColors.textSecondary,
    marginBottom: 12,
  },
  section: {
    marginBottom: 16,
    gap: 8,
  },
  heading: {
    color: CanvasColors.textPrimary,
  },
  body: {
    color: CanvasColors.textPrimary,
    lineHeight: 22,
  },
});
