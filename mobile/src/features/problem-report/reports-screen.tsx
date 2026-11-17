import { router } from 'expo-router';
import { Text, StyleSheet } from 'react-native';

import { Card, InfoRow, Screen, StatusChip } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

/** Sample reports; every report is Submitted in the first build (AC-B-207). */
const REPORTS = [
  { id: 'RP-20318', order: 'CN-10177', item: 'Plywood 1/2 inch', reason: 'Damaged item', date: 'Oct 5, 2026' },
  { id: 'RP-20290', order: 'CN-10150', item: 'Cement', reason: 'Missing item', date: 'Sep 22, 2026' },
];

/** "Your reports" (B7.1, Figma 2513:21141 Report statuses): each report with its status. */
export function ReportsScreen() {
  return (
    <Screen title="Your reports" onBack={() => (router.canGoBack() ? router.back() : router.replace('/orders'))}>
      <Text style={[CanvasType.bodySmall, styles.muted]}>In the first build, reports are recorded only.</Text>
      {REPORTS.map((r) => (
        <Card key={r.id} title={`Report ${r.id}`} titleAside={<StatusChip label="Submitted" tone="info" />}>
          <InfoRow label="Order" value={r.order} />
          <InfoRow label="Item" value={r.item} />
          <InfoRow label="Reason" value={r.reason} />
          <InfoRow label="Submitted" value={r.date} />
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
});
