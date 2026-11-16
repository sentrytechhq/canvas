/** Fake buyer orders (frontend only). Text follows the Figma samples. */
import type { StatusTone } from '@/components/canvas';

export type BuyerOrder = {
  id: string;
  supplier: string;
  supplierCity: string;
  placed: string;
  status: string;
  statusTone: StatusTone;
  fulfillment: 'delivery' | 'pickup';
  items: { name: string; detail: string; total: number }[];
  deliveryFee: number;
};

export const SAMPLE_ORDERS: BuyerOrder[] = [
  {
    id: 'CN-10241',
    supplier: 'ABC Hardware Store',
    supplierCity: 'Antipolo, Rizal',
    placed: 'Oct 12, 2026',
    status: 'Awaiting Acceptance',
    statusTone: 'info',
    fulfillment: 'delivery',
    items: [
      { name: 'Cement', detail: '10 packs · ₱340.00 / pack', total: 3400 },
      { name: 'Steel Bar Grade 40', detail: '20 packs · ₱270.00 / pack', total: 5400 },
    ],
    deliveryFee: 250,
  },
  {
    id: 'CN-10230',
    supplier: 'BuildMart Supply',
    supplierCity: 'Cainta, Rizal',
    placed: 'Oct 8, 2026',
    status: 'Completed',
    statusTone: 'success',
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
    fulfillment: 'delivery',
    items: [{ name: 'Hollow Blocks 4 inch', detail: '200 pieces · ₱18.00 / piece', total: 3600 }],
    deliveryFee: 250,
  },
];

export function findOrder(id?: string) {
  return SAMPLE_ORDERS.find((o) => o.id === id) ?? SAMPLE_ORDERS[0];
}
