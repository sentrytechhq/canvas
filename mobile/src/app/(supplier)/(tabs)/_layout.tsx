import { Tabs } from 'expo-router/tabs';

import { canvasTab, canvasTabScreenOptions } from '@/components/canvas';

/** Supplier bottom bar: Orders, Products, Store, Account (navigation.md 1.4). Badge count is a sample value. */
export default function SupplierTabsLayout() {
  return (
    <Tabs screenOptions={canvasTabScreenOptions}>
      <Tabs.Screen name="dashboard" options={canvasTab('Orders', 'receipt_long', 2)} />
      <Tabs.Screen name="seller-products" options={canvasTab('Products', 'inventory_2')} />
      <Tabs.Screen name="seller-store" options={canvasTab('Store', 'storefront')} />
      <Tabs.Screen name="seller-account" options={canvasTab('Account', 'person')} />
    </Tabs>
  );
}
