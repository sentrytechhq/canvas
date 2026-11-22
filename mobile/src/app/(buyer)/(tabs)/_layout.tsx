import { Image } from 'expo-image';
import { Tabs } from 'expo-router/tabs';

import { canvasTab, canvasTabScreenOptions } from '@/components/canvas';

/** Buyer bottom bar: Shop, Cart, Orders, Account (navigation.md 1.4). */
export default function BuyerTabsLayout() {
  return (
    <Tabs screenOptions={canvasTabScreenOptions}>
      <Tabs.Screen name="home" options={{...canvasTab('Shop', 'home'), tabBarIcon: ({color}) => <Image source={require('../../../../assets/images/shop/home.svg')} style={{width: 24, height: 24}} tintColor={typeof color === 'string' ? color : undefined} />}} />
      <Tabs.Screen name="carts" options={canvasTab('Carts', 'shopping_cart')} />
      <Tabs.Screen name="orders" options={{...canvasTab('Orders', 'receipt_long'), tabBarIcon: ({color}) => <Image source={require('../../../../assets/images/shop/orders.svg')} style={{width: 24, height: 24}} tintColor={typeof color === 'string' ? color : undefined} />}} />
      <Tabs.Screen name="account" options={{...canvasTab('Account', 'person'), tabBarIcon: ({color}) => <Image source={require('../../../../assets/images/shop/account.svg')} style={{width: 24, height: 24}} tintColor={typeof color === 'string' ? color : undefined} />}} />
    </Tabs>
  );
}
