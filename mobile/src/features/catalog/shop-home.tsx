import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { ShopIcon } from './shop-assets';
import { availableCategoryGroups } from './shop-data';

export type ShopOptions = {categories: string[]; brands: {name: string; leadDays: number | null}[]; cities: string[]};
const TILE_LABELS: Record<string, string> = {
  'Paints & wall preparation': 'Paints',
  'Boards & panels': 'Boards',
  'Tiles & flooring': 'Tiles',
  'Sealants & waterproofing': 'Waterproofing',
  'Cement & masonry': 'Cement',
  'Safety equipment': 'Safety',
  'Steel reinforcement': 'Steel',
  'Furnishings & hygiene': 'Furnishings',
};
export function ShopHero({onBrowse}: {onBrowse: () => void}) {
  return <View style={styles.hero}><View style={styles.heroBody}>
    <View style={styles.tag}><Text style={styles.tagText}>SAMPLE AD</Text></View>
    <Text style={styles.heroTitle}>Start your project with Canvas</Text>
    <Text style={styles.heroMessage}>Compare supplier prices for your project list.</Text>
    <Pressable accessibilityRole="button" onPress={onBrowse} style={styles.heroButton}><Text style={styles.heroButtonText}>Browse products</Text></Pressable>
  </View><View style={styles.heroArt}><ShopIcon name="hero-roofing" size={44} /></View></View>;
}
export function ShopHomeSections({options, onCategory, onBrand}: {options?: ShopOptions; onCategory: (categories: string[]) => void; onBrand: (name: string) => void}) {
  const tiles = availableCategoryGroups(options?.categories ?? []);
  return <View style={styles.sections}>
    {tiles.length ? <View style={styles.heading}><Text style={styles.title}>Shop by category</Text></View> : null}
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tiles}>
      {Array.from({length: Math.ceil(tiles.length / 2)}, (_, i) => <View key={i} style={styles.tileColumn}>{tiles.slice(i * 2, i * 2 + 2).map(tile => <Pressable key={tile.name} accessibilityRole="button" accessibilityLabel={`Shop ${tile.name}`} onPress={() => onCategory(tile.categories)} style={styles.tile}>
        <View style={styles.tileArt}><ShopIcon name={tile.icon} size={28} /></View><Text numberOfLines={tile.name === 'Sealants & waterproofing' ? 1 : 2} adjustsFontSizeToFit minimumFontScale={tile.name === 'Sealants & waterproofing' ? 0.7 : 0.85} style={styles.tileText}>{TILE_LABELS[tile.name] ?? tile.name}</Text>
      </Pressable>)}</View>)}
    </ScrollView>
    {options?.brands.length ? <View style={styles.brands}><Text style={styles.title}>Top brands</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandRow}>{options.brands.map(brand => <Pressable key={brand.name} accessibilityRole="button" accessibilityLabel={`Shop ${brand.name}`} onPress={() => onBrand(brand.name)} style={styles.brand}>
        <View style={styles.brandArt}><ShopIcon name="store" size={32} /></View><Text numberOfLines={2} style={styles.brandName}>{brand.name}</Text>{brand.leadDays != null ? <Text style={styles.sample}>{brand.leadDays} {brand.leadDays === 1 ? 'day' : 'days'}</Text> : null}
      </Pressable>)}</ScrollView>
    </View> : null}
  </View>;
}
const styles = StyleSheet.create({
  hero: {marginHorizontal: 16, padding: 16, backgroundColor: '#FFF4EB', borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 166},
  heroBody: {flex: 1, gap: 6, alignItems: 'flex-start'}, tag: {backgroundColor: CanvasColors.buttonPrimary, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2},
  tagText: {...CanvasType.helper, color: '#FFFFFF', fontSize: 10, lineHeight: 12}, heroTitle: {...CanvasType.sectionTitle, lineHeight: 21},
  heroMessage: {...CanvasType.helper, fontSize: 12, lineHeight: 14, color: CanvasColors.textSecondary}, heroButton: {backgroundColor: CanvasColors.buttonPrimary, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8},
  heroButtonText: {...CanvasType.button, fontSize: 11, lineHeight: 14, color: '#FFFFFF'}, heroArt: {width: 88, height: 88, borderRadius: 16, backgroundColor: '#FFE0C9', alignItems: 'center', justifyContent: 'center'},
  sections: {gap: 12, padding: 16, paddingTop: 24, backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20},
  heading: {flexDirection: 'row', alignItems: 'baseline', gap: 8}, title: {...CanvasType.sectionTitle, lineHeight: 21, color: CanvasColors.textPrimary}, sample: {...CanvasType.helper, fontSize: 10, lineHeight: 14, color: CanvasColors.textSecondary},
  tiles: {gap: 8}, tileColumn: {gap: 8}, tile: {width: 62, height: 94, gap: 4, alignItems: 'center'}, tileArt: {width: 62, height: 62, borderRadius: 14, backgroundColor: '#FFF0E5', alignItems: 'center', justifyContent: 'center'},
  tileText: {...CanvasType.helper, width: '100%', height: 28, fontSize: 10, lineHeight: 14, textAlign: 'center'}, brands: {gap: 12, padding: 16, borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 16, marginTop: 8},
  brandRow: {gap: 12}, brand: {width: 88, gap: 6}, brandArt: {width: 88, height: 88, backgroundColor: '#FFF0E5', borderRadius: 12, alignItems: 'center', justifyContent: 'center'}, brandName: {...CanvasType.label, fontSize: 12, lineHeight: 16},
});
