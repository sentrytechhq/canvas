import { createLocalStore } from '@/utils/local-store';

export type ProductStatus = 'Active' | 'Inactive';

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  itemType: string;
  description: string;
  specs: Record<string, string>;
  saleUnit: string;
  price: number;
  piecesPerUnit: number;
  stock: number;
  maxDeliverable: number;
  origin: string;
  photos: number;
  status: ProductStatus;
  /** Open orders that hold this product (S4.3 "In open orders" state). */
  openOrders: number;
};

/** Fake products shared by the Products list and the product form (frontend only). */
export const products = createLocalStore<Product[]>([
  {
    id: 'p1',
    name: 'Portland Cement 40 kg',
    brand: 'Republic',
    category: 'Cement · Bag',
    itemType: 'Portland cement, Type 1',
    description: 'Type 1 Portland cement, 40 kg bag. Suitable for general construction.',
    specs: { 'Cement type': 'Type I', 'Weight per bag': '40' },
    saleUnit: 'Bag (40 kg)',
    price: 340,
    piecesPerUnit: 1,
    stock: 120,
    maxDeliverable: 200,
    origin: 'Philippines',
    photos: 3,
    status: 'Active',
    openOrders: 2,
  },
  {
    id: 'p2',
    name: 'Steel Bar Grade 40',
    brand: 'SteelAsia',
    category: 'Steel · Rebar',
    itemType: 'Deformed bar',
    description: '10 mm deformed bar, 6 m length.',
    specs: { Diameter: '10', Grade: 'Grade 40' },
    saleUnit: 'Pack',
    price: 270,
    piecesPerUnit: 5,
    stock: 340,
    maxDeliverable: 100,
    origin: 'Philippines',
    photos: 1,
    status: 'Active',
    openOrders: 0,
  },
  {
    id: 'p3',
    name: 'Floor Tile 60 x 60',
    brand: 'Mariwasa',
    category: 'Tiles · Floor',
    itemType: 'Porcelain floor tile',
    description: 'Porcelain floor tile, 4 pieces per box.',
    specs: { Finish: 'Matte', Size: '60 x 60 cm' },
    saleUnit: 'Box',
    price: 650,
    piecesPerUnit: 4,
    stock: 0,
    maxDeliverable: 50,
    origin: 'Philippines',
    photos: 2,
    status: 'Active',
    openOrders: 0,
  },
]);

export const SALE_UNITS = ['Bag (40 kg)', 'Pack', 'Box', 'Piece', 'Roll', 'Sheet'] as const;
export const ORIGINS = ['Philippines', 'China', 'Japan', 'Vietnam', 'Other'] as const;
