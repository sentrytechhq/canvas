import { Image } from 'expo-image';
import { StyleSheet, type StyleProp, type ImageStyle } from 'react-native';

/** Story illustrations exported whole from the Figma "Story Illustrations" set (3x PNG). */
const SOURCES = {
  'welcome-buyer': { source: require('@/assets/images/illustrations/welcome-buyer.png'), width: 176, height: 200 },
  'welcome-supplier': { source: require('@/assets/images/illustrations/welcome-supplier.png'), width: 207, height: 200 },
  'order-placed': { source: require('@/assets/images/illustrations/order-placed.png'), width: 198, height: 200 },
  'carts-empty': { source: require('@/assets/images/illustrations/carts-empty.png'), width: 200, height: 149 },
} as const;

export type IllustrationName = keyof typeof SOURCES;

type IllustrationProps = {
  name: IllustrationName;
  style?: StyleProp<ImageStyle>;
};

/** Decorative picture at the size drawn in Figma. */
export function Illustration({ name, style }: IllustrationProps) {
  const { source, width, height } = SOURCES[name];
  return (
    <Image
      source={source}
      contentFit="contain"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.image, { width, height }, style]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    alignSelf: 'center',
  },
});
