import { createLocalStore } from '@/utils/local-store';

import { PRODUCTS, SUPPLIERS, productById } from '@/features/catalog/catalog-data';

/** One cart line. Frontend only: kept in memory while the app runs. */
export type CartLine = { productId: string; qty: number };

/**
 * Starts with the Figma cart samples: ABC Hardware Store (Cement × 20, Steel bar × 10 = ₱8,800.00)
 * and BuildMart Supply. One supplier cart becomes one order at checkout.
 */
export const cartLines = createLocalStore<CartLine[]>([
  { productId: 'cement', qty: 20 },
  { productId: 'rebar-g40', qty: 10 },
  { productId: 'plywood', qty: 5 },
  { productId: 'paint-white', qty: 2 },
]);

export function addToCart(productId: string, qty: number) {
  cartLines.set((prev) =>
    prev.some((l) => l.productId === productId)
      ? prev.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l))
      : [...prev, { productId, qty }],
  );
}

export function setLineQty(productId: string, qty: number) {
  cartLines.set((prev) => prev.map((l) => (l.productId === productId ? { ...l, qty } : l)));
}

export function removeLine(productId: string) {
  cartLines.set((prev) => prev.filter((l) => l.productId !== productId));
}

export function deleteSupplierCart(supplierId: string) {
  cartLines.set((prev) => prev.filter((l) => productById(l.productId)?.supplierId !== supplierId));
}

/** Supplier carts in catalog order, each with its lines and items subtotal. */
export function supplierCarts(lines: CartLine[]) {
  return SUPPLIERS.map((supplier) => {
    const items = lines
      .map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.productId)! }))
      .filter((l) => l.product && l.product.supplierId === supplier.id);
    const subtotal = items.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    return { supplier, items, subtotal };
  }).filter((c) => c.items.length > 0);
}
