import { createLocalStore } from '@/utils/local-store';

/** Store setup values (SCR-S-03). Frontend only: kept in memory while the app runs. */
export type StoreProfile = {
  name: string;
  logo: string[];
  banner: string[];
  street: string;
  barangay: string;
  province: string | null;
  city: string | null;
  mobile: string;
  days: string | null;
  opens: string | null;
  closes: string | null;
  description: string;
  fulfillment: 'Delivery' | 'Pickup' | 'Delivery and pickup';
  leadDays: number;
};

/** Starts as a new store: name from registration, address not filled yet (Figma Default). */
export const storeProfile = createLocalStore<StoreProfile>({
  name: 'ABC Hardware Store',
  logo: [],
  banner: [],
  street: '',
  barangay: '',
  province: null,
  city: null,
  mobile: '',
  days: 'Monday to Saturday',
  opens: '7:00 AM',
  closes: '5:00 PM',
  description: '',
  fulfillment: 'Delivery',
  leadDays: 2,
});

export const storePublished = createLocalStore<boolean>(false);
