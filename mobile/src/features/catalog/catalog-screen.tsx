import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Banner,
  Button,
  DemoStatePicker,
  EmptyState,
  Icon,
  SkeletonCard,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasSize, CanvasType } from '@/constants/theme';
import { deliveryAddress } from '@/features/buyer-profile';

import { CATEGORY_CHIPS, CATEGORY_TILES, TOP_BRANDS, searchProducts } from './catalog-data';
import { CatalogHeader } from './catalog-header';
import { FilterSheet } from './filter-sheet';
import { NO_FILTERS, SORT_OPTIONS, activeFilterCount, applyFilters, type Filters, type SortKey } from './filters';
import { ProductCard } from './product-card';
import { ProductGrid } from './product-grid';
import { SortSheet } from './sort-sheet';

type StateKey = 'live' | 'loading' | 'offline' | 'no-address';

const STATES = [
  { key: 'live', label: 'Live demo' },
  { key: 'loading', label: 'Loading' },
  { key: 'offline', label: 'No connection' },
  { key: 'no-address', label: 'Address not set' },
] as const;

const SEARCH_DELAY_MS = 600;

/**
 * SCR-B-02 Catalog and search, buyer home (B2.1). Frames: Default 2513:13822, Search results
 * 2513:13968, Matched by spec value 2690:15577, Out of stock item 2513:14172, No results
 * 2513:14237, Skeleton loading 2513:14274, No connection 2513:14329, Coverage badges 2513:14349,
 * Address not set 2513:14488. One loading state is built (spec gap 4).
 * The sample ad leaves out "Try Project Costing" (removed 07.11.2026, spec gap 1).
 * B2.2 adds the Filter and Sort sheets; the Filter button shows how many filters are on (spec B2.2 gap 4).
 */
