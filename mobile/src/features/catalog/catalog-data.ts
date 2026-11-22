import type { IconName } from '@/components/canvas';

/**
 * Fake buyer catalog (frontend only; no API). Names, cities and amounts follow the
 * High-Fidelity samples where Figma shows them (ABC Hardware Store, BuildMart Supply,
 * Metro Steel Supply; Cement ₱340.00 / pack, 120 packs in stock).
 */
export type Coverage = 'delivers' | 'out' | 'pickup';

export type CatalogSupplier = {
  id: string;
  name: string;
  city: string;
  address: string;
  contact: string;
  hours: string;
  description: string;
  leadDays: number;
  deliveryFee: number;
  /** Coverage for the sample buyer address (Antipolo City). */
  coverage: Coverage;
  fulfillment: 'Delivery' | 'Pickup' | 'Delivery and pickup';
};

export type CatalogProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  unitPlural: string;
  stock: number;
  category: string;
  brand: string;
  supplierId: string;
  supplierName?: string;
  imageUrls?: string[];
  supplierCity?: string;
  leadDays?: number;
  coverage?: Coverage | null;
  deliveryFee?: string | null;
  deliveryCity?: string | null;
  /** Shown on the details screen (B3.1) and used by search on spec values (AC-B-044). */
  specs: { name: string; value: string }[];
  /** Newer first for the "Latest" sort; a plain counter, not a date. */
  addedOrder: number;
};

export const SUPPLIERS: CatalogSupplier[] = [
  {
    id: 'abc-hardware',
    name: 'ABC Hardware Store',
    city: 'Antipolo',
    address: '12 Sumulong Highway, Antipolo, Rizal',
    contact: '0917 000 1234',
    hours: 'Mon to Sat, 8:00 AM to 5:00 PM',
    description: 'Cement, steel and lumber for builders in Rizal.',
    leadDays: 2,
    deliveryFee: 250,
    coverage: 'delivers',
    fulfillment: 'Delivery and pickup',
  },
  {
    id: 'buildmart',
    name: 'BuildMart Supply',
    city: 'Pasig',
    address: '88 C. Raymundo Avenue, Pasig City',
    contact: '0918 222 3344',
    hours: 'Mon to Sun, 7:00 AM to 6:00 PM',
    description: 'Plywood, paint and finishing materials.',
    leadDays: 1,
    deliveryFee: 200,
    coverage: 'delivers',
    fulfillment: 'Delivery',
  },
  {
    id: 'metro-steel',
    name: 'Metro Steel Supply',
    city: 'Caloocan',
    address: '5 A. Mabini Street, Caloocan City',
    contact: '0919 555 6677',
    hours: 'Mon to Sat, 8:00 AM to 5:00 PM',
    description: 'Steel bars, angle bars and wire.',
    leadDays: 3,
    deliveryFee: 300,
    coverage: 'out',
    fulfillment: 'Delivery',
  },
  {
    id: 'rizal-depot',
    name: 'Rizal Builders Depot',
    city: 'Taytay',
    address: '21 Manila East Road, Taytay, Rizal',
    contact: '0920 777 8899',
    hours: 'Mon to Sat, 8:00 AM to 4:00 PM',
    description: 'Tools and tiles. Pickup at the store only.',
    leadDays: 0,
    deliveryFee: 0,
    coverage: 'pickup',
    fulfillment: 'Pickup',
  },
];

