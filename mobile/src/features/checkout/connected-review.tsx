import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ActionBar, Banner, Button, Card, Checkbox, ConfirmDialog, EmptyState, InfoRow, RadioCard, Screen, SkeletonCard } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { StepBar } from '@/features/cart/step-bar';
import { CartIcon } from '@/features/cart/cart-assets';
import { ProcessStatus } from '@/components/canvas/process-status';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, CanvasApiError, errorMessage } from '@/utils/canvas-api';
import { formatPeso } from '@/utils/format';
import { addressText, buyerIdentity, liveCheckoutDraft, placementBody, quoteRequest, totalQuote, type Buyer, type Quote } from './live-checkout-state';

export function ConnectedReviewScreen() {
  const draft = liveCheckoutDraft.useValue();
  const profile = useCanvasData<Buyer>('/buyer/profile');
  const agreements = useCanvasData<{current: {terms: string | null; privacy_notice: string | null}}>('/account/agreements');
  const [busy, setBusy] = useState(false), [failure, setFailure] = useState<string>();
  const [confirming, setConfirming] = useState(false);
  const [deliveryError, setDeliveryError] = useState<string>();
  const [accepted, setAccepted] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState('Checking current prices…');
  const running = useRef(false);
  const owned = Boolean(draft && profile.data && draft.owner === buyerIdentity(profile.data));
  if (!owned || !draft) return <Screen title="Checkout" onBack={() => router.back()}>{profile.loading ? <SkeletonCard /> : profile.error ? <Banner tone="error" title={profile.error}><Button label="Try again" onPress={profile.reload} /></Banner> : <EmptyState icon="shopping_cart" title="Review your checkout" message="Complete your delivery information before reviewing your order." actionLabel="Delivery information" onAction={() => router.replace('/checkout/delivery')} />}</Screen>;
  const changes = draft.previousQuote ? draft.quote.groups.flatMap(group => {
    const before = draft.previousQuote!.groups.find(old => old.storeId === group.storeId);
    return [...group.items.filter(item => before?.items.some(old => old.productId === item.productId && old.price !== item.price)).map(item => ({key: item.productId, label: 'I accept ' + item.name + ' at ' + formatPeso(Number(item.price))})), ...(before && before.deliveryFee !== group.deliveryFee ? [{key: group.storeId, label: 'I accept the ' + formatPeso(Number(group.deliveryFee)) + ' delivery fee for ' + group.storeName}] : [])];
  }) : [];
  const mustAccept = changes.some(change => !accepted[change.key]);
  const versions = agreements.data?.current;
  const total = totalQuote(draft.quote, 'total');
  const allPickup = draft.request.every(group => group.fulfillment === 'pickup');
  async function changeFulfillment(storeId: string, fulfillment: 'delivery' | 'pickup') {
    if (!draft || draft.pending || running.current) return;
    const group = draft.request.find(item => item.storeId === storeId);
    const supplier = draft.cartGroups.find(item => item.storeId === storeId);
    if (!group || group.fulfillment === fulfillment || !(fulfillment === 'delivery' ? supplier?.offersDelivery : supplier?.offersPickup)) return;
    const address = draft.address;
    if (fulfillment === 'delivery' && !address) {
      setDeliveryError('Use Edit above to add a delivery address, then select Delivery.');
      return;
    }
    const deliveryAddress = fulfillment === 'delivery' ? address : undefined;
    const request = draft.request.map(item => item.storeId === storeId ? {
      ...item,
      fulfillment,
      addressId: deliveryAddress?.address_id || undefined,
      deliveryAddress: deliveryAddress && !deliveryAddress.address_id ? {
        street: deliveryAddress.street.trim(),
        barangay: deliveryAddress.barangay,
        cityMunicipality: deliveryAddress.city_municipality,
        province: deliveryAddress.province,
      } : undefined,
      landmark: deliveryAddress ? draft.landmark : undefined,
    } : item);
    running.current = true;
    setProgress('Updating delivery options…');
    setBusy(true);
    setFailure(undefined);
    setDeliveryError(undefined);
    try {
      const quote = await authorized<Quote>('/buyer/checkout/quote', 'POST', {groups: quoteRequest(request)});
      const baseline = draft.previousQuote ?? draft.quote;
      const deliveryFee = quote.groups.find(item => item.storeId === storeId)?.deliveryFee;
      const previousQuote = {
        ...baseline,
        groups: baseline.groups.map(item => item.storeId === storeId && deliveryFee !== undefined ? {...item, deliveryFee} : item),
      };
      liveCheckoutDraft.set({...draft, request, quote, previousQuote});
      setAccepted({});
    } catch (error) {
      setDeliveryError(errorMessage(error));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  async function reviewAgain() {
    if (running.current || !draft) return;running.current = true;setProgress('Checking current prices…');setBusy(true);setFailure(undefined);
    try {
      const quote = await authorized<Quote>('/buyer/checkout/quote', 'POST', {groups: quoteRequest(draft.request)});
      const different = JSON.stringify(quote.groups) !== JSON.stringify(draft.quote.groups);
      if (different) {liveCheckoutDraft.set({...draft, previousQuote: draft.quote, quote});setAccepted({});}
      else setConfirming(true);
    } catch (error) {setFailure(errorMessage(error));}
    finally {running.current = false;setBusy(false);}
  }
  async function place() {
    if (running.current || !draft) return;running.current = true;setProgress(draft.pending ? 'Checking your order request…' : 'Placing your order…');setBusy(true);setConfirming(false);setFailure(undefined);
    try {
      let intent = draft.pending;
      if (!intent) {
        if (!versions?.terms || !versions.privacy_notice) return;
        intent = {key: 'checkout-' + Date.now() + '-' + Math.random().toString(36).slice(2), body: placementBody(draft, {terms: versions.terms, privacy_notice: versions.privacy_notice})};
        liveCheckoutDraft.set({...draft, pending: intent});
      }
      const result = await authorized<{checkoutId: string}>('/buyer/checkouts', 'POST', intent.body, {'Idempotency-Key': intent.key});
      liveCheckoutDraft.set(undefined);
      router.dismissAll();
      router.push({pathname: '/checkout/confirmation', params: {checkoutId: result.checkoutId}});
    } catch (error) {
      if (error instanceof CanvasApiError && error.status >= 400 && error.status < 500) liveCheckoutDraft.set({...draft, pending: undefined});
      setFailure(error instanceof CanvasApiError && error.code === 'NETWORK' ? 'The connection was lost. Retry to check the same order request.' : errorMessage(error));
    } finally {running.current = false;setBusy(false);}
  }
  function edit() {if (!busy && !draft?.pending) router.back();}
  const confirmMessage = 'This creates one order for each supplier. All of them go through, or none do. ' + (allPickup ? 'You pay in cash when you collect your order.' : 'You pay in cash for each supplier order.');
  return <Screen title="Checkout" onBack={edit} footer={<ActionBar><InfoRow label="Total payment" value={formatPeso(total)} strong /><Button loading={busy} label={busy ? progress : draft.pending ? 'Try again' : 'Place order'} disabled={busy || mustAccept || (!draft.pending && (!versions?.terms || !versions.privacy_notice || Boolean(agreements.error)))} onPress={() => {if (draft.pending) void place(); else void reviewAgain();}} /></ActionBar>}
    overlay={<ConfirmDialog visible={confirming} title="Place this order?" message={confirmMessage} confirmLabel="Place order" cancelLabel="Review" onCancel={() => setConfirming(false)} onConfirm={() => void place()} />}>
    <StepBar current="Checkout" /><Text style={styles.title}>Review and pay</Text><Text style={styles.muted}>Check your orders, then place them.</Text>
    {busy ? <ProcessStatus message={progress} /> : null}
    {failure || agreements.error ? <Banner tone="error" title={failure ?? agreements.error!}><Button label={draft.pending ? 'Try again' : 'Review again'} type="secondary" disabled={busy} onPress={() => {if (draft.pending) void place(); else if (agreements.error) agreements.reload(); else void reviewAgain();}} /></Banner> : null}
    {changes.length ? <Card><Banner tone="warning" title="Prices or delivery fees changed" message="Your total was updated. Accept the changes before placing the order." />{changes.map(change => <Checkbox key={change.key} label={change.label} checked={Boolean(accepted[change.key])} disabled={busy} onChange={value => setAccepted(previous => ({...previous, [change.key]: value}))} />)}</Card> : null}
    <Card><View style={styles.row}><Text style={[styles.name, styles.flex]}>{allPickup ? 'Recipient' : 'Delivery address'}</Text><Text accessibilityRole="button" style={styles.link} onPress={edit}>Edit</Text></View><View style={styles.row}><CartIcon name="pin" size={20} /><View style={styles.flex}><Text style={styles.text}>{draft.buyer.full_name} · {draft.buyer.mobile_number}</Text>{draft.address && !allPickup ? <Text style={styles.muted}>{addressText(draft.address)}</Text> : null}</View></View></Card>
    <Card title="Delivery options">
      {deliveryError ? <Banner tone="error" title={deliveryError} /> : null}
      {draft.request.map(group => {
        const supplier = draft.cartGroups.find(item => item.storeId === group.storeId);
        const quoted = draft.quote.groups.find(item => item.storeId === group.storeId);
        const locked = busy || Boolean(draft.pending);
        return <View key={group.storeId} style={styles.deliveryOptions} accessibilityRole="radiogroup" accessibilityLabel={quoted?.storeName}>
          {draft.request.length > 1 ? <Text style={styles.name}>{quoted?.storeName}</Text> : null}
          <RadioCard centerContent label="Delivery" description="Supplier delivers to your address" icon={<CartIcon name="truck" size={20} />} selected={group.fulfillment === 'delivery'} disabled={locked || !supplier?.offersDelivery} onPress={() => void changeFulfillment(group.storeId, 'delivery')} />
          <RadioCard centerContent label="Pickup" description="Collect from the supplier" icon={<CartIcon name="pickup" size={20} />} selected={group.fulfillment === 'pickup'} disabled={locked || !supplier?.offersPickup} onPress={() => void changeFulfillment(group.storeId, 'pickup')} />
          {quoted ? <Text style={styles.muted}>{quoted.storeName}: lead time {quoted.leadTimeDays} days after acceptance</Text> : null}
        </View>;
      })}
    </Card>
    <Card title="Payment method" titleAside={<Text style={styles.muted}>Cash only</Text>}>{[...new Set(draft.request.map(group => group.fulfillment))].map(method => <RadioCard centerContent key={method} icon={<CartIcon name="cash" size={20} />} label={method === 'pickup' ? 'Cash on pickup' : 'Cash on delivery'} description={method === 'pickup' ? 'Pay in cash when you collect your order' : 'Pay in cash when your order arrives'} selected onPress={() => {}} />)}<Text style={styles.muted}>Cash is collected per supplier order. {draft.quote.groups.map(group => group.storeName + ': ' + formatPeso(Number(group.total))).join('; ')}.</Text></Card>
    <Text style={styles.name}>Order summary</Text>
    {draft.quote.groups.map(group => <Card key={group.storeId} title={group.storeName}>{group.items.map(item => <View key={item.productId} style={styles.row}><View style={styles.flex}><Text style={styles.name}>{item.name}</Text><Text style={styles.muted}>{item.quantity} × {formatPeso(Number(item.price))}</Text></View><Text style={styles.name}>{formatPeso(Number(item.lineTotal))}</Text></View>)}<InfoRow label="Delivery fee" value={formatPeso(Number(group.deliveryFee))} /><InfoRow label="Supplier total" value={formatPeso(Number(group.total))} strong />{draft.request.find(item => item.storeId === group.storeId)?.notes ? <Text style={styles.muted}>Notes: {draft.request.find(item => item.storeId === group.storeId)?.notes}</Text> : null}</Card>)}
    <Card><InfoRow label="Items" value={formatPeso(totalQuote(draft.quote, 'subtotal'))} /><InfoRow label="Delivery fees" value={formatPeso(totalQuote(draft.quote, 'deliveryFee'))} /><InfoRow label="Total" value={formatPeso(total)} strong /><Text style={styles.muted}>Prices are locked when you place the order. Placed orders cannot be edited; you can cancel under the cancellation rules and order again. This is an order summary, not an official receipt.</Text></Card>
  </Screen>;
}
const styles = StyleSheet.create({title: {...CanvasType.title, fontSize: 22, lineHeight: 28}, name: {...CanvasType.label, color: CanvasColors.textPrimary}, text: {...CanvasType.bodySmall, color: CanvasColors.textPrimary}, muted: {...CanvasType.helper, color: CanvasColors.textSecondary}, row: {flexDirection: 'row', gap: 12, alignItems: 'center'}, flex: {flex: 1, gap: 4}, deliveryOptions: {gap: 8}, link: {...CanvasType.helper, color: CanvasColors.textLink, textDecorationLine: 'underline'}});
