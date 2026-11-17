import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { Icon } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';

import { CATEGORY_CHIPS, CATEGORY_TILES, SHOP_PICTURE_ORDER, TOP_BRANDS, searchProducts, type CatalogProduct } from './catalog-data';
import { CatalogHeader } from './catalog-header';
import { FilterSheet } from './filter-sheet';
import { NO_FILTERS, activeFilterCount, applyFilters, type Filters } from './filters';
import { ProductCard } from './product-card';

/**
 * SCR-B-02 Shop tab, buyer home (B2.1, B2.2). Follows the two Shop pictures of 16.11.2026:
 * - Default: orange header (search, bell, category chips, filter button), sample ad on orange,
 *   white sheet with "Shop by category" (two scrolling rows) and a "Top brands" card, then
 *   "Browse products" in a staggered two-column grid.
 * - Search results: same header with the typed words and the same grid, nothing else.
 * Only the main design is shown: no sample-state picker, loading or no-connection variants.
 * The ad leaves out "Try Project Costing" (Project Costing removed 07.11.2026); its button
 * scrolls to Browse products instead.
 */
export function CatalogScreen() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const browseY = useRef(0);
  const sheetY = useRef(0);

  function changeQuery(text: string) {
    setQuery(text);
    if (!text) setSubmitted('');
  }

  function chooseCategory(name: string) {
    setCategory(name);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }

  const filterCount = activeFilterCount(filters);
  const browsing = !submitted && category === 'All' && filterCount === 0;
  const found = searchProducts(submitted, category);
  const results = applyFilters(found.results, filters, 'relevance');
  const shown = browsing ? pictureOrder(results) : results;
  const left = shown.filter((_, i) => i % 2 === 0);
  const right = shown.filter((_, i) => i % 2 === 1);

  const openProduct = (id: string) => router.push({ pathname: '/product/[productId]', params: { productId: id } });
  const openStore = (id: string) => router.push({ pathname: '/store/[storeId]', params: { storeId: id } });

  function card(p: CatalogProduct, index: number) {
    return (
      <ProductCard
        key={p.id}
        product={p}
        showCoverage={false}
        showInStock
        specMatch={found.specMatch}
        photoHeight={PHOTO_HEIGHTS[index % PHOTO_HEIGHTS.length]}
        onPress={() => openProduct(p.id)}
        onSupplierPress={() => openStore(p.supplierId)}
      />
    );
  }

  const grid = (
    <View style={styles.masonry}>
      <View style={styles.column}>{left.map((p, i) => card(p, i * 2))}</View>
      <View style={styles.column}>{right.map((p, i) => card(p, i * 2 + 1))}</View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <CatalogHeader
        query={query}
        onChangeQuery={changeQuery}
        onSubmit={() => setSubmitted(query.trim())}
        unread={3}
        chips={CATEGORY_CHIPS}
        chip={category}
        onChip={chooseCategory}
        filterCount={filterCount}
        onFilter={() => setFilterOpen(true)}
      />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {browsing ? (
          <>
            <View style={styles.orange}>
              <View style={styles.ad} accessibilityLabel="Sample ad">
                <View style={styles.adBody}>
                  <View style={styles.adTag}>
                    <Text style={styles.adTagText}>SAMPLE AD</Text>
                  </View>
                  <Text style={[CanvasType.sectionTitle, styles.strong]}>Start your project with Canvas</Text>
                  <Text style={[CanvasType.helper, styles.muted]}>Find building materials from suppliers near you.</Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => scrollRef.current?.scrollTo({ y: browseY.current, animated: true })}
                    style={styles.adButton}>
                    <Text style={[CanvasType.button, styles.adButtonText]}>Browse products</Text>
                  </Pressable>
                </View>
                <View style={styles.adArt} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <Icon name="home" size={36} color={CanvasColors.actionPrimary} />
                </View>
              </View>
            </View>

            <View style={styles.sheet} onLayout={(e) => (sheetY.current = e.nativeEvent.layout.y)}>
              <View style={styles.section}>
                <View style={styles.headRow}>
                  <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                    Shop by category
                  </Text>
                  <Text style={[CanvasType.helper, styles.muted]}>Sample tiles</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.tileRows}>
                    {[CATEGORY_TILES.slice(0, 6), CATEGORY_TILES.slice(6)].map((row, r) => (
                      <View key={r} style={styles.tileRow}>
                        {row.map((tile) => (
                          <Pressable
                            key={tile.name}
                            accessibilityRole="button"
                            onPress={() => chooseCategory(tile.name)}
                            style={styles.tile}>
                            <View style={styles.tileIcon}>
                              <Icon name={tile.icon} size={24} color={CanvasColors.actionPrimary} />
                            </View>
                            <Text style={styles.tileText} numberOfLines={2}>
                              {tile.name}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                    ))}
                  </View>
                </ScrollView>

                <View style={styles.brandCard}>
                  <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                    Top brands
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandRow}>
                    {TOP_BRANDS.map((brand) => (
                      <View key={brand.name} style={styles.brand}>
                        <View style={styles.brandLogo} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                          <Icon name="storefront" size={28} color={CanvasColors.actionPrimary} />
                        </View>
                        <Text style={[CanvasType.label, styles.strong]} numberOfLines={1}>
                          {brand.name}
                        </Text>
                        <Text style={[CanvasType.helper, styles.muted]}>{brand.lead}</Text>
                      </View>
                    ))}
                  </ScrollView>
                </View>
              </View>

              <View style={styles.products} onLayout={(e) => (browseY.current = sheetY.current + e.nativeEvent.layout.y)}>
                <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                  Browse products
                </Text>
                {grid}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.products}>{grid}</View>
        )}
      </ScrollView>
      {filterOpen ? (
        <FilterSheet
          visible
          value={filters}
          onClose={() => setFilterOpen(false)}
          onApply={(next) => {
            setFilterOpen(false);
            setFilters(next);
          }}
        />
      ) : null}
    </View>
  );
}