export const PRODUCTS: CatalogProduct[] = [
  {
    id: 'cement',
    name: 'Cement',
    description: '40 kg bag · General-purpose cement for concrete and masonry.',
    price: 340,
    unit: 'pack',
    unitPlural: 'packs',
    stock: 120,
    category: 'Cement',
    brand: 'Cemex',
    supplierId: 'abc-hardware',
    addedOrder: 3,
    specs: [
      { name: 'Item type', value: 'Portland cement' },
      { name: 'Cement type', value: 'Type I' },
      { name: 'Weight', value: '40 kg' },
      { name: 'Brand', value: 'Cemex' },
      { name: 'Condition', value: 'New' },
      { name: 'Country of origin', value: 'Philippines' },
      { name: 'Sale unit', value: 'Pack' },
      { name: 'Pieces per pack', value: '1 bag' },
    ],
  },
  {
    id: 'rebar-g40',
    name: 'Steel bar 10 mm',
    description: 'Grade 40 · 10 m',
    price: 200,
    unit: 'piece',
    unitPlural: 'pieces',
    stock: 300,
    category: 'Steel',
    brand: 'Sample Brand A',
    supplierId: 'abc-hardware',
    addedOrder: 5,
    specs: [
      { name: 'Item type', value: 'Deformed bar' },
      { name: 'Grade', value: 'Grade 40' },
      { name: 'Diameter', value: '10 mm' },
      { name: 'Length', value: '10 m' },
      { name: 'Sale unit', value: 'Piece' },
    ],
  },
  {
    id: 'rebar-g60',
    name: 'Deformed bar 12 mm',
    description: '12 mm · 6 m',
    price: 310,
    unit: 'piece',
    unitPlural: 'pieces',
    stock: 80,
    category: 'Steel',
    brand: 'Sample Brand B',
    supplierId: 'metro-steel',
    addedOrder: 8,
    specs: [
      { name: 'Item type', value: 'Deformed bar' },
      { name: 'Grade', value: 'Grade 60' },
      { name: 'Diameter', value: '12 mm' },
      { name: 'Sale unit', value: 'Piece' },
    ],
  },
  {
    id: 'plywood',
    name: 'Plywood 1/2 inch',
    description: '4 x 8 ft marine plywood',
    price: 650,
    unit: 'pack',
    unitPlural: 'packs',
    stock: 45,
    category: 'Lumber',
    brand: 'Sample Brand C',
    supplierId: 'buildmart',
    addedOrder: 2,
    specs: [
      { name: 'Item type', value: 'Marine plywood' },
      { name: 'Thickness', value: '1/2 inch' },
      { name: 'Size', value: '4 x 8 ft' },
      { name: 'Sale unit', value: 'Pack' },
    ],
  },
  {
    id: 'paint-white',
    name: 'Latex paint, white',
    description: '4 L can · Flat finish',
    price: 780,
    unit: 'can',
    unitPlural: 'cans',
    stock: 60,
    category: 'Paints',
    brand: 'Boysen',
    supplierId: 'buildmart',
    addedOrder: 6,
    specs: [
      { name: 'Item type', value: 'Latex paint' },
      { name: 'Volume', value: '4 L' },
      { name: 'Finish', value: 'Flat' },
    ],
  },
  {
    id: 'drill',
    name: 'Cordless drill 18V',
    description: 'With battery and charger',
    price: 3450,
    unit: 'piece',
    unitPlural: 'pieces',
    stock: 0,
    category: 'Tools',
    brand: 'Makita',
    supplierId: 'rizal-depot',
    addedOrder: 7,
    specs: [
      { name: 'Item type', value: 'Cordless drill' },
      { name: 'Voltage', value: '18V' },
    ],
  },
  {
    id: 'wire',
    name: 'Electrical wire 3.5 mm²',
    description: '75 m roll',
    price: 2150,
    unit: 'roll',
    unitPlural: 'rolls',
    stock: 25,
    category: 'Electrical',
    brand: 'Sample Brand D',
    supplierId: 'abc-hardware',
    addedOrder: 4,
    specs: [
      { name: 'Item type', value: 'THHN wire' },
      { name: 'Size', value: '3.5 mm²' },
      { name: 'Length', value: '75 m' },
    ],
  },
  {
    id: 'tile',
    name: 'Ceramic floor tile',
    description: '60 x 60 cm · Matte',
    price: 85,
    unit: 'piece',
    unitPlural: 'pieces',
    stock: 900,
    category: 'Tiles',
    brand: 'Sample Brand A',
    supplierId: 'rizal-depot',
    addedOrder: 1,
    specs: [
      { name: 'Item type', value: 'Ceramic floor tile' },
      { name: 'Size', value: '60 x 60 cm' },
      { name: 'Finish', value: 'Matte' },
    ],
  },
  {
    id: 'steel-bar-g40',
    name: 'Steel Bar Grade 40',
    description: 'Grade 40 · 10 mm · 10 pieces per pack',
    price: 270,
    unit: 'pack',
    unitPlural: 'packs',
    stock: 80,
    category: 'Steel',
    brand: 'Sample Brand A',
    supplierId: 'abc-hardware',
    addedOrder: 12,
    specs: [
      { name: 'Item type', value: 'Deformed bar' },
      { name: 'Grade', value: 'Grade 40' },
      { name: 'Diameter', value: '10 mm' },
      { name: 'Sale unit', value: 'Pack' },
      { name: 'Pieces per pack', value: '10 pieces' },
    ],
  },
  {
    id: 'roofing-galv',
    name: 'Galvanized Roofing Sheet',
    description: 'Corrugated · 0.4 mm · 8 ft',
    price: 420,
    unit: 'sheet',
    unitPlural: 'sheets',
    stock: 150,
    category: 'Roofing',
    brand: 'Sample Brand C',
    supplierId: 'buildmart',
    addedOrder: 13,
    specs: [
      { name: 'Item type', value: 'Corrugated sheet' },
      { name: 'Thickness', value: '0.4 mm' },
      { name: 'Length', value: '8 ft' },
      { name: 'Sale unit', value: 'Sheet' },
    ],
  },
  {
    id: 'hollow-blocks',
    name: 'Hollow Blocks 4 inch',
    description: 'Concrete hollow block · 4 inch',
    price: 14,
    unit: 'piece',
    unitPlural: 'pieces',
    stock: 2000,
    category: 'Cement',
    brand: 'Sample Brand D',
    supplierId: 'buildmart',
    addedOrder: 14,
    specs: [
      { name: 'Item type', value: 'Hollow block' },
      { name: 'Size', value: '4 inch' },
      { name: 'Sale unit', value: 'Piece' },
    ],
  },
];

