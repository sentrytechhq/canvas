import { createLocalStore } from '@/utils/local-store';

/** A saved place (SCR-B-19 fields). Frontend only: kept in memory while the app runs. */
export type SavedAddress = {
  id: string;
  name: string;
  address: string;
  details: string;
  note: string;
  landmark: string;
  contactName: string;
  contactNumber: string;
};

/** Starts empty so the Empty state (Figma 2595:15294) shows first. */
export const savedAddresses = createLocalStore<SavedAddress[]>([]);

/** One-time message for the next screen (e.g. "Address saved." after Save address). */
export const addressNotice = createLocalStore<string | null>(null);

/** Sample results for Find address (SCR-B-17). Not a real address search. */
export const SAMPLE_PLACES = [
  'Blk 4 Lot 12, Sampaguita St., San Jose, Antipolo City, Rizal',
  'Sumulong Highway, Mayamot, Antipolo City, Rizal',
  'Marcos Highway, Mayamot, Antipolo City, Rizal',
  'Ortigas Avenue Extension, San Isidro, Cainta, Rizal',
  'Felix Avenue, San Isidro, Cainta, Rizal',
  'Shaw Boulevard, Mandaluyong City, Metro Manila',
] as const;

/**
 * The buyer's current delivery address, shown in the catalog "Deliver to" row (AC-B-042/043).
 * Starts on the Figma sample; the "Address not set" sample state clears it.
 */
export const deliveryAddress = createLocalStore<string | null>('Blk 4 Lot 12, Sampaguita St., San Jose, Antipolo City');
