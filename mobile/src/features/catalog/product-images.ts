
/** Product photos exported from the Figma design system (Release 1 sample products). */
const IMAGES: Record<string, number> = {
  cement: require('@/assets/images/products/cement.jpg'),
  plywood: require('@/assets/images/products/plywood.jpg'),
  'steel-bar-g40': require('@/assets/images/products/steel-bar.jpg'),
  'rebar-g40': require('@/assets/images/products/steel-bar.jpg'),
  'rebar-g60': require('@/assets/images/products/steel-bar.jpg'),
  'roofing-galv': require('@/assets/images/products/roofing.jpg'),
  p1: require('@/assets/images/products/cement.jpg'),
  p2: require('@/assets/images/products/steel-bar.jpg'),
  'hollow-blocks': require('@/assets/images/products/hollow-blocks.jpg'),
};

/** Photo for a product id, or undefined where Figma shows no picture (grey placeholder stays). */
export function productImage(id: string): number | undefined {
  return IMAGES[id];
}
