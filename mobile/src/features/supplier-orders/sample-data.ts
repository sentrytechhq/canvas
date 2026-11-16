/** Fake supplier order (Figma sample CNV-1042). Frontend only. */
export const SAMPLE_ORDER = {
  id: 'CNV-1042',
  date: 'Oct 12, 2026',
  buyer: 'Juan Dela Cruz',
  phone: '0917 555 0198',
  address: 'Blk 4 Lot 12, Sampaguita St., Brgy. San Roque, Antipolo City, Rizal',
  store: 'ABC Hardware Store, Antipolo',
  readyBy: 'Oct 14 (lead time 2 days + 24 hours)',
  outSince: 'Oct 14, 9:00 AM',
  items: [
    { name: 'Portland Cement 40 kg', qty: '10 bags', total: 3400 },
    { name: 'Steel Bar Grade 40', qty: '2 packs', total: 540 },
  ],
};

export const ORDER_TOTAL = SAMPLE_ORDER.items.reduce((sum, i) => sum + i.total, 0);

export const DELIVERY_STEPS = ['Awaiting Acceptance', 'Accepted', 'Ready for delivery', 'Out for delivery', 'Delivered', 'Completed'];
export const PICKUP_STEPS = ['Awaiting Acceptance', 'Accepted', 'Ready for pickup', 'Awaiting buyer confirmation', 'Completed'];
