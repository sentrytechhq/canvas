import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  ActionBar,
  Banner,
  Button,
  Card,
  Checkbox,
  ConfirmDialog,
  DemoStatePicker,
  Divider,
  EmptyState,
  Icon,
  InfoRow,
  RadioCard,
  Screen,
} from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { cartLines, supplierCarts } from '@/features/cart';
import { StepBar } from '@/features/cart/step-bar';
import { leadLabel } from '@/features/catalog/catalog-data';
import { formatPeso } from '@/utils/format';

import { CashPaymentCard } from './cash-payment-card';
import { checkoutAddress, checkoutFulfillment, readyBy } from './checkout-store';

type StateKey = 'default' | 'changed' | 'removed' | 'offline';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'changed', label: 'Price or stock changed' },
  { key: 'removed', label: 'Some items unavailable' },
  { key: 'offline', label: 'Connection lost' },
] as const;

const SUBMIT_MS = 1400;
/** Price-changed sample (Figma 2513:17221): Cement ₱340 -> ₱360, ABC delivery fee ₱250 -> ₱280. */
const CHANGED = { productId: 'cement', newPrice: 360, supplierId: 'abc-hardware', newFee: 280 };
/** Removed sample (Figma 2513:17477): the steel bar is no longer available. */
const REMOVED_ID = 'rebar-g40';

/**
 * SCR-B-07 Review and pay (B4.4). Frames: Default 2513:16816, Pickup unavailable 2662:15247,
 * Pickup order 2513:16899, Confirm dialog 2513:17132, Price or stock changed 2513:17221,
 * Some items unavailable 2513:17477, Submitting 2513:17309, Connection lost 2513:17391.
 * Payment is cash only (B4.5 card). One order per supplier; all go through or none do.
 */
