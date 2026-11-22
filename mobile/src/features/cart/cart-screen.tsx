import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionBar, Banner, Button, Card, EmptyState, FieldError, Icon, InfoRow, Screen, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage } from '@/utils/canvas-api';
import { formatPeso } from '@/utils/format';
import type { Quote } from '@/features/checkout/live-checkout-state';
import { availableCartItem, cartSubtotal, type CartResponse, type CartItem } from './live-cart';
import { StepBar } from './step-bar';
import { CartIcon } from './cart-assets';
import { ProcessStatus } from '@/components/canvas/process-status';

function ItemQuantity({item, disabled, onSave, onValid}: {item: CartItem; disabled: boolean; onSave: (quantity: number) => void; onValid: (valid: boolean) => void}) {
  const [raw, setRaw] = useState(String(item.quantity));
  const valid = /^\d+$/.test(raw) && Number(raw) >= 1 && Number(raw) <= item.stock;
  const message = !/^\d+$/.test(raw) || Number(raw) < 1 ? 'Enter a whole number, 1 or more. The quantity stays at ' + item.quantity + '.' : Number(raw) > item.stock ? 'Only ' + item.stock + ' available. Reduce the quantity.' : undefined;
  function change(value: string) {setRaw(value); onValid(/^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= item.stock);}
  function save(value: number) {change(String(value)); if (value !== item.quantity) onSave(value);}
  return <View><View style={styles.stepper}>
    <Button label="−" compact type="secondary" style={styles.stepButton} disabled={disabled || !valid || Number(raw) <= 1} accessibilityHint="Decrease quantity" onPress={() => save(Number(raw) - 1)} />
    <TextInput accessibilityLabel={'Quantity for ' + item.name} value={raw} editable={!disabled} keyboardType="decimal-pad" onChangeText={change} onBlur={() => {if (valid && Number(raw) !== item.quantity) onSave(Number(raw));}} onSubmitEditing={() => {if (valid && Number(raw) !== item.quantity) onSave(Number(raw));}} style={[styles.quantity, !valid && styles.invalid]} />
    <Button label="+" compact type="secondary" style={styles.stepButton} disabled={disabled || !valid || Number(raw) >= item.stock} accessibilityHint="Increase quantity" onPress={() => save(Number(raw) + 1)} />
  </View><FieldError message={message} /></View>;
}
export function CartScreen() {
  const {supplierId} = useLocalSearchParams<{supplierId: string}>();
  const result = useCanvasData<CartResponse>('/buyer/cart', {retainOnRefresh: true});
  const [success, setSuccess] = useState<string>();
  const [busy, setBusy] = useState(false), [failure, setFailure] = useState<string>();
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [quotedCart, setQuote] = useState<{cart: CartResponse['groups'][number]; quote: Quote}>();
  const running = useRef(false);
  const cart = result.data?.groups.find(group => group.storeId === supplierId);
  const active = cart?.items.filter(availableCartItem) ?? [];
  const unavailable = cart?.items.filter(item => !availableCartItem(item)) ?? [];
  useEffect(() => {
    let mounted = true;
    const active = cart?.items.filter(availableCartItem) ?? [];
    if (cart?.fulfillment && active.length) {
      void authorized<Quote>('/buyer/checkout/quote', 'POST', {groups: [{storeId: cart.storeId, fulfillment: cart.fulfillment.method, addressId: cart.fulfillment.address_id ?? undefined, items: active.map(item => ({productId: item.product_id, quantity: item.quantity}))}]}).then(value => {if (mounted) setQuote({cart, quote: value});}).catch(() => {});
    }
    return () => {mounted = false;};
  }, [cart]);
  async function update(item: CartItem, quantity?: number) {
    if (running.current || result.refreshing) return; running.current = true; setBusy(true); setFailure(undefined);setSuccess(undefined);
    try {
      const saved = await authorized<Partial<CartItem>>('/buyer/cart/items/' + item.cart_item_id, quantity === undefined ? 'DELETE' : 'PATCH', quantity === undefined ? undefined : {quantity});
      result.updateData(data => ({...data, groups: data.groups.map(group => ({...group, items: quantity === undefined ? group.items.filter(value => value.cart_item_id !== item.cart_item_id) : group.items.map(value => value.cart_item_id === item.cart_item_id ? {...value, quantity: saved?.quantity ?? quantity} : value)})).filter(group => group.items.length)}));
      setSuccess(quantity === undefined ? 'Item removed.' : 'Quantity updated.');
      setInvalid(previous => ({...previous, [item.cart_item_id]: false})); result.reload();
    }
    catch (error) {setFailure(errorMessage(error));} finally {running.current = false; setBusy(false);}
  }
  const blocked = busy || result.refreshing || Boolean(result.error) || !active.length || active.some(item => item.quantity > item.stock || invalid[item.cart_item_id]);
  const subtotal = cartSubtotal(active), quoted = quotedCart?.cart === cart ? quotedCart?.quote.groups[0] : undefined;
  function row(item: CartItem, removed = false) {
    return <View key={item.cart_item_id} style={styles.item}>
      <View style={styles.productRow}><View style={styles.photo}>{item.image_urls?.[0] ? <Image source={{uri: item.image_urls[0]}} contentFit="cover" style={StyleSheet.absoluteFill} /> : <Icon name="photo" />}</View>
        <View style={styles.flex}><Text style={styles.name}>{item.name}</Text><Text style={styles.muted}>{Object.values(item.specifications ?? {}).slice(0, 2).join(' · ') || item.item_type}</Text>
        <Text style={styles.name}>{item.price_changed && item.price_when_added ? <Text style={styles.oldPrice}>{formatPeso(Number(item.price_when_added))} </Text> : null}{formatPeso(Number(item.price_per_pack))}<Text style={styles.muted}> / {item.sale_unit ?? 'pack'}</Text></Text></View>
      </View>
      {removed ? <Text style={styles.muted}>Out of stock or unavailable</Text> : <ItemQuantity key={item.cart_item_id + ':' + item.quantity} item={item} disabled={busy || result.refreshing} onSave={value => void update(item, value)} onValid={valid => setInvalid(previous => ({...previous, [item.cart_item_id]: !valid}))} />}
      <View style={styles.lineFooter}><Text accessibilityRole="button" onPress={() => {if (!busy) void update(item);}} style={styles.remove}>Remove</Text>{!removed ? <Text style={styles.muted}>Subtotal <Text style={styles.name}>{formatPeso(cartSubtotal([item]))}</Text></Text> : null}</View>
    </View>;
  }
  return <Screen title="Cart" onBack={() => router.canGoBack() ? router.back() : router.replace('/carts')}
    footer={cart ? <ActionBar><InfoRow label={quoted ? 'Total (incl. fees)' : 'Items subtotal'} value={formatPeso(quoted ? Number(quoted.total) : subtotal)} /><Button label="Continue to checkout" disabled={blocked} onPress={() => router.push({pathname: '/checkout/delivery', params: {supplierId}})} /></ActionBar> : undefined}>
    <StepBar current="Cart" />
    {busy || result.refreshing ? <ProcessStatus message={busy ? 'Saving cart…' : 'Updating cart totals…'} /> : null}
    {success ? <Banner tone="success" title={success} /> : null}
    {result.loading ? <SkeletonCard /> : result.error ? <Banner tone="error" title={success ? 'Your change was saved, but the latest cart could not load.' : result.error}><Button label="Refresh cart" onPress={result.reload} /></Banner> : null}
    {failure ? <Banner tone="error" title={failure} /> : null}
    {unavailable.length ? <Banner tone="warning" title="Some items are no longer available" message="They were moved below and won’t be included at checkout." /> : null}
    {cart?.items.some(item => item.price_changed) ? <Banner tone="warning" title="A price changed" message="Check the updated prices and total before you continue." /> : null}
    {result.data && !cart ? <EmptyState illustration="carts-empty" icon="shopping_cart" title="Still looking?" message="You haven’t added anything to your cart" actionLabel="Browse" onAction={() => router.navigate('/home')} /> : null}
    {cart ? <><Card style={styles.supplierCard}><View style={styles.lineFooter}><Text style={[styles.name, styles.flex]}>{cart.storeName}</Text><Text accessibilityRole="link" style={styles.remove} onPress={() => router.push({pathname: '/store/[storeId]', params: {storeId: cart.storeId}})}>Store</Text></View>
      {active.map(item => row(item))}{unavailable.length ? <Text style={styles.name}>No longer available</Text> : null}{unavailable.map(item => row(item, true))}
      <Pressable accessibilityRole="button" onPress={() => router.push({pathname: '/store/[storeId]', params: {storeId: cart.storeId}})} style={styles.add}><CartIcon name="plus" size={20} /><Text style={styles.name}>Add more items</Text></Pressable>
    </Card><Card title="Order summary"><InfoRow label="Items subtotal" value={formatPeso(subtotal)} /><InfoRow label="Delivery fee" value={quoted ? formatPeso(Number(quoted.deliveryFee)) : 'Calculated at checkout'} />{quoted ? <InfoRow label="Total" value={formatPeso(Number(quoted.total))} strong /> : null}</Card></> : null}
  </Screen>;
}
const styles = StyleSheet.create({supplierCard: {padding: 16}, item: {paddingVertical: 12, borderTopWidth: 1, borderTopColor: CanvasColors.borderSubtle, gap: 12}, productRow: {flexDirection: 'row', gap: 12, alignItems: 'center'}, photo: {width: 72, height: 72, borderRadius: 8, overflow: 'hidden', backgroundColor: CanvasColors.bgPrimary, alignItems: 'center', justifyContent: 'center'}, flex: {flex: 1, gap: 4}, name: {...CanvasType.label, color: CanvasColors.textPrimary}, muted: {...CanvasType.helper, color: CanvasColors.textSecondary}, oldPrice: {textDecorationLine: 'line-through', color: CanvasColors.textSecondary}, stepper: {flexDirection: 'row', gap: 8}, stepButton: {width: 48, height: 48, paddingHorizontal: 0}, quantity: {...CanvasType.body, width: 72, height: 48, textAlign: 'center', borderWidth: 1, borderColor: CanvasColors.borderControl, borderRadius: 8, color: CanvasColors.textPrimary}, invalid: {borderColor: CanvasColors.statusErrorBorder}, lineFooter: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12}, remove: {...CanvasType.helper, textDecorationLine: 'underline', color: CanvasColors.textPrimary}, add: {flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 8}});
