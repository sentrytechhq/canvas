// Explicit route groups ensure an order action returns to the correct tab stack,
// including when the detail was opened from Notifications rather than Orders.
const supplierStatuses = new Set(['awaiting_acceptance','accepted','ready_for_pickup','ready_for_delivery','out_for_delivery','awaiting_buyer_confirmation','completed','cancelled','declined']);
export function orderProcessDestination(role: 'buyer' | 'supplier', result: {actionApplied?: boolean;cashAccepted?: boolean;code?: string;order_status?: string}, refresh: string) {
  if (result.actionApplied === false || result.cashAccepted === false || result.code === 'DEADLINE_EXPIRED') return null;
  const status = result.order_status && supplierStatuses.has(result.order_status) ? result.order_status : 'all';
  const notice = result.order_status ? 'Order updated: ' + result.order_status.replaceAll('_',' ') + '.' : 'Your order action was saved.';
  return role === 'buyer'
    ? {pathname: '/(buyer)/(tabs)/orders' as const, params: {refresh,notice}}
    : {pathname: '/(supplier)/(tabs)/dashboard' as const, params: {status,refresh,notice}};
}