export function CatalogScreen() {
  const [demo, setDemo] = useState<StateKey>('live');
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [searching, setSearching] = useState(false);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [sheet, setSheet] = useState<'filter' | 'sort' | null>(null);
  const address = deliveryAddress.useValue();
  const toast = useToast();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function waitThen(next: () => void) {
    setSearching(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSearching(false);
      next();
    }, SEARCH_DELAY_MS);
  }

  function submit() {
    const q = query.trim();
    waitThen(() => setSubmitted(q));
  }

  function changeQuery(text: string) {
    setQuery(text);
    if (!text) setSubmitted('');
  }

  function chooseCategory(name: string) {
    setCategory(name);
  }

  function clearFilters() {
    setQuery('');
    setSubmitted('');
    setCategory('All');
    setFilters(NO_FILTERS);
  }

  function chooseDemo(key: StateKey) {
    setDemo(key);
    deliveryAddress.set(key === 'no-address' ? null : (deliveryAddress.get() ?? 'Blk 4 Lot 12, Sampaguita St., San Jose, Antipolo City'));
  }

  function tryAgain() {
    waitThen(() => setDemo('live'));
  }

  const filterCount = activeFilterCount(filters);
  const browsing = !submitted && category === 'All' && filterCount === 0;
  const found = searchProducts(submitted, category);
  const results = applyFilters(found.results, filters, sort);
  const specMatch = found.specMatch;
  const sortLabel = SORT_OPTIONS.find((o) => o.key === sort)?.label;
  const loading = demo === 'loading' || searching;
  const offline = demo === 'offline';
  const hasAddress = address !== null;

  const openProduct = (id: string) => router.push({ pathname: '/product/[productId]', params: { productId: id } });
  const openStore = (id: string) => router.push({ pathname: '/store/[storeId]', params: { storeId: id } });

  return (
    <View style={styles.screen}>
      <CatalogHeader query={query} onChangeQuery={changeQuery} onSubmit={submit} unread={3} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipBar}
        contentContainerStyle={styles.chipRow}>
        {CATEGORY_CHIPS.map((name) => {
          const selected = name === category;
          return (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => chooseCategory(name)}
              style={[styles.chip, selected && styles.chipSelected]}>
              <Text style={[CanvasType.label, selected ? styles.chipTextSelected : styles.chipText]}>{name}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />

        {offline ? (
          <>
            <Banner tone="error" title="No internet connection." />
            <EmptyState
              icon="refresh"
              title="No connection"
              message="Check your connection and try again."
              actionLabel="Try again"
              onAction={tryAgain}
            />
          </>
        ) : (
          <>
            {hasAddress ? (
              <View style={styles.deliverRow}>
                <Icon name="location_on" size={18} color={CanvasColors.brandOrange} />
                <Text style={[CanvasType.bodySmall, styles.deliverText]} numberOfLines={1}>
                  <Text style={styles.strong}>Deliver to </Text>
                  {address}
                </Text>
                <Text accessibilityRole="link" onPress={() => router.push('/address')} style={[CanvasType.label, styles.link]}>
                  Change
                </Text>
              </View>
            ) : (
              <View style={styles.addressPrompt}>
                <Icon name="location_on" size={24} color={CanvasColors.brandOrange} />
                <View style={styles.flex}>
                  <Text style={[CanvasType.sectionTitle, styles.strong]}>Set your delivery address</Text>
                  <Text style={[CanvasType.helper, styles.muted]}>We show which stores deliver to you once it is set.</Text>
                </View>
                <Button
                  label="Set address"
                  compact
                  onPress={() => router.push({ pathname: '/address/find', params: { returnTo: '/home' } })}
                />
              </View>
            )}

            {browsing && !loading ? (
              <>
                <View style={styles.ad} accessibilityLabel="Sample ad">
                  <Text style={[CanvasType.helper, styles.adTag]}>Sample ad</Text>
                  <Text style={[CanvasType.title, styles.adTitle]}>Start your project with Canvas</Text>
                  <Text style={[CanvasType.bodySmall, styles.adText]}>
                    Find building materials from suppliers near you.
                  </Text>
                </View>

                <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                  Shop by category
                </Text>
                <View style={styles.tiles}>
                  {CATEGORY_TILES.map((name) => (
                    <Pressable
                      key={name}
                      accessibilityRole="button"
                      onPress={() =>
                        (CATEGORY_CHIPS as readonly string[]).includes(name)
                          ? chooseCategory(name)
                          : toast.show(`${name}: sample tile, no products in the demo.`)
                      }
                      style={styles.tile}>
                      <View style={styles.tileIcon}>
                        <Icon name="inventory_2" size={22} color={CanvasColors.actionPrimary} />
                      </View>
                      <Text style={[CanvasType.helper, styles.tileText]} numberOfLines={2}>
                        {name}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                  Top brands
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandRow}>
                  {TOP_BRANDS.map((brand) => (
                    <View key={brand.name} style={styles.brand}>
                      <Text style={[CanvasType.label, styles.strong]}>{brand.name}</Text>
                      <Text style={[CanvasType.helper, styles.muted]}>{brand.lead}</Text>
                    </View>
                  ))}
                </ScrollView>

                <Text style={[CanvasType.sectionTitle, styles.strong]} accessibilityRole="header">
                  Browse products
                </Text>
              </>
            ) : null}

            <View style={styles.toolbar}>
              <Pressable accessibilityRole="button" onPress={() => setSheet('filter')} style={styles.toolButton}>
                <Icon name="tune" size={18} color={CanvasColors.textPrimary} />
                <Text style={[CanvasType.label, styles.strong]}>{filterCount ? `Filters · ${filterCount}` : 'Filters'}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => setSheet('sort')} style={styles.toolButton}>
                <Icon name="swap_vert" size={18} color={CanvasColors.textPrimary} />
                <Text style={[CanvasType.label, styles.strong]}>Sort: {sortLabel}</Text>
              </Pressable>
            </View>

            {loading ? (
              <View style={styles.skeletons} accessibilityLabel="Loading products">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </View>
            ) : results.length === 0 ? (
              <EmptyState
                icon="search"
                title={submitted ? `No results for “${submitted}”` : 'No matching products'}
                message="Check the spelling or clear your filters."
                actionLabel="Clear filters"
                onAction={clearFilters}
              />
            ) : (
              <>
                {submitted ? (
                  <Text style={[CanvasType.bodySmall, styles.muted]}>
                    {specMatch
                      ? `${results.length} ${results.length === 1 ? 'product has' : 'products have'} “${specMatch}” in its specifications`
                      : `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${submitted}” from all suppliers`}
                  </Text>
                ) : null}
                <ProductGrid>
                  {results.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      showCoverage={hasAddress}
                      specMatch={specMatch}
                      onPress={() => openProduct(p.id)}
                      onSupplierPress={() => openStore(p.supplierId)}
                    />
                  ))}
                </ProductGrid>
              </>
            )}
          </>
        )}
      </ScrollView>
      <Toast message={toast.message} tone="info" />
      {sheet === 'filter' ? (
      <FilterSheet
        visible
        value={filters}
        onClose={() => setSheet(null)}
        onApply={(next) => {
          setSheet(null);
          waitThen(() => setFilters(next));
        }}
      />
      ) : null}
      <SortSheet
        visible={sheet === 'sort'}
        value={sort}
        onClose={() => setSheet(null)}
        onPick={(key) => {
          setSheet(null);
          setSort(key);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CanvasColors.bgPrimary,
  },
  chipBar: {
    flexGrow: 0,
    flexShrink: 0,
    minHeight: 52,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  chipRow: {
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  chipSelected: {
    backgroundColor: CanvasColors.actionPrimary,
    borderColor: CanvasColors.actionPrimary,
  },
  chipText: {
    color: CanvasColors.textPrimary,
  },
  chipTextSelected: {
    color: CanvasColors.actionOnPrimary,
  },
  content: {
    padding: CanvasSize.screenGutter,
    gap: 16,
    paddingBottom: 32,
  },
  deliverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliverText: {
    flex: 1,
    color: CanvasColors.textPrimary,
  },
  addressPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.surfaceDefault,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
  },
  flex: {
    flex: 1,
  },
  strong: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
  },
  ad: {
    padding: 20,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.buttonPrimary,
    gap: 4,
  },
  adTag: {
    color: CanvasColors.handle,
  },
  adTitle: {
    color: CanvasColors.actionOnPrimary,
  },
  adText: {
    color: CanvasColors.actionOnPrimary,
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
  },
  tile: {
    width: '25%',
    alignItems: 'center',
    gap: 6,
  },
  tileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: CanvasColors.surfaceDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: {
    color: CanvasColors.textPrimary,
    textAlign: 'center',
  },
  brandRow: {
    gap: 8,
  },
  brand: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: CanvasRadius.card,
    backgroundColor: CanvasColors.surfaceDefault,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    alignItems: 'center',
  },
  toolbar: {
    flexDirection: 'row',
    gap: 8,
  },
  toolButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: CanvasRadius.button,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  skeletons: {
    gap: 12,
  },
});
