import type { CatalogProduct } from './catalog-data';

export type ProductRecord = {
  product_id: string;
  store_id: string;
  store_name: string;
  name: string;
  description: string;
  price_per_pack: string;
  sale_unit: string;
  pieces_per_pack: number;
  stock: number;
  status: string;
  category: string;
  brand: string;
  specifications: Record<string, unknown>;
  image_urls?: string[];
  created_at: string;
  item_type?: string;
  country_of_origin?: string;
  city_municipality?: string;
  province?: string;
  lead_time_days?: number;
  coverage?: 'delivers' | 'out' | 'pickup' | null;
  delivery_fee?: string | null;
  delivery_city?: string | null;
};

export type StoreRecord = {
  banner_url?: string | null;
  logo_url?: string | null;
  hours?: {day_of_week: string; is_closed: boolean; opening_time: string | null; closing_time: string | null}[];
  store_id: string;
  store_name: string;
  city_municipality?: string;
  barangay?: string;
  province?: string;
  street?: string;
  contact_number?: string;
  description?: string;
  permit_status: string;
  fulfillment?: { lead_time_days: number; offers_delivery: boolean; offers_pickup: boolean };
};

export type CatalogPage = {
  items: ProductRecord[];
  nextCursor: string | null;
  total?: number;
  search?: {
    version?: string;
    query: string;
    effectiveQuery: string;
    suggestion: string | null;
    synonyms: { term: string; alternatives: string[] }[];
  };
};

export function catalogProduct(row: ProductRecord): CatalogProduct {
  return {
    id: row.product_id,
    supplierId: row.store_id,
    supplierName: row.store_name,
    supplierCity: row.city_municipality,
    leadDays: row.lead_time_days,
    coverage: row.coverage,
    deliveryFee: row.delivery_fee,
    deliveryCity: row.delivery_city,
    name: row.name,
    description: row.description,
    price: Number(row.price_per_pack),
    unit: row.sale_unit,
    unitPlural: row.sale_unit,
    stock: row.status === 'out_of_stock' ? 0 : row.stock,
    category: row.category,
    brand: row.brand,
    specs: [{name: 'Item type', value: row.item_type ?? ''}, ...Object.entries(row.specifications ?? {}).map(([name, value]) => ({ name, value: typeof value === 'string' ? value : JSON.stringify(value) })), {name: 'Sale unit', value: row.sale_unit}, {name: 'Brand', value: row.brand}, {name: 'Condition', value: 'New'}, {name: 'Country of origin', value: row.country_of_origin ?? ''}, { name: 'Pieces per pack', value: String(row.pieces_per_pack) }].filter(spec => spec.value !== ''),
    imageUrls: row.image_urls ?? [],
    addedOrder: Date.parse(row.created_at),
  };
}
