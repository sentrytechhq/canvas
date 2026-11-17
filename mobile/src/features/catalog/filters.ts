import { supplierById, type CatalogProduct } from './catalog-data';

export type Shipping = 'any' | 'pickup' | 'delivery' | 'both';
export type SortKey = 'relevance' | 'latest' | 'price-high' | 'price-low';

export type Filters = {
  minPrice: string;
  maxPrice: string;
  shipping: Shipping;
  categories: string[];
  deliversOnly: boolean;
  brands: string[];
  cities: string[];
};

export const NO_FILTERS: Filters = {
  minPrice: '',
  maxPrice: '',
  shipping: 'any',
  categories: [],
  deliversOnly: false,
  brands: [],
  cities: [],
};

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'relevance', label: 'Relevance' },
  { key: 'latest', label: 'Latest' },
  { key: 'price-high', label: 'Price: High to Low' },
  { key: 'price-low', label: 'Price: Low to High' },
];

/** Badge groups: the first four show, the rest open with "Show more" (Figma 2619:15291). */
export const FILTER_CATEGORIES = ['Cement', 'Steel', 'Lumber', 'Tools', 'Electrical', 'Paints', 'Tiles', 'Roofing'];
export const FILTER_BRANDS = ['Sample Brand A', 'Sample Brand B', 'Sample Brand C', 'Sample Brand D', 'Cemex', 'Boysen', 'Makita'];
export const FILTER_CITIES = ['Quezon City', 'Caloocan', 'Valenzuela', 'Pasig', 'Antipolo', 'Taytay'];

export function activeFilterCount(f: Filters) {
  return (
    (f.minPrice || f.maxPrice ? 1 : 0) +
    (f.shipping !== 'any' ? 1 : 0) +
    (f.deliversOnly ? 1 : 0) +
    f.categories.length +
    f.brands.length +
    f.cities.length
  );
}

export function applyFilters(list: CatalogProduct[], f: Filters, sort: SortKey) {
  const min = Number(f.minPrice) || 0;
  const max = Number(f.maxPrice) || Infinity;
  const filtered = list.filter((p) => {
    const s = supplierById(p.supplierId);
    if (!s) return false;
    if (p.price < min || p.price > max) return false;
    if (f.shipping === 'pickup' && s.fulfillment === 'Delivery') return false;
    if (f.shipping === 'delivery' && s.fulfillment === 'Pickup') return false;
    if (f.shipping === 'both' && s.fulfillment !== 'Delivery and pickup') return false;
    if (f.deliversOnly && s.coverage !== 'delivers') return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (f.cities.length && !f.cities.includes(s.city)) return false;
    return true;
  });
  const sorted = [...filtered];
  if (sort === 'latest') sorted.sort((a, b) => b.addedOrder - a.addedOrder);
  if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price);
  if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price);
  return sorted;
}
