import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export const SHOP_ICONS = {
  cement: require('../../../assets/images/shop/cement.svg'), steel: require('../../../assets/images/shop/steel.svg'),
  lumber: require('../../../assets/images/shop/lumber.svg'), roofing: require('../../../assets/images/shop/roofing.svg'),
  plumbing: require('../../../assets/images/shop/plumbing.svg'), electrical: require('../../../assets/images/shop/electrical.svg'),
  paints: require('../../../assets/images/shop/paints.svg'), tiles: require('../../../assets/images/shop/tiles.svg'),
  doors: require('../../../assets/images/shop/doors.svg'), tools: require('../../../assets/images/shop/tools.svg'),
  safety: require('../../../assets/images/shop/safety.svg'), other: require('../../../assets/images/shop/other.svg'),
  store: require('../../../assets/images/shop/store.svg'), search: require('../../../assets/images/shop/search.svg'),
  bell: require('../../../assets/images/shop/bell.svg'), filter: require('../../../assets/images/shop/filter.svg'),
  sort: require('../../../assets/images/shop/sort.svg'), pin: require('../../../assets/images/shop/pin.svg'),
  'hero-roofing': require('../../../assets/images/shop/hero-roofing.svg'),
  'empty-search': require('../../../assets/images/shop/empty-search.svg'),
};
export function ShopIcon({name, size}: {name: keyof typeof SHOP_ICONS; size?: number}) {
  const natural = name === 'filter' ? [24, 40] : name === 'sort' ? [17, 14] : name === 'pin' ? [14, 15.3999] : [24, 24];
  const width = size ?? natural[0];
  return <Image source={SHOP_ICONS[name]} contentFit="contain" style={[styles.icon, {width, height: width * natural[1] / natural[0]}]} accessibilityLabel="" />;
}
const styles = StyleSheet.create({icon: {flexShrink: 0}});
