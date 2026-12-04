import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BottomSheet, Button, Icon } from '@/components/canvas';
import { LiveOrderList, SupplierFailures } from '@/features/live-order';
import { LiveReportsList } from '@/features/problem-report/live-reports';
import { BellButton } from '@/features/notifications';

export default function OrderScreen() {
  const [view, setView] = useState<'orders' | 'failures' | 'reports'>('orders');
  const [menuOpen, setMenuOpen] = useState(false);
  if (view === 'failures') return <SupplierFailures onBack={() => setView('orders')} />;
  if (view === 'reports') return <LiveReportsList role="supplier" onBack={() => setView('orders')} />;
  return <>
    <LiveOrderList role="supplier" topAction={<View style={styles.actions}>
      <BellButton role="seller" />
      <Pressable accessibilityRole="button" accessibilityLabel="Order options" accessibilityState={{ expanded: menuOpen }}
        onPress={() => setMenuOpen(true)} style={styles.menu}>
        <Icon name="more_horiz" />
      </Pressable>
    </View>} />
    <BottomSheet visible={menuOpen} title="Order options" onClose={() => setMenuOpen(false)}>
      <View style={styles.options}>
        <Button type="secondary" label="Failure records" onPress={() => { setMenuOpen(false); setView('failures'); }} />
        <Button type="secondary" label="Problem reports" onPress={() => { setMenuOpen(false); setView('reports'); }} />
      </View>
    </BottomSheet>
  </>;
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menu: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  options: { gap: 12 },
});
