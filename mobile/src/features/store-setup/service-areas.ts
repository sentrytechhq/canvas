import { createLocalStore } from '@/utils/local-store';

/** Fixed list of cities and municipalities (sample; the team seeds the real list for the test area). */
export const SERVICE_AREA_OPTIONS = ['Antipolo City', 'Cainta', 'Taytay', 'Angono', 'Binangonan', 'San Mateo', 'Rodriguez'] as const;

export type ServiceZone = { id: string; name: string; areas: string[]; fee: number };

/** Fake zones shared by Store setup and Add service area (frontend only, resets on reload). */
export const serviceZones = createLocalStore<ServiceZone[]>([
  { id: 'z1', name: 'Antipolo City', areas: ['Antipolo City'], fee: 250 },
  { id: 'z2', name: 'Rizal towns', areas: ['Cainta', 'Taytay'], fee: 350 },
]);
