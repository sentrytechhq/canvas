import { createLocalStore } from '@/utils/local-store';

/** Orders the supplier declined in this session, so the dashboard moves them to Declined. Frontend only. */
export const declinedOrders = createLocalStore<Record<string, string>>({});
