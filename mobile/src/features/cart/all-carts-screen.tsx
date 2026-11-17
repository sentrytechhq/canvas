import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  BottomSheet,
  Button,
  Card,
  ConfirmDialog,
  DemoStatePicker,
  EmptyState,
  Icon,
  MenuRow,
  Screen,
  Toast,
  useToast,
} from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { deliveryAddress } from '@/features/buyer-profile';
import { leadLabel } from '@/features/catalog/catalog-data';
import { formatPeso } from '@/utils/format';

import { cartLines, deleteSupplierCart, supplierCarts } from './cart-store';

type StateKey = 'default' | 'empty';

const STATES = [
  { key: 'default', label: 'Default' },
  { key: 'empty', label: 'Empty' },
] as const;

/**
 * SCR-B-25 All carts (B4.1): Default (Figma 2671:19521), Cart menu (2671:19836), Empty (2671:19256).
 * One card per supplier cart. Delete cart asks first; the confirm is not drawn (spec gap 3).
 */
export function AllCartsScreen() {
  const lines = cartLines.useValue();
  const address = deliveryAddress.useValue();
  const [demo, setDemo] = useState<StateKey>('default');
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [confirmFor, setConfirmFor] = useState<string | null>(null);
  const toast = useToast();

  const carts = demo === 'empty' ? [] : supplierCarts(lines);
  const menuCart = carts.find((c) => c.supplier.id === menuFor);
  const confirmCart = supplierCarts(lines).find((c) => c.supplier.id === confirmFor);

  return (
    <Screen
      title="Carts"
      overlay={
        <>
          <Toast message={toast.message} />
          <BottomSheet visible={menuCart !== undefined} title={menuCart?.supplier.name ?? 'Cart'} onClose={() => setMenuFor(null)}>
            <MenuRow
              icon="add"
              label="Add more items"
              onPress={() => {
                const id = menuFor;
                setMenuFor(null);
                if (id) router.push({ pathname: '/store/[storeId]', params: { storeId: id } });
              }}
            />
            <MenuRow
              icon="delete"
              label="Delete cart"
              onPress={() => {
                setConfirmFor(menuFor);
                setMenuFor(null);
              }}
            />
            <MenuRow icon="close" label="Close" onPress={() => setMenuFor(null)} last />
          </BottomSheet>
          <ConfirmDialog
            visible={confirmCart !== undefined}
            title="Delete this cart?"
            message={`All items from ${confirmCart?.supplier.name ?? 'this store'} will be removed from your cart.`}
            confirmLabel="Delete cart"
            cancelLabel="Keep cart"
            destructive
            onCancel={() => setConfirmFor(null)}
            onConfirm={() => {
              if (confirmFor) deleteSupplierCart(confirmFor);
              setConfirmFor(null);
              toast.show('Cart deleted.');
            }}
          />
        </>
      }>
      <DemoStatePicker states={STATES} value={demo} onChange={setDemo} />
      {carts.length === 0 ? (
        <EmptyState
          icon="shopping_cart"
          title="Still looking?"
          message="You haven’t added anything to your cart"
          actionLabel="Browse products"
          onAction={() => router.navigate('/home')}
        />
      ) : (
        <>
          <View style={styles.deliverRow}>
            <Icon name="location_on" size={18} color={CanvasColors.brandOrange} />
            <Text style={[CanvasType.bodySmall, styles.text, styles.flex]} numberOfLines={1}>
              Deliver to: {address ?? 'Set your delivery address'}
            </Text>
          </View>
          {carts.map(({ supplier, items, subtotal }) => (
            <Card key={supplier.id}>
              <View style={styles.header}>
                <View style={styles.logo}>
                  <Text style={[CanvasType.label, styles.logoText]}>{supplier.name.charAt(0)}</Text>
                </View>
                <View style={styles.flex}>
                  <Text style={[CanvasType.sectionTitle, styles.text]}>{supplier.name}</Text>
                  <Text style={[CanvasType.helper, styles.muted]}>Lead time: {leadLabel(supplier.leadDays)}</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`More options for ${supplier.name} cart`}
                  hitSlop={12}
                  onPress={() => setMenuFor(supplier.id)}>
                  <Text style={[CanvasType.title, styles.text]}>⋯</Text>
                </Pressable>
              </View>
              <View style={styles.thumbs}>
                {items.map((l) => (
                  <View key={l.productId} style={styles.thumb} accessibilityLabel={`${l.product.name}, ${l.qty}`}>
                    <Icon name="photo" size={18} color={CanvasColors.textDisabled} />
                  </View>
                ))}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Add more items"
                  onPress={() => router.push({ pathname: '/store/[storeId]', params: { storeId: supplier.id } })}
                  style={styles.addCircle}>
                  <Icon name="add" size={18} color={CanvasColors.actionPrimary} />
                </Pressable>
              </View>
              <View style={styles.subtotal}>
                <Text style={[CanvasType.bodySmall, styles.muted]}>
                  Subtotal · {items.length} {items.length === 1 ? 'item' : 'items'}
                </Text>
                <Text style={[CanvasType.sectionTitle, styles.text]}>{formatPeso(subtotal)}</Text>
              </View>
              <Button
                label="View your cart"
                type="secondary"
                fullWidth
                onPress={() => router.push({ pathname: '/cart/[supplierId]', params: { supplierId: supplier.id } })}
              />
            </Card>
          ))}
        </>
      )}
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
  flex: {
    flex: 1,
  },
  deliverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.bgPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: CanvasColors.actionPrimary,
  },
  thumbs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.buttonDisabledFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: CanvasColors.actionPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
