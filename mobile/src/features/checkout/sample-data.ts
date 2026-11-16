/** Fake data for the checkout screens (frontend only; no API). Names and amounts follow the Figma samples. */
export const SAMPLE_PRODUCT = {
  id: 'cement',
  name: 'Cement',
  unit: 'pack',
  unitPlural: 'packs',
  price: 340,
  stock: 120,
  supplierId: 'abc-hardware',
  supplierName: 'ABC Hardware Store',
  description: '40 kg bag · General-purpose cement for concrete and masonry.',
};

export const SAMPLE_SUPPLIERS = [
  {
    id: 'abc-hardware',
    name: 'ABC Hardware Store',
    leadTime: 'Lead time 2 days · ready by about Wed, Oct 14',
    deliveryFee: 250,
    /** Over-limit sample: 60 packs in the cart, 50 per order delivered. */
    overLimit: { product: 'Cement', inCart: 60, max: 50, unitPlural: 'packs' },
  },
  {
    id: 'buildmart',
    name: 'BuildMart Supply',
    leadTime: 'Lead time 1 day · ready by about Tue, Oct 13',
    deliveryFee: 200,
    overLimit: null,
  },
] as const;

export type Fulfillment = 'delivery' | 'pickup';
