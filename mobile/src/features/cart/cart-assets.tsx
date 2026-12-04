import { Image } from 'expo-image';
const ICONS = {store: require('../../../assets/images/cart-checkout/store.svg'), more: require('../../../assets/images/cart-checkout/more.svg'), plus: require('../../../assets/images/cart-checkout/plus.svg'), pin: require('../../../assets/images/cart-checkout/pin.svg'), truck: require('../../../assets/images/cart-checkout/truck.svg'), pickup: require('../../../assets/images/cart-checkout/pickup.svg'), cash: require('../../../assets/images/cart-checkout/cash.svg'), check: require('../../../assets/images/cart-checkout/check.svg')};
export function CartIcon({name, size = 24}: {name: keyof typeof ICONS; size?: number}) {
  return <Image source={ICONS[name]} contentFit="contain" style={{width: size, height: size, flexShrink: 0}} accessibilityLabel="" />;
}