export function ReviewScreen() {
  const lines = cartLines.useValue();
  const fulfillment = checkoutFulfillment.useValue();
  const address = checkoutAddress.useValue();
  const [demo, setDemo] = useState<StateKey>('default');
  const [accepted, setAccepted] = useState({ price: false, fee: false });
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const changed = demo === 'changed';
  const carts = supplierCarts(lines).map((c) => ({
    ...c,
    items: c.items.filter((l) => !(demo === 'removed' && l.productId === REMOVED_ID)),
  }));
  const choice = (id: string, offered: string) =>
    offered === 'Pickup' ? 'pickup' : offered === 'Delivery' ? 'delivery' : (fulfillment[id] ?? 'delivery');

  const orders = carts
    .filter((c) => c.items.length > 0)
    .map((c) => {
      const mode = choice(c.supplier.id, c.supplier.fulfillment);
      const items = c.items.map((l) => {
        const price = changed && l.productId === CHANGED.productId ? CHANGED.newPrice : l.product.price;
        return { ...l, price, total: price * l.qty, oldPrice: price !== l.product.price ? l.product.price : null };
      });
      const itemsTotal = items.reduce((s, l) => s + l.total, 0);
      const baseFee = c.supplier.deliveryFee;
      const fee = mode === 'pickup' ? 0 : changed && c.supplier.id === CHANGED.supplierId ? CHANGED.newFee : baseFee;
      return { ...c, mode, items, itemsTotal, fee, oldFee: fee !== baseFee && mode === 'delivery' ? baseFee : null, total: itemsTotal + fee };
    });

  const itemsSum = orders.reduce((s, o) => s + o.itemsTotal, 0);
  const feeSum = orders.reduce((s, o) => s + o.fee, 0);
  const grand = itemsSum + feeSum;
  const needsTicks = changed && !(accepted.price && accepted.fee);
  const allPickup = orders.every((o) => o.mode === 'pickup');

  function chooseDemo(key: StateKey) {
    setDemo(key);
    setAccepted({ price: false, fee: false });
    setFailed(false);
  }

  function place() {
    setConfirming(false);
    setSubmitting(true);
    setFailed(false);
    timer.current = setTimeout(() => {
      setSubmitting(false);
      if (demo === 'offline') {
        setFailed(true);
        return;
      }
      cartLines.set([]);
      checkoutFulfillment.set({});
      router.dismissAll();
      router.replace('/checkout/confirmation');
    }, SUBMIT_MS);
  }

  if (orders.length === 0) {
    return (
      <Screen title="Checkout" onBack={() => router.back()}>
        <EmptyState
          icon="shopping_cart"
          title="Still looking?"
          message="You haven’t added anything to your cart"
          actionLabel="Browse products"
          onAction={() => router.dismissTo('/home')}
        />
      </Screen>
    );
  }

  const addressLine = [address.street, address.barangay, address.city, address.province].filter(Boolean).join(', ');

  return (
    <Screen
      title="Checkout"
      onBack={submitting ? undefined : () => router.back()}
      header={<StepBar current="Checkout" />}
      footer={
        <ActionBar>
          <View style={styles.totalRow}>
            <Text style={[CanvasType.bodySmall, styles.muted]}>Total payment</Text>
            <Text style={[CanvasType.title, styles.text]}>{formatPeso(grand)}</Text>
          </View>
          {submitting ? (
            <Text style={[CanvasType.helper, styles.muted]} accessibilityLiveRegion="polite">
              Placing your order. Please don’t close this screen.
            </Text>
          ) : null}
          <Button
            label={submitting ? 'Placing order…' : 'Place order'}
            fullWidth
            disabled={submitting || needsTicks}
            onPress={() => setConfirming(true)}
          />
        </ActionBar>
      }
      overlay={
        <ConfirmDialog
          visible={confirming}
          title="Place this order?"
          message={`This creates one order for each supplier. All of them go through, or none do.\n\nYou pay in cash ${allPickup ? 'when you pick up the order' : 'when the order arrives'}.`}
          confirmLabel="Place order"
          cancelLabel="Go back"
          onCancel={() => setConfirming(false)}
          onConfirm={place}
        />
      }>
      <DemoStatePicker states={STATES} value={demo} onChange={chooseDemo} />
      <View>
        <Text style={[CanvasType.heading, styles.text]} accessibilityRole="header">
          Review and pay
        </Text>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Check your orders, then place them.</Text>
      </View>

      {failed ? (
        <Banner tone="error" title="Your order was not placed" message="The connection was lost. Your cart and details are kept. Check your connection and try again.">
          <Button label="Try again" type="secondary" compact onPress={() => setConfirming(true)} />
        </Banner>
      ) : null}
      {changed ? (
        <Banner tone="warning" title="A price and a delivery fee changed" message="Nothing was placed. Tick each change to accept it, then place your order again.">
          <Checkbox
            checked={accepted.price}
            onChange={(v) => setAccepted((a) => ({ ...a, price: v }))}
            label={`Cement: ${formatPeso(340)} → ${formatPeso(CHANGED.newPrice)} / pack`}
          />
          <Checkbox
            checked={accepted.fee}
            onChange={(v) => setAccepted((a) => ({ ...a, fee: v }))}
            label={`ABC Hardware Store delivery fee: ${formatPeso(250)} → ${formatPeso(CHANGED.newFee)}`}
          />
        </Banner>
      ) : null}
      {demo === 'removed' ? (
        <Banner tone="warning" title="An item was removed" message="Steel bar 10 mm is no longer available. It was removed from this order." />
      ) : null}

      <Card
        title="Delivery address"
        titleAside={
          <Text accessibilityRole="link" onPress={() => router.back()} style={[CanvasType.label, styles.link]}>
            Edit
          </Text>
        }>
        <View style={styles.addressRow}>
          <Icon name="location_on" size={20} color={CanvasColors.brandOrange} />
          <View style={styles.flex}>
            <Text style={[CanvasType.bodySmall, styles.text]}>{addressLine}</Text>
            <Text style={[CanvasType.helper, styles.muted]}>Juan Dela Cruz · 0917 123 4567</Text>
          </View>
        </View>
      </Card>

      <Card title="Delivery options">
        {orders.map((o) => {
          const pickupOffered = o.supplier.fulfillment !== 'Delivery';
          const deliveryOffered = o.supplier.fulfillment !== 'Pickup';
          return (
            <View key={o.supplier.id} style={styles.option}>
              <Text style={[CanvasType.label, styles.text]}>{o.supplier.name}</Text>
              <Text style={[CanvasType.helper, styles.muted]}>
                {leadLabel(o.supplier.leadDays)} · ready by about {readyBy(o.supplier.leadDays)}
              </Text>
              <RadioCard
                label="Delivery"
                description={deliveryOffered ? 'Supplier delivers to your address' : 'Not offered for this cart'}
                disabled={!deliveryOffered || submitting}
                selected={o.mode === 'delivery'}
                onPress={() => checkoutFulfillment.set((p) => ({ ...p, [o.supplier.id]: 'delivery' }))}
              />
              <RadioCard
                label="Pickup"
                description={pickupOffered ? 'Collect from the supplier' : 'Not offered for this cart'}
                disabled={!pickupOffered || submitting}
                selected={o.mode === 'pickup'}
                onPress={() => checkoutFulfillment.set((p) => ({ ...p, [o.supplier.id]: 'pickup' }))}
              />
            </View>
          );
        })}
      </Card>

      <CashPaymentCard pickup={allPickup} total={grand} />

      <Text style={[CanvasType.sectionTitle, styles.text]} accessibilityRole="header">
        Order summary
      </Text>
      {orders.map((o) => (
        <Card key={o.supplier.id} title={o.supplier.name}>
          {o.items.map((l) => (
            <View key={l.productId} style={styles.item}>
              <View style={styles.flex}>
                <Text style={[CanvasType.bodySmall, styles.text]}>{l.product.name}</Text>
                <Text style={[CanvasType.helper, styles.muted]}>
                  {l.qty} {l.qty === 1 ? l.product.unit : l.product.unitPlural} ·{' '}
                  {l.oldPrice ? <Text style={styles.strike}>{formatPeso(l.oldPrice)}</Text> : null}
                  {l.oldPrice ? ' ' : ''}
                  {formatPeso(l.price)} / {l.product.unit}
                </Text>
              </View>
              <Text style={[CanvasType.bodySmall, styles.text]}>{formatPeso(l.total)}</Text>
            </View>
          ))}
          <Divider />
          {o.mode === 'pickup' ? (
            <>
              <InfoRow label="Pickup · no delivery fee" value={formatPeso(0)} />
              <Text style={[CanvasType.helper, styles.muted]}>
                Pickup details: {o.supplier.address}. {o.supplier.hours}. Collect within 7 days after the order is ready.
              </Text>
            </>
          ) : (
            <InfoRow
              label="Delivery fee"
              value={o.oldFee !== null ? `${formatPeso(o.oldFee)} → ${formatPeso(o.fee)}` : formatPeso(o.fee)}
            />
          )}
          <InfoRow label="Supplier total" value={formatPeso(o.total)} strong />
        </Card>
      ))}

      <Card title="Order total">
        <InfoRow label="Items" value={formatPeso(itemsSum)} />
        <InfoRow label="Delivery fees" value={formatPeso(feeSum)} />
        <Divider />
        <InfoRow label="Total" value={formatPeso(grand)} strong />
        <View style={styles.lock}>
          <Icon name="lock" size={16} color={CanvasColors.textSecondary} />
          <Text style={[CanvasType.helper, styles.muted, styles.flex]}>
            Prices and fees are locked when you place the order.
          </Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  flex: {
    flex: 1,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressRow: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    gap: 8,
  },
  item: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  lock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
