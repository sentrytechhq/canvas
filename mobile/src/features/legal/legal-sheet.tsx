import { StyleSheet, Text, View } from 'react-native';

import { BottomSheet, Button } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { PRIVACY, TERMS, type LegalBlock } from './legal-text';

export type LegalSheetKind = 'terms' | 'privacy';

type LegalSheetProps = {
  kind: LegalSheetKind | null;
  onClose: () => void;
  /** Supplier registration shows the Supplier Terms and Conditions (Figma 2874:12391). */
  supplier?: boolean;
};

/**
 * Terms and Conditions sheet (Figma 2871:7) and Privacy Policy sheet (2871:75), shared by
 * registration, sign in and Account Settings. Text: Terms and Conditions v2 and Privacy
 * Policy Draft v2 (13 Nov 2026), see legal-text.ts.
 * "I agree" shows on the Terms sheet only and just closes it; whether it also
 * ticks the consent box is not decided (B1.1 spec gap 6), so it does not.
 */
export function LegalSheet({ kind, onClose, supplier = false }: LegalSheetProps) {
  const isTerms = kind === 'terms';
  const doc = isTerms ? TERMS : PRIVACY;

  return (
    <BottomSheet
      visible={kind !== null}
      title={isTerms ? (supplier ? 'Supplier Terms and Conditions' : 'Terms and Conditions') : 'Privacy Policy'}
      onClose={onClose}
      footer={isTerms ? <Button label="I agree" fullWidth onPress={onClose} /> : undefined}>
      <View style={styles.top}>
        <Text style={[CanvasType.sectionTitle, styles.docHeading]}>{doc.heading}</Text>
        <Text style={[CanvasType.bodySmall, styles.secondary]}>{doc.subtitle}</Text>
        <Text style={[CanvasType.helper, styles.secondary]}>{doc.version}</Text>
      </View>

      <View style={styles.meta}>
        {doc.meta.map((row, index) => (
          <View key={row.label} style={[styles.metaRow, index === doc.meta.length - 1 && styles.metaRowLast]}>
            <Text style={[CanvasType.label, styles.metaLabel]}>{row.label}</Text>
            <Text style={[CanvasType.bodySmall, styles.metaValue]}>{row.value}</Text>
          </View>
        ))}
      </View>

      <Text style={[CanvasType.helper, styles.note]}>{doc.revisionNote}</Text>

      {doc.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </BottomSheet>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case 'heading':
      return (
        <Text style={[CanvasType.sectionTitle, styles.heading]} accessibilityRole="header">
          {block.text}
        </Text>
      );
    case 'subheading':
      return <Text style={[CanvasType.label, styles.subheading]}>{block.text}</Text>;
    case 'paragraph':
      return <Text style={[CanvasType.bodySmall, styles.body, styles.paragraph]}>{block.text}</Text>;
    case 'bullet':
    case 'subbullet':
      return (
        <View style={[styles.bulletRow, block.type === 'subbullet' && styles.subbulletRow]}>
          <Text style={[CanvasType.bodySmall, styles.body]}>{block.type === 'bullet' ? '•' : '◦'}</Text>
          <Text style={[CanvasType.bodySmall, styles.body, styles.bulletText]}>{block.text}</Text>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  top: {
    gap: 4,
    marginBottom: 12,
  },
  docHeading: {
    color: CanvasColors.textPrimary,
  },
  secondary: {
    color: CanvasColors.textSecondary,
  },
  meta: {
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    borderRadius: 8,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  metaRowLast: {
    borderBottomWidth: 0,
  },
  metaLabel: {
    width: 88,
    color: CanvasColors.textSecondary,
  },
  metaValue: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  note: {
    color: CanvasColors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  heading: {
    color: CanvasColors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  subheading: {
    color: CanvasColors.textPrimary,
    marginTop: 8,
    marginBottom: 6,
  },
  body: {
    color: CanvasColors.textPrimary,
    lineHeight: 22,
  },
  paragraph: {
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 8,
    paddingLeft: 4,
    marginBottom: 6,
  },
  subbulletRow: {
    paddingLeft: 24,
  },
  bulletText: {
    flex: 1,
  },
});
