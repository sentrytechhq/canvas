import { createLocalStore } from '@/utils/local-store';
import type { CartResponse } from '@/features/cart/live-cart';
export type Address = {address_id: string; street: string; barangay: string; city_municipality: string; province: string};
export type Buyer = {buyer_id?: string; full_name: string; mobile_number: string; email: string};
export type Group = {storeId: string; fulfillment: 'pickup' | 'delivery'; addressId?: string; deliveryAddress?: {street: string; barangay: string; cityMunicipality: string; province: string}; items: {productId: string; quantity: number}[]; notes?: string; landmark?: string};
export type QuoteGroup = {storeId: string; storeName: string; total: string; subtotal: string; deliveryFee: string; paymentMethod: string; leadTimeDays: number; fulfillment: 'pickup' | 'delivery'; items: {productId: string; name: string; quantity: number; price: string; lineTotal: string}[]};
export type Quote = {groups: QuoteGroup[]; quotedAt: string};
export type Placement = {groups: (Group & {expectedTotal: string})[]; termsVersion: string; privacyVersion: string};
export type CheckoutDraft = {owner: string; buyer: Buyer; address?: Address; landmark?: string; cartGroups: CartResponse['groups']; request: Group[]; quote: Quote; previousQuote?: Quote; pending?: {key: string; body: Placement}; error?: string};
export const liveCheckoutDraft = createLocalStore<CheckoutDraft | undefined>(undefined);
export const buyerIdentity = (buyer: Buyer) => buyer.buyer_id ?? buyer.email;
export const addressText = (address?: Address) => address ? [address.street, address.barangay, address.city_municipality, address.province].filter(Boolean).join(', ') : '';
export function quoteRequest(groups: Group[]) { return groups.map(group => ({storeId: group.storeId, fulfillment: group.fulfillment, addressId: group.addressId, deliveryAddress: group.deliveryAddress, items: group.items})); }
export function totalQuote(quote: Quote, field: 'total' | 'subtotal' | 'deliveryFee') { return quote.groups.reduce((sum, group) => sum + Math.round(Number(group[field]) * 100), 0) / 100; }
export function placementBody(draft: CheckoutDraft, versions: {terms: string; privacy_notice: string}): Placement {
  return {groups: draft.request.map(group => {const quoted = draft.quote.groups.find(item => item.storeId === group.storeId); if (!quoted) throw new Error('Missing supplier quote.'); return {...group, expectedTotal: quoted.total};}), termsVersion: versions.terms, privacyVersion: versions.privacy_notice};
}
