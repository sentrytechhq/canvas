import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Banner, Button, ConfirmDialog, Screen, Toast, useToast } from '@/components/canvas';

import { ProductFormScreen } from './product-form-screen';
import { products } from './products-store';

/**
 * SCR-S-06 Product form, edit (S4.3): Default (Figma 2513:22983), In open orders (2513:23253)
 * and Remove confirm (2513:23302). Remove and Set inactive sit under Save as drawn.
 */
export function EditProductScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const list = products.useValue();
  const product = list.find((p) => p.id === productId);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const toast = useToast();

  if (!product) {
    return (
      <Screen title="Edit product" onBack={() => router.back()}>
        <Banner tone="neutral" title="Product not found" message="It may have been removed. Go back to Products." />
      </Screen>
    );
  }

  const inactive = product.status === 'Inactive';

  return (
    <>
      <ProductFormScreen
        key={product.id}
        title="Edit product"
        product={product}
        notice={
          product.openOrders > 0 ? (
            <Banner
              tone="info"
              title={`This product is in ${product.openOrders} open orders`}
              message="Placed orders keep their price and details. Your changes apply to new orders only."
            />
          ) : null
        }
        extraActions={
          <View style={styles.row}>
            <Button
              label={inactive ? 'Set active' : 'Set inactive'}
              type="secondary"
              style={styles.flex}
              onPress={() => {
                products.set((prev) =>
                  prev.map((p) => (p.id === product.id ? { ...p, status: inactive ? 'Active' : 'Inactive' } : p)),
                );
                toast.show(inactive ? 'Product is active. Buyers can see it.' : 'Product is inactive. Buyers no longer see it.');
              }}
            />
            <Button label="Remove product" type="destructive" style={styles.flex} onPress={() => setConfirmRemove(true)} />
          </View>
        }
      />
      <Toast message={toast.message} tone="info" bottom={180} />
      <ConfirmDialog
        visible={confirmRemove}
        title="Remove this product?"
        message="Buyers will no longer see it. Carts that hold it show it as unavailable. Placed orders are not changed."
        confirmLabel="Remove"
        cancelLabel="Keep product"
        destructive
        onCancel={() => setConfirmRemove(false)}
        onConfirm={() => {
          setConfirmRemove(false);
          products.set((prev) => prev.filter((p) => p.id !== product.id));
          router.back();
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
});
