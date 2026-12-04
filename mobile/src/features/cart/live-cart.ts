export type CartItem = {
  cart_item_id: string;
  product_id: string;
  name: string;
  quantity: number;
  price_per_pack: string;
  stock: number;
  status: string;
  is_published: boolean;
  price_changed: boolean;
  price_when_added?: string;
  sale_unit?: string;
  item_type?: string;
  specifications?: Record<string, unknown>;
  image_urls?: string[];
  max_deliverable_qty?: number;
};

export type CartResponse = {
  groups: { storeId: string; storeName: string; leadTimeDays?: number; offersDelivery?: boolean; offersPickup?: boolean; items: CartItem[]; fulfillment?: {method: 'pickup' | 'delivery'; address_id: string | null} | null }[];
};

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + Math.round(Number(item.price_per_pack) * 100) * item.quantity, 0) / 100;
}

export function availableCartItem(item: CartItem) { return item.is_published && item.status === 'active' && item.stock > 0; }
