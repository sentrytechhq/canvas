import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Banner, Card, Divider, InfoRow, Screen, StatusChip } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { formatPeso } from '@/utils/format';

/**
 * S9.1 View a problem report (Figma 2513:24000, AC-S-156): the report as the buyer filed it, read only.
 * The Replace / Refund / Decline buttons drawn in Figma and the "Report answered" frame
 * (2513:24158) are later releases and are not built.
 */
export function ProblemReportScreen() {
  return (
    <Screen title="Problem report" onBack={() => router.back()}>
      <Banner tone="info" title="Problem report from the buyer" message="This is what the buyer filed. You can read it here; answering comes in a later release." />

      <Card title="Order #CNV-1042" titleAside={<StatusChip label="Submitted" tone="info" />}>
        <Text style={[CanvasType.helper, styles.muted]}>Oct 12, 2026 · Juan Dela Cruz</Text>
      </Card>

      <Card title="Problem report" titleAside={<StatusChip label="Submitted" tone="info" />}>
        <Text style={[CanvasType.bodySmall, styles.strong]}>Portland Cement 40 kg</Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Damaged item: 2 bags arrived torn. Buyer photo attached.</Text>
      </Card>

      <Card title="Items">
        <InfoRow label="Portland Cement 40 kg" value={formatPeso(3400)} />
        <Text style={[CanvasType.helper, styles.muted]}>10 bags</Text>
        <InfoRow label="Steel Bar Grade 40" value={formatPeso(540)} />
        <Text style={[CanvasType.helper, styles.muted]}>2 packs</Text>
        <Divider />
        <InfoRow label="Total" value={formatPeso(3940)} strong />
      </Card>

      <Card title="Payment">
        <InfoRow label="Cash on delivery" aside={<StatusChip label="Paid" tone="success" />} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: {
    color: CanvasColors.textSecondary,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
});