/** Photo heights that make the two columns stagger like the picture (cement short, roofing tall). */
const PHOTO_HEIGHTS = [110, 150, 150, 170, 130, 120];

function pictureOrder(list: CatalogProduct[]) {
  const rank = (id: string) => {
    const i = SHOP_PICTURE_ORDER.indexOf(id);
    return i === -1 ? SHOP_PICTURE_ORDER.length : i;
  };
  return [...list].sort((a, b) => rank(a.id) - rank(b.id));
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.bgPrimary,
  },
  scroll: {
    paddingBottom: 32,
  },
  orange: {
    backgroundColor: CanvasColors.logoOrange,
    paddingHorizontal: CanvasSize.screenGutter,
    paddingBottom: 36,
  },
  ad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: CanvasRadius.card,
    backgroundColor: '#FFF3EA',
  },
  adBody: {
    flex: 1,
    gap: 4,
    alignItems: 'flex-start',
  },
  adTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: CanvasColors.buttonPrimary,
  },
  adTagText: {
    color: CanvasColors.actionOnPrimary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  adButton: {
    marginTop: 6,
    paddingHorizontal: 14,
    height: CanvasSize.buttonCompact,
    justifyContent: 'center',
    borderRadius: CanvasRadius.button,
    backgroundColor: CanvasColors.buttonPrimary,
  },
  adButtonText: {
    color: CanvasColors.actionOnPrimary,
  },
  adArt: {
    width: 84,
    height: 84,
    borderRadius: CanvasRadius.card,
    backgroundColor: '#FFE0C9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    marginTop: -20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    backgroundColor: CanvasColors.bgPrimary,
  },
  section: {
    gap: 16,
    padding: CanvasSize.screenGutter,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  products: {
    gap: 12,
    padding: CanvasSize.screenGutter,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  tileRows: {
    gap: 12,
  },
  tileRow: {
    flexDirection: 'row',
    gap: 10,
  },
  tile: {
    width: 64,
    alignItems: 'center',
    gap: 6,
  },
  tileIcon: {
    width: 56,
    height: 56,
    borderRadius: CanvasRadius.card,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: {
    fontFamily: CanvasType.helper.fontFamily,
    fontSize: 11,
    lineHeight: 14,
    color: CanvasColors.textPrimary,
    textAlign: 'center',
  },
  brandCard: {
    gap: 12,
    padding: 16,
    borderRadius: CanvasRadius.card,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  brandRow: {
    gap: 12,
  },
  brand: {
    width: 92,
    gap: 2,
  },
  brandLogo: {
    height: 84,
    borderRadius: CanvasRadius.card,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  masonry: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  column: {
    flex: 1,
    gap: 12,
  },
});
