import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Banner, BottomSheet, Button, Card, ConfirmDialog, EmptyState, Icon, Screen, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';
import { formatPeso } from '@/utils/format';
import { addressText, type Address } from '@/features/checkout/live-checkout-state';
import { availableCartItem, cartSubtotal, type CartResponse } from './live-cart';
import { CartIcon } from './cart-assets';
import { ProcessStatus } from '@/components/canvas/process-status';

export function AllCartsScreen() {
  const result = useCanvasData<CartResponse>('/buyer/cart', {retainOnRefresh: true});
  const [success, setSuccess] = useState(false);
  const addresses = useCanvasData<{items: Address[]}>('/buyer/addresses');
  const [menu, setMenu] = useState<string>(), [remove, setRemove] = useState<string>();
  const [failure, setFailure] = useState<string>(), [busy, setBusy] = useState(false);
  const running = useRef(false), carts = result.data?.groups ?? [];
  const openStore = (id: string) => router.push({pathname: '/store/[storeId]', params: {storeId: id}});
  async function deleteCart() {
    if (!remove || running.current) return;running.current = true;setBusy(true);setFailure(undefined);setSuccess(false);
    try {await authorized('/buyer/cart/stores/' + remove, 'DELETE');result.updateData(data => ({...data, groups: data.groups.filter(group => group.storeId !== remove)}));setSuccess(true);setRemove(undefined);result.reload();}
    catch (error) {setFailure(errorMessage(error));} finally {running.current = false;setBusy(false);}
  }
  return <Screen title="All carts" topAction={carts.length > 1 ? <Button compact label="Checkout all" onPress={() => router.push('/checkout/delivery')} /> : undefined}
    header={addresses.data?.items[0] ? <Text style={styles.address} numberOfLines={1}>Deliver to: <Text style={styles.strong}>{addressText(addresses.data.items[0])}</Text></Text> : undefined}
    overlay={<><BottomSheet visible={Boolean(menu)} title="Cart options" onClose={() => setMenu(undefined)}><Button type="tertiary" label="Add more items" onPress={() => {if (menu) openStore(menu);setMenu(undefined);}} /><Button type="tertiary" label="Delete cart" onPress={() => {setRemove(menu);setMenu(undefined);}} /></BottomSheet><ConfirmDialog visible={Boolean(remove)} title="Delete this cart?" message="This removes the items from this supplier’s cart." loading={busy} confirmLabel={busy ? 'Deleting…' : 'Delete cart'} cancelLabel="Keep cart" destructive onCancel={() => {if (!busy) setRemove(undefined);}} onConfirm={() => void deleteCart()} /></>}>
    {failure ? <Banner tone="error" title={failure} /> : null}
    {busy || result.refreshing ? <ProcessStatus message={busy ? 'Deleting cart…' : 'Updating carts…'} /> : null}
    {success ? <Banner tone="success" title="Cart deleted." /> : null}
    {result.loading ? <><SkeletonCard /><SkeletonCard /></> : result.error ? <Banner tone="error" title={success ? 'Cart deleted, but the latest carts could not load.' : result.error}><Button label="Try again" onPress={result.reload} /></Banner> : !carts.length ? <EmptyState icon="shopping_cart" illustration="carts-empty" title="Still looking?" message="You haven’t added anything to your cart" actionLabel="Browse" onAction={() => router.navigate('/home')} /> : null}
    {carts.map(cart => <Card key={cart.storeId} style={styles.card}>
      <View style={styles.header}><View style={styles.store}><CartIcon name="store" /></View><View style={styles.flex}><Text style={styles.name}>{cart.storeName}</Text>{cart.leadTimeDays != null ? <Text style={styles.muted}>Lead time: {cart.leadTimeDays} {cart.leadTimeDays === 1 ? 'day' : 'days'}</Text> : null}</View><Pressable accessibilityRole="button" accessibilityLabel={'Options for ' + cart.storeName} hitSlop={10} onPress={() => setMenu(cart.storeId)}><CartIcon name="more" /></Pressable></View>
      <View style={styles.thumbs}>{cart.items.slice(0, 4).map(item => <View key={item.cart_item_id} style={styles.thumb}>{item.image_urls?.[0] ? <Image source={{uri: item.image_urls[0]}} style={StyleSheet.absoluteFill} contentFit="cover" /> : <Icon name="photo" size={18} />}</View>)}<Pressable accessibilityRole="button" accessibilityLabel="Add more items" onPress={() => openStore(cart.storeId)} style={styles.plus}><CartIcon name="plus" size={16} /></Pressable></View>
      <View style={styles.header}><Text style={[styles.muted, styles.flex]}>Subtotal</Text><Text style={styles.name}>{formatPeso(cartSubtotal(cart.items.filter(availableCartItem)))}</Text></View>
      <Button label="View your cart" type="secondary" fullWidth onPress={() => router.push({pathname: '/cart/[supplierId]', params: {supplierId: cart.storeId}})} />
    </Card>)}
  </Screen>;
}
const styles = StyleSheet.create({address: {...CanvasType.helper, paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#FFFFFF', color: CanvasColors.textSecondary}, strong: {fontWeight: '500', color: CanvasColors.textPrimary}, card: {padding: 16, gap: 12}, header: {flexDirection: 'row', gap: 12, alignItems: 'center'}, store: {width: 48, height: 48, borderRadius: 8, backgroundColor: '#FFF0E5', alignItems: 'center', justifyContent: 'center'}, flex: {flex: 1, gap: 4}, name: {...CanvasType.label, fontSize: 16}, muted: {...CanvasType.helper, color: CanvasColors.textSecondary}, thumbs: {flexDirection: 'row', alignItems: 'center', gap: 8}, thumb: {width: 48, height: 32, borderRadius: 8, overflow: 'hidden', backgroundColor: CanvasColors.bgPrimary, alignItems: 'center', justifyContent: 'center'}, plus: {width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: CanvasColors.borderControl, alignItems: 'center', justifyContent: 'center'}});