export const CATEGORY_CHIPS = ['All', 'Cement', 'Steel', 'Lumber', 'Roofing', 'Tools', 'Electrical'] as const;

/**
 * "Shop by category" sample tiles, in the order of the two scrolling rows drawn on the Shop tab
 * (top row: Cement, Lumber, Plumbing, Paints, Doors & hardware, Safety; bottom row: Steel,
 * Roofing, Electrical, Tiles, Tools, Other).
 */
export const CATEGORY_TILES = [
  { name: 'Cement', icon: 'deployed_code' },
  { name: 'Lumber', icon: 'layers' },
  { name: 'Plumbing', icon: 'water_drop' },
  { name: 'Paints', icon: 'format_paint' },
  { name: 'Doors & hardware', icon: 'door_front' },
  { name: 'Safety', icon: 'health_and_safety' },
  { name: 'Steel', icon: 'reorder' },
  { name: 'Roofing', icon: 'home' },
  { name: 'Electrical', icon: 'bolt' },
  { name: 'Tiles', icon: 'grid_view' },
  { name: 'Tools', icon: 'construction' },
  { name: 'Other', icon: 'more_horiz' },
] as const satisfies readonly { name: string; icon: IconName }[];

/** Products in the order the Shop tab picture shows them; the rest follow. */
export const SHOP_PICTURE_ORDER = ['cement', 'steel-bar-g40', 'plywood', 'roofing-galv', 'hollow-blocks'];

/** "Top brands" samples with a lead time line, as drawn. */
export const TOP_BRANDS = [
  { name: 'Holcim', lead: '2 days' },
  { name: 'Eagle Cement', lead: '1 day' },
  { name: 'Boysen', lead: '2 days' },
  { name: 'Bosch', lead: '3 days' },
  { name: 'Makita', lead: '0 days' },
  { name: 'Stanley', lead: '3 days' },
] as const;

export function supplierById(id: string | undefined) {
  return SUPPLIERS.find((s) => s.id === id);
}

export function productById(id: string | undefined) {
  return PRODUCTS.find((p) => p.id === id);
}

/** "0 days" for 0, "1 day", otherwise "N days" (same-day idea stays for later). */
export function leadLabel(days: number) {
  return days === 1 ? '1 day' : `${days} days`;
}

/** Products whose name, supplier, category or brand match; spec value matches are reported apart. */
export function searchProducts(query: string, category: string) {
  const q = query.trim().toLowerCase();
  const inCategory = PRODUCTS.filter((p) => category === 'All' || p.category === category);
  if (!q) return { results: inCategory, specMatch: null as string | null };
  const byText = inCategory.filter((p) => {
    const supplier = supplierById(p.supplierId);
    return [p.name, p.description, p.category, p.brand, supplier?.name ?? ''].some((v) => v.toLowerCase().includes(q));
  });
  if (byText.length > 0) return { results: byText, specMatch: null };
  const bySpec = inCategory.filter((p) => p.specs.some((s) => s.value.toLowerCase().includes(q)));
  const value = bySpec[0]?.specs.find((s) => s.value.toLowerCase().includes(q))?.value ?? null;
  return { results: bySpec, specMatch: value };
}
