import { createLocalStore } from '@/utils/local-store';

import type { Fulfillment } from './sample-data';

/** Checkout choices shared by Delivery information (B4.3) and Review and pay (B4.4). Frontend only. */
export type CheckoutAddress = {
  street: string;
  barangay: string;
  city: string | null;
  province: string | null;
  landmark: string;
};

export const checkoutAddress = createLocalStore<CheckoutAddress>({
  street: 'Blk 4 Lot 12, Sampaguita St.',
  barangay: 'San Jose',
  city: 'Antipolo City',
  province: 'Rizal',
  landmark: 'Near the covered court',
});

/** Delivery or Pickup per supplier order (AC-B-095). */
export const checkoutFulfillment = createLocalStore<Record<string, Fulfillment>>({});

export const PROVINCES = ['Rizal', 'Metro Manila', 'Bulacan', 'Laguna', 'Cavite'] as const;

export const CITIES: Record<string, readonly string[]> = {
  Rizal: ['Antipolo City', 'Cainta', 'Taytay', 'San Mateo', 'Rodriguez'],
  'Metro Manila': ['Pasig City', 'Quezon City', 'Marikina City', 'Mandaluyong City', 'Caloocan City'],
  Bulacan: ['Malolos City', 'Meycauayan City'],
  Laguna: ['Santa Rosa City', 'Calamba City'],
  Cavite: ['Bacoor City', 'Imus City'],
};

/** Sample "today" for ready-by dates, so the dates match Figma (2 days -> Wed, Oct 14). */
const SAMPLE_TODAY = new Date(2026, 9, 12);

export function readyBy(leadDays: number) {
  const d = new Date(SAMPLE_TODAY);
  d.setDate(d.getDate() + leadDays);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

/** Sample per-order delivery cap for the B4.2 over-limit state (60 packs in cart, 50 delivered). */
export const DELIVERY_LIMIT = { productId: 'cement', max: 50, sampleInCart: 60 };
