/** Fake buyer orders (frontend only). Text follows the Figma samples. */
import type { StatusTone } from '@/components/canvas';

export type BuyerOrder = {
  id: string;
  supplier: string;
  supplierCity: string;
  placed: string;
  status: string;
  statusTone: StatusTone;
  /** Order details state this sample opens in (order-states.ts). */
  state: string;
  paid?: boolean;
  fulfillment: 'delivery' | 'pickup';
  items: { name: string; detail: string; total: number }[];
  deliveryFee: number;
};

const ABC_ITEMS = [
  { name: 'Cement', detail: '10 packs · ₱340.00 / pack', total: 3400 },
  { name: 'Steel Bar Grade 40', detail: '20 packs · ₱270.00 / pack', total: 5400 },
];

export const SAMPLE_ORDERS: BuyerOrder[] = [
  {
    id: 'CN-10241',
    supplier: 'ABC Hardware Store',
    supplierCity: 'Antipolo, Rizal',
    placed: 'Oct 12, 2026',
    status: 'Out for delivery',
    statusTone: 'info',
    state: 'out',
    fulfillment: 'delivery',
    items: ABC_ITEMS,
    deliveryFee: 250,
  },
  {
    id: 'CN-10242',
    supplier: 'BuildMart Supply',
    supplierCity: 'Pasig City',
    placed: 'Oct 12, 2026',
    status: 'Awaiting Acceptance',
    statusTone: 'info',
    state: 'default',
    fulfillment: 'delivery',
    items: [{ name: 'Plywood 1/2 inch', detail: '5 packs · ₱650.00 / pack', total: 3250 }],
    deliveryFee: 200,
  },
  {
    id: 'CN-10236',
    supplier: 'ABC Hardware Store',
    supplierCity: 'Antipolo, Rizal',
    placed: 'Oct 10, 2026',
    status: 'Accepted',
    statusTone: 'info',
    state: 'accepted',
    fulfillment: 'delivery',
    items: [{ name: 'Electrical wire 3.5 mm²', detail: '2 rolls · ₱2,150.00 / roll', total: 4300 }],
    deliveryFee: 250,
  },
  {
    id: 'CN-10233',
    supplier: 'BuildMart Supply',
    supplierCity: 'Pasig City',
    placed: 'Oct 9, 2026',
    status: 'Ready for delivery',
    statusTone: 'info',
    state: 'ready',
    fulfillment: 'delivery',
    items: [{ name: 'Latex paint, white', detail: '4 cans · ₱780.00 / can', total: 3120 }],
    deliveryFee: 200,
  },
  {
    id: 'CN-10177',
    supplier: 'BuildMart Supply',
    supplierCity: 'Pasig City',
    placed: 'Oct 2, 2026',
    status: 'Awaiting buyer confirmation',
    statusTone: 'warning',
    state: 'delivered',
    paid: true,
    fulfillment: 'delivery',
    items: [{ name: 'Plywood 1/2 inch', detail: '5 packs · ₱650.00 / pack', total: 3250 }],
    deliveryFee: 200,
  },
  {
    id: 'CN-10230',
    supplier: 'BuildMart Supply',
    supplierCity: 'Cainta, Rizal',
    placed: 'Oct 8, 2026',
    status: 'Completed',
    statusTone: 'success',
    state: 'completed',
    paid: true,
    fulfillment: 'pickup',
    items: [{ name: 'Plywood 1/2 inch', detail: '5 packs · ₱650.00 / pack', total: 3250 }],
    deliveryFee: 0,
  },
  {
    id: 'CN-10218',
    supplier: 'ABC Hardware Store',
    supplierCity: 'Antipolo, Rizal',
    placed: 'Oct 2, 2026',
    status: 'Cancelled',
    statusTone: 'neutral',
    state: 'no-answer',
    fulfillment: 'delivery',
    items: [{ name: 'Hollow Blocks 4 inch', detail: '200 pieces · ₱18.00 / piece', total: 3600 }],
    deliveryFee: 250,
  },
  {
    id: 'CN-10205',
    supplier: 'Metro Steel Supply',
    supplierCity: 'Caloocan City',
    placed: 'Sep 28, 2026',
    status: 'Declined',
    statusTone: 'error',
    state: 'declined',
    fulfillment: 'delivery',
    items: [{ name: 'Deformed bar 12 mm', detail: '30 pieces · ₱310.00 / piece', total: 9300 }],
    deliveryFee: 300,
  },
];

export function findOrder(id?: string) {
  return SAMPLE_ORDERS.find((o) => o.id === id) ?? SAMPLE_ORDERS[0];
}
