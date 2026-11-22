import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CanvasColors, CanvasType } from '@/constants/theme';

// Original supplier navigation vectors exported from Figma 2743:17456.
const ICONS = {
  orders: require('../../../assets/images/supplier-orders/orders.svg'),
  products: require('../../../assets/images/supplier-orders/products.svg'),
  store: require('../../../assets/images/supplier-orders/store.svg'),
  account: require('../../../assets/images/supplier-orders/account.svg'),
};

export function SupplierNavigationIcon({ name, color }: { name: keyof typeof ICONS; color: ColorValue }) {
  return <Image source={ICONS[name]} tintColor={typeof color === 'string' ? color : CanvasColors.textSecondary} style={{ width: 24, height: 24 }} accessibilityLabel="" />;
}

/** Detail screens live above the tab navigator, so retain its supplier navigation here. */
export function SupplierOrderNavigation() {
  const insets = useSafeAreaInsets();
  return <View style={[styles.bar, { paddingBottom: insets.bottom }]}>
    {([
      { icon: 'orders', title: 'Orders', path: '/dashboard' },
      { icon: 'products', title: 'Products', path: '/seller-products' },
      { icon: 'store', title: 'Store', path: '/seller-store' },
      { icon: 'account', title: 'Account', path: '/seller-account' },
    ] as const).map(item => <Pressable key={item.icon} accessibilityRole="button" accessibilityLabel={item.title}
      accessibilityState={{ selected: item.icon === 'orders' }} onPress={() => router.navigate(item.path)} style={styles.item}>
      <SupplierNavigationIcon name={item.icon} color={item.icon === 'orders' ? CanvasColors.textPrimary : CanvasColors.textSecondary} />
      <Text style={[styles.label, item.icon === 'orders' && styles.active]}>{item.title}</Text>
      <View style={[styles.underline, item.icon === 'orders' && styles.activeUnderline]} />
    </Pressable>)}
  </View>;
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: CanvasColors.surfaceDefault, borderTopWidth: 1, borderTopColor: CanvasColors.borderSubtle },
  item: { flex: 1, minHeight: 64, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { ...CanvasType.helper, fontSize: 12, lineHeight: 16, color: CanvasColors.textSecondary },
  active: { color: CanvasColors.textPrimary, fontWeight: '500' },
  underline: { width: 16, height: 3, borderRadius: 2 },
  activeUnderline: { backgroundColor: CanvasColors.brandOrange },
});
