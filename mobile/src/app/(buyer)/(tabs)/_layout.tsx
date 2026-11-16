import { Tabs } from 'expo-router/tabs';

import { canvasTab, canvasTabScreenOptions } from '@/components/canvas';
import { cartLines, supplierCarts } from '@/features/cart';

/** Buyer bottom bar: Shop, Cart, Orders, Account (navigation.md 1.4). The Carts badge counts supplier carts. */
export default function BuyerTabsLayout() {
  const carts = supplierCarts(cartLines.useValue()).length;
  return (
    <Tabs screenOptions={canvasTabScreenOptions}>
      <Tabs.Screen name="home" options={canvasTab('Shop', 'home')} />
      <Tabs.Screen name="carts" options={canvasTab('Carts', 'shopping_cart', carts || undefined)} />
      <Tabs.Screen name="orders" options={canvasTab('Orders', 'receipt_long')} />
      <Tabs.Screen name="account" options={canvasTab('Account', 'person')} />
    </Tabs>
  );
}
