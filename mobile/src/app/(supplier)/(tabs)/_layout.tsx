import { Tabs } from 'expo-router/tabs';

import { canvasTab, canvasTabScreenOptions } from '@/components/canvas';
import { SupplierNavigationIcon } from '@/features/supplier-orders/navigation-icon';

/** Supplier bottom bar: Orders, Products, Store, Account (navigation.md 1.4). */
export default function SupplierTabsLayout() {
  return (
    <Tabs screenOptions={canvasTabScreenOptions}>
      <Tabs.Screen name="dashboard" options={{ ...canvasTab('Orders', 'receipt_long'), tabBarIcon: ({ color }) => <SupplierNavigationIcon name="orders" color={color} /> }} />
      <Tabs.Screen name="seller-products" options={{ ...canvasTab('Products', 'inventory_2'), tabBarIcon: ({ color }) => <SupplierNavigationIcon name="products" color={color} /> }} />
      <Tabs.Screen name="seller-store" options={{ ...canvasTab('Store', 'storefront'), tabBarIcon: ({ color }) => <SupplierNavigationIcon name="store" color={color} /> }} />
      <Tabs.Screen name="seller-account" options={{ ...canvasTab('Account', 'person'), tabBarIcon: ({ color }) => <SupplierNavigationIcon name="account" color={color} /> }} />
    </Tabs>
  );
}
