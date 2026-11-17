import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

type BrandMarkProps = {
  /** Display width; height follows the mark's 250 x 93 proportions. Figma lockup on Sign in is 119 wide. */
  width?: number;
};

/**
 * Canvas combination mark (basket symbol + "Canvas" wordmark in Fugaz One), orange for white
 * backgrounds. Exported whole from the Figma launch screen (2513:25817) as one SVG.
 */
export function BrandMark({ width = 119 }: BrandMarkProps) {
  return (
    <Image
      source={require('@/assets/images/brand/canvas-mark-on-white.svg')}
      contentFit="contain"
      accessibilityLabel="Canvas"
      style={[styles.mark, { width, height: Math.round((width * 93) / 250) + 2 }]}
    />
  );
}

const styles = StyleSheet.create({
  mark: {
    alignSelf: 'center',
  },
});
