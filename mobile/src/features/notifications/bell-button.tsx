import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/canvas';
import { CanvasColors } from '@/constants/theme';
import { useUnreadNotifications } from './use-notifications';

/**
 * Notifications bell with unread count (`Nav / Top bar` Main). The supplier has no bell drawn;
 * navigation.md gap G-02 suggests reusing it on supplier tab roots.
 */
export function BellButton({
  role,
  color,
}: {
  role: 'buyer' | 'seller';
  /** Icon color; white on the orange Shop header. */
  color?: string;
}) {
  const unread = useUnreadNotifications(role === 'seller' ? 'supplier' : 'buyer');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Notifications, ${unread} unread`}
      hitSlop={12}
      onPress={() => router.push({ pathname: '/notifications', params: { role } })}>
      <Icon name="notifications" color={color} />
      {unread > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{unread}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: CanvasColors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: CanvasColors.actionOnPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
});
