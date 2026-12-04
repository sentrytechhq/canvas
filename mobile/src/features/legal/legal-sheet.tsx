import { StyleSheet, Text, View } from 'react-native';
import { useRef, useState } from 'react';

import { BottomSheet, Button } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { SUPPLIER_AGREEMENT } from './supplier-agreement';
import { PRIVACY, TERMS, type LegalBlock } from './legal-text';

export type LegalSheetKind = 'terms' | 'privacy' | 'supplier_terms';

type LegalSheetProps = {
  kind: LegalSheetKind | null;
  onClose: () => void;
  /** Supplier registration shows the Supplier Terms and Conditions (Figma 2874:12391). */
  supplier?: boolean;
  /** Only registration supplies this callback. Other document views are read-only. */
  onAccept?: (kind: LegalSheetKind) => void;
};

/**
 * Terms and Conditions sheet (Figma 2871:7) and Privacy Policy sheet (2871:75), shared by
 * registration, sign in and Account Settings. Text: Terms and Conditions v2 and Privacy
 * Policy Draft v2 (13 Nov 2026), see legal-text.ts.
 * Registration requires reaching the end before explicit acceptance. Settings are read-only.
 */
export function LegalSheet(props: LegalSheetProps) {
  return <LegalDocument key={props.kind ?? 'closed'} {...props} />;
}

function LegalDocument({ kind, onClose, onAccept }: LegalSheetProps) {
  const [reachedEnd, setReachedEnd] = useState(false);
  const metrics = useRef({ height: 0, content: 0, offset: 0 });
  function checkEnd() {
    const { height, content, offset } = metrics.current;
    if (height > 0 && content > 0 && offset + height >= content - 8) setReachedEnd(true);
  }
  const isTerms = kind === 'terms';
  const doc = kind === 'supplier_terms' ? SUPPLIER_AGREEMENT : isTerms ? TERMS : PRIVACY;

  return (
    <BottomSheet
      visible={kind !== null}
      title={kind === 'supplier_terms' ? 'Supplier agreement' : isTerms ? 'Terms and Conditions' : 'Privacy Policy'}
      onClose={onClose}
      scrollViewProps={{
        scrollEventThrottle: 16,
        onLayout: event => { metrics.current.height = event.nativeEvent.layout.height; checkEnd(); },
        onContentSizeChange: (_width, height) => { metrics.current.content = height; checkEnd(); },
        onScroll: event => {
          metrics.current.offset = event.nativeEvent.contentOffset.y;
          metrics.current.height = event.nativeEvent.layoutMeasurement.height;
          metrics.current.content = event.nativeEvent.contentSize.height;
          checkEnd();
        },
      }}
      footer={onAccept && kind ? <View style={{gap: 8}}>
        {!reachedEnd ? <Text style={[CanvasType.helper, styles.secondary]}>Scroll to the end to continue.</Text> : null}
        <Button label="I agree" fullWidth disabled={!reachedEnd} onPress={() => {
          if (!reachedEnd) return;
          onAccept(kind);
          onClose();
        }} />
      </View> : undefined}>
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
