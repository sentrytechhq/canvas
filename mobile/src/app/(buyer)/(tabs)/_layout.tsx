import { Tabs } from 'expo-router/tabs';

import { canvasTab, canvasTabScreenOptions } from '@/components/canvas';

/** Buyer bottom bar: Shop, Cart, Orders, Account (navigation.md 1.4). Badge counts are sample values. */
export default function BuyerTabsLayout() {
  return (
    <Tabs screenOptions={canvasTabScreenOptions}>
      <Tabs.Screen name="home" options={canvasTab('Shop', 'home')} />
      <Tabs.Screen name="carts" options={canvasTab('Carts', 'shopping_cart', 3)} />
      <Tabs.Screen name="orders" options={canvasTab('Orders', 'receipt_long')} />
      <Tabs.Screen name="account" options={canvasTab('Account', 'person')} />
    </Tabs>
  );
}
