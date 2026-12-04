import { KeyboardFrame, KeyboardScrollView } from '@/components/canvas/keyboard-layout';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Keyboard, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { Banner, Button, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { CatalogHeader } from './catalog-header';
import { catalogProduct, type CatalogPage } from './live-catalog';
import { ProductCard } from './product-card';
import { FilterSheet } from './filter-sheet';
import { SortSheet } from './sort-sheet';
import { activeFilterCount, NO_FILTERS, type Filters, type SortKey } from './filters';
import { ShopHero, ShopHomeSections, type ShopOptions } from './shop-home';
import { ShopIcon } from './shop-assets';
import { useUnreadNotifications } from '@/features/notifications/use-notifications';
import { useActiveTabReset } from '@/hooks/use-active-tab-reset';
import { availableCategoryGroups } from './shop-data';

/** Connected SCR-B-02; US-B-006 / US-B-007, high fidelity v5/v6. */
export function CatalogScreen() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [sort, setSort] = useState<SortKey>('relevance');
  const [pages, setPages] = useState<{query: string; cursors: string[]}>();
  const scroll = useRef<ScrollViewInstance>(null);
  const browseY = useRef(0);
  const options = useCanvasData<ShopOptions>('/buyer/shop-options');
  const unreadNotifications = useUnreadNotifications('buyer');
  const addresses = useCanvasData<{items: {address_id: string; city_municipality: string}[]}>('/buyer/addresses');
  const [chosenAddress, setChosenAddress] = useState<string>();
  useActiveTabReset(useCallback(() => {
    Keyboard.dismiss();
    setQuery('');
    setSubmitted('');
    setFilters(NO_FILTERS);
    setSort('relevance');
    setPages(undefined);
    setFilterOpen(false);
    setSortOpen(false);
    scroll.current?.scrollTo({y: 0, animated: false});
  }, []));
  const address = addresses.data?.items.find(item => item.address_id === chosenAddress) ?? addresses.data?.items[0];
  const count = activeFilterCount(filters);
  const isHome = !submitted && !count && sort === 'relevance';
  const search = new URLSearchParams({limit: '100', q: submitted, sort: {'relevance': 'relevance', latest: 'latest', 'price-low': 'price_asc', 'price-high': 'price_desc'}[sort]});
  if (filters.categories.length) search.set('categories', JSON.stringify(filters.categories));
  if (filters.brands.length) search.set('brands', JSON.stringify(filters.brands));
  if (filters.cities.length) search.set('cities', JSON.stringify(filters.cities));
  if (filters.minPrice) search.set('minPrice', filters.minPrice);
  if (filters.maxPrice) search.set('maxPrice', filters.maxPrice);
  search.set('shipping', filters.shipping);
  search.set('coverageOnly', String(filters.deliversOnly));
  if (address) search.set('addressId', address.address_id);
  const path = '/catalog/products?' + search;
  const cursors = pages?.query === path ? pages.cursors : [];
  const cursor = cursors.at(-1);
  const result = useCanvasData<CatalogPage>(cursor ? path + '&cursor=' + encodeURIComponent(cursor) : path);
  const shown = (result.data?.items ?? []).map(catalogProduct);
  const explanation = !result.loading && !result.error && result.data?.search?.query === submitted
    ? result.data.search : undefined;
  const selectedGroup = filters.categories.length > 1 ? availableCategoryGroups(options.data?.categories ?? []).find(group =>
    group.categories.length === filters.categories.length && group.categories.every(category => filters.categories.includes(category))) : undefined;
  const chip = selectedGroup?.name ?? (filters.categories.length === 1 ? filters.categories[0] : filters.categories.length ? '' : 'All');
  const chooseCategory = (name: string) => {
    const group = availableCategoryGroups(options.data?.categories ?? []).find(group => group.name === name);
    setFilters(previous => ({...previous, categories: name === 'All' ? [] : group?.categories ?? [name]}));
    setPages(undefined);
  };
  function card(p: ReturnType<typeof catalogProduct>, index: number) {
    const match = submitted && p.specs.find(spec => spec.value.toLowerCase().includes(submitted.toLowerCase()));
    return <ProductCard key={p.id} product={p} showCoverage={Boolean(address)} showInStock specMatch={match ? match.value : undefined}
      photoHeight={[110, 150, 150, 170, 130, 120][index % 6]}
      onPress={() => router.push({pathname: '/product/[productId]', params: {productId: p.id, ...(address ? {addressId: address.address_id} : {})}})}
      onSupplierPress={() => router.push({pathname: '/store/[storeId]', params: {storeId: p.supplierId, ...(address ? {addressId: address.address_id} : {})}})} />;
  }
  function acceptSuggestion() {
    if (!explanation?.suggestion) return;
    setQuery(explanation.suggestion);
    setSubmitted(explanation.suggestion);
    setPages(undefined);
  }
  return <KeyboardFrame style={styles.screen}>
    <KeyboardScrollView ref={scroll} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <View style={[styles.header, isHome && styles.homeHeader]}>
        {isHome ? <Image source={require('../../../assets/images/shop/header-gradient.svg')} style={StyleSheet.absoluteFill} contentFit="fill" accessibilityLabel="" /> : null}
        <CatalogHeader query={query} onChangeQuery={text => {setQuery(text); if (!text) setSubmitted('');}} onSubmit={() => setSubmitted(query.trim())}
            unread={unreadNotifications} chips={['All', ...(selectedGroup ? [selectedGroup.name] : []), ...(options.data?.categories ?? [])]} chip={chip} onChip={chooseCategory}
          filterCount={count} onFilter={() => setFilterOpen(true)} onSort={!isHome ? () => setSortOpen(true) : undefined} transparent={isHome} />
        {isHome ? <ShopHero onBrowse={() => scroll.current?.scrollTo({y: browseY.current, animated: true})} /> : null}
      </View>
      <View style={isHome ? styles.homeBody : undefined}>
        {isHome ? <ShopHomeSections options={options.data} onCategory={categories => {setFilters(previous => ({...previous, categories})); setPages(undefined);}} onBrand={brand => setFilters(previous => ({...previous, brands: [brand]}))} /> : null}
        <View style={styles.products} onLayout={event => {browseY.current = event.nativeEvent.layout.y + (isHome ? 330 : 0);}}>
          {isHome ? <Text style={styles.sectionTitle}>Browse products</Text> : null}
          {explanation?.suggestion ? <Button
            type="secondary"
            label={`Did you mean “${explanation.suggestion}”?`}
            onPress={acceptSuggestion}
          /> : null}
          {explanation?.synonyms.length ? <Text style={styles.searchExplanation} accessibilityLiveRegion="polite">
            Also searching for {explanation.synonyms.map(match => `${match.term} → ${match.alternatives.join(', ')}`).join(' · ')}
          </Text> : null}
          {result.loading ? <View style={styles.masonry}><View style={styles.column}><SkeletonCard /><SkeletonCard /></View><View style={styles.column}><SkeletonCard /><SkeletonCard /></View></View>
            : result.error ? <Banner tone="error" title="Could not load products" message={result.error}><Button label="Try again" type="secondary" onPress={result.reload} /></Banner>
            : shown.length ? <View style={styles.masonry}><View style={styles.column}>{shown.filter((_, i) => i % 2 === 0).map((p, i) => card(p, i * 2))}</View><View style={styles.column}>{shown.filter((_, i) => i % 2 === 1).map((p, i) => card(p, i * 2 + 1))}</View></View>
            : <View style={styles.empty}><View style={styles.emptyIcon}><ShopIcon name="empty-search" size={32} /></View><Text style={styles.emptyTitle}>{submitted ? 'No results for “' + submitted + '”' : 'No products found'}</Text><Text style={styles.message}>Check the spelling or clear your filters.</Text><Button label="Clear filters" type="secondary" onPress={() => {setQuery(''); setSubmitted(''); setFilters(NO_FILTERS); setSort('relevance');}} /></View>}
          {cursor ? <Button type="secondary" label="Previous page" onPress={() => setPages({query: path, cursors: cursors.slice(0, -1)})} /> : null}
          {result.data?.nextCursor ? <Button type="secondary" label="Next page" onPress={() => setPages({query: path, cursors: [...cursors, result.data!.nextCursor!]})} /> : null}
        </View>
      </View>
    </KeyboardScrollView>
    {filterOpen ? <FilterSheet visible value={filters} options={options.data} addresses={addresses.data?.items} addressId={address?.address_id} onAddress={setChosenAddress} onApply={value => {setFilters(value); setFilterOpen(false);}} onClose={() => setFilterOpen(false)} /> : null}
    <SortSheet visible={sortOpen} value={sort} onPick={value => {setSort(value); setSortOpen(false);}} onClose={() => setSortOpen(false)} />
  </KeyboardFrame>;
}
const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: CanvasColors.bgPrimary}, scroll: {paddingBottom: 32}, header: {backgroundColor: CanvasColors.logoOrange}, homeHeader: {paddingBottom: 40},
  homeBody: {marginTop: -24, borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: 'hidden'}, products: {gap: 12, padding: 16},
  sectionTitle: {...CanvasType.sectionTitle, lineHeight: 21}, masonry: {flexDirection: 'row', alignItems: 'flex-start', gap: 12}, column: {flex: 1, minWidth: 0, gap: 12},
  searchExplanation: {...CanvasType.bodySmall, color: CanvasColors.textSecondary},
  empty: {alignItems: 'center', paddingVertical: 72, gap: 16}, emptyIcon: {width: 72, height: 72, borderRadius: 36, backgroundColor: '#F0EEEB', alignItems: 'center', justifyContent: 'center'},
  emptyTitle: {...CanvasType.title, textAlign: 'center'}, message: {...CanvasType.bodySmall, textAlign: 'center', color: CanvasColors.textSecondary},
});
