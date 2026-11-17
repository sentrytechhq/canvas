import { StatusChip } from '@/components/canvas';

import type { Coverage } from './catalog-data';

const LABELS: Record<Coverage, { label: string; tone: 'success' | 'neutral' | 'info' }> = {
  delivers: { label: 'Delivers to you', tone: 'success' },
  out: { label: 'Out of reach', tone: 'neutral' },
  pickup: { label: 'Pickup only', tone: 'info' },
};

/** `Status / Coverage` badge (AC-B-042): words plus a dot, never color alone. */
export function CoverageChip({ coverage }: { coverage: Coverage }) {
  const { label, tone } = LABELS[coverage];
  return <StatusChip label={label} tone={tone} />;
}
