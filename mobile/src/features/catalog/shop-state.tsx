import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

export { storeHours } from './shop-data';
export function ShopBottomNav() {
  const insets = useSafeAreaInsets();
  return <View style={[styles.nav, {paddingBottom: insets.bottom}]}>
    {([{label: 'Shop', path: '/home', source: require('../../../assets/images/shop/home.svg')}, {label: 'Carts', path: '/carts'}, {label: 'Orders', path: '/orders', source: require('../../../assets/images/shop/orders.svg')}, {label: 'Account', path: '/account', source: require('../../../assets/images/shop/account.svg')}] as const).map(item => <Pressable key={item.path} accessibilityRole="tab" accessibilityState={{selected: item.label === 'Shop'}} onPress={() => router.navigate(item.path)} style={styles.item}>
      {'source' in item ? <Image source={item.source} style={{width: 24, height: 24}} tintColor={item.label === 'Shop' ? CanvasColors.textPrimary : CanvasColors.textSecondary} /> : <Icon name="shopping_cart" color={CanvasColors.textSecondary} />}
      <Text style={[styles.label, item.label === 'Shop' && {color: CanvasColors.textPrimary, fontWeight: '500'}]}>{item.label}</Text><View style={[styles.indicator, item.label === 'Shop' && {backgroundColor: CanvasColors.brandOrange}]} />
    </Pressable>)}
  </View>;
}
const styles = StyleSheet.create({nav: {flexDirection: 'row', backgroundColor: CanvasColors.surfaceDefault, borderTopWidth: 1, borderTopColor: CanvasColors.borderSubtle}, item: {flex: 1, height: 64, paddingTop: 10, alignItems: 'center', gap: 2}, label: {...CanvasType.helper, fontSize: 12, lineHeight: 16, color: CanvasColors.textSecondary}, indicator: {width: 16, height: 3, borderRadius: 2}});
