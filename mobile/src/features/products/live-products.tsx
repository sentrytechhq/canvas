import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { Banner, BottomSheet, Button, Icon, Screen, SkeletonCard, StatusChip } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { useActiveTabReset } from '@/hooks/use-active-tab-reset';
import { formatPeso } from '@/utils/format';

import { ProductEditorScreen, type EditableProduct } from './product-editor';
import { ProductEmpty, ProductPhoto } from './product-presentation';

type Product = EditableProduct & {status: string};
const path = '/supplier/products';
function statusOf(product: Product) { return product.status === 'inactive' ? 'Inactive' : product.stock === 0 || product.status === 'out_of_stock' ? 'Out of stock' : 'Active'; }

export function LiveProductsScreen() {
  const {notice} = useLocalSearchParams<{notice?:string}>();
  const result = useCanvasData<{items: Product[]}>(path);
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [filter, setFilter] = useState<'category' | 'status' | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  useActiveTabReset(useCallback(() => {
    setCategory('All');
    setStatus('All');
    setFilter(null);
    scroll.current?.scrollTo({y: 0, animated: false});
  }, []));
  const store = useCanvasData<{province?: string; city_municipality?: string; barangay?: string; street?: string; contact_number?: string} | null>('/supplier/store');
  const fulfillment = useCanvasData<Record<string, unknown> | null>('/supplier/store/fulfillment');
  const incomplete = store.data === null || fulfillment.data === null || Boolean(store.data && (!store.data.province || !store.data.city_municipality || !store.data.barangay || !store.data.street || !store.data.contact_number));
  const items = (result.data?.items ?? []).filter(product => product.status !== 'removed');
  const visible = items.filter(product => (category === 'All' || product.category === category) && (status === 'All' || statusOf(product) === status));
  const options = filter === 'category' ? ['All', ...new Set(items.map(product => product.category))] : ['All', 'Active', 'Inactive', 'Out of stock'];
  return <Screen title="Products" topAction={<Button label="Add product" compact disabled={incomplete || store.loading || fulfillment.loading || Boolean(store.error || fulfillment.error)} onPress={() => router.push('/seller-product/new')} />}
    scrollRef={scroll}
    header={items.length ? <View style={styles.filters}>{(['category', 'status'] as const).map(key => <Pressable key={key} accessibilityRole="button" accessibilityLabel={`Filter by ${key}`} onPress={() => setFilter(key)} style={styles.filter}>
      <Text style={styles.small}>{key === 'category' ? 'Category' : 'Status'}: {(key === 'category' ? category : status).replaceAll('_', ' ')}</Text><Icon name="expand_more" size={16} />
    </Pressable>)}</View> : undefined}
    overlay={<BottomSheet visible={filter !== null} title={filter === 'category' ? 'Category' : 'Status'} onClose={() => setFilter(null)}>
      {options.map(value => <Button key={value} type={(filter === 'category' ? category : status) === value ? 'primary' : 'secondary'} label={value.replaceAll('_', ' ')} onPress={() => { if (filter === 'category') setCategory(value); else setStatus(value); setFilter(null); }} />)}
    </BottomSheet>}>
    {notice ? <Banner tone="success" title={notice} /> : null}
    {result.loading ? <><SkeletonCard /><SkeletonCard /></> : result.error ? <><Text accessibilityRole="alert">{result.error}</Text><Button label="Retry" onPress={result.reload} /></> : null}
    {store.error || fulfillment.error ? <Banner tone="error" title={store.error ?? fulfillment.error!}><Button label="Try again" compact onPress={() => {store.reload(); fulfillment.reload();}} /></Banner> : null}
    {incomplete ? <Banner tone="warning" title="Finish your store setup first" message="You can add products after your store is set up."><Button label="Go to Store setup" type="secondary" onPress={() => router.navigate('/seller-store')} /></Banner> : null}
    {!incomplete && result.data && !visible.length ? <ProductEmpty filtered={items.length > 0} /> : null}
    {visible.length ? <View style={styles.list}>{visible.map((product, index) => <Pressable key={product.product_id} disabled={product.status === 'removed'} accessibilityRole="button" accessibilityLabel={`Manage ${product.name}`} accessibilityState={{disabled: product.status === 'removed'}}
      onPress={() => router.push({pathname: '/seller-product/[productId]', params: {productId: product.product_id}})} style={({pressed}) => [styles.product, index > 0 && styles.divider, pressed && styles.pressed]}>
      <ProductPhoto path={product.image_paths?.[0]} label={product.name} size={56} height={68} />
      <View style={styles.flex}><Text style={styles.name} numberOfLines={2}>{product.name}</Text><Text style={styles.muted} numberOfLines={1}>{product.category} · {product.item_type}</Text><Text style={styles.muted}>{formatPeso(Number(product.price_per_pack))} / {product.sale_unit} · {product.stock.toLocaleString()} in stock</Text></View>
      <StatusChip label={statusOf(product)} tone={statusOf(product) === 'Active' ? 'success' : statusOf(product) === 'Out of stock' ? 'error' : 'neutral'} />
    </Pressable>)}</View> : null}
  </Screen>;
}

export function LiveProductInventoryScreen() {
  const {productId} = useLocalSearchParams<{productId: string}>();
  const result = useCanvasData<{items: Product[]}>(path);
  const product = result.data?.items.find(item => item.product_id === productId && item.status !== 'removed');
  if (product) return <ProductEditorScreen key={product.product_id} product={product} />;
  return <Screen title="Edit product" onBack={() => router.back()}>
    {result.loading ? <SkeletonCard /> : result.error ? <><Banner tone="error" title={result.error} /><Button label="Try again" onPress={result.reload} /></> : <Text>Product unavailable.</Text>}
  </Screen>;
}

const styles = StyleSheet.create({
  flex: {flex: 1, minWidth: 0, gap: 4}, small: {...CanvasType.bodySmall, color: CanvasColors.textPrimary}, muted: {...CanvasType.helper, color: CanvasColors.textSecondary}, name: {...CanvasType.label, color: CanvasColors.textPrimary},
  filters: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: CanvasColors.surfaceDefault},
  filter: {flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 9, borderRadius: 8, borderWidth: 1, borderColor: CanvasColors.borderSubtle},
  list: {borderWidth: 1, borderColor: CanvasColors.borderSubtle, borderRadius: 8, overflow: 'hidden', backgroundColor: CanvasColors.surfaceDefault},
  product: {flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12}, divider: {borderTopWidth: 1, borderTopColor: CanvasColors.borderSubtle}, pressed: {backgroundColor: CanvasColors.bgPrimary},
  overview: {flexDirection: 'row', alignItems: 'center', gap: 12},
});
