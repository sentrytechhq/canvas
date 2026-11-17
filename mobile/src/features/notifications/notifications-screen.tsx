import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DemoStatePicker, EmptyState, Icon, Screen, type StatusTone } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';

import { BUYER_NOTICES } from './buyer-notices';
import { SUPPLIER_NOTICES } from './supplier-notices';

const BUYER_STATES = [
  { key: 'default', label: 'Default' },
  { key: 'empty', label: 'Empty' },
] as const;

const ICON_BG: Record<StatusTone, { bg: string; fg: string }> = {
  info: { bg: CanvasColors.statusInfoBg, fg: CanvasColors.statusInfoText },
  success: { bg: CanvasColors.statusSuccessBg, fg: CanvasColors.statusSuccessText },
  error: { bg: CanvasColors.statusErrorBg, fg: CanvasColors.statusErrorText },
  warning: { bg: CanvasColors.statusWarningBg, fg: CanvasColors.textPrimary },
  neutral: { bg: CanvasColors.bgPrimary, fg: CanvasColors.textSecondary },
};

/**
 * SCR-C-05 Notifications (shared route): newest first, Mark all as read, unread rows tinted
 * with a blue dot; a row opens the screen it is about. S8.1 supplier list (Figma 2513:21335).
 * B6.1 buyer list (2513:21197) with Empty (2513:21404) and Item no longer exists (2513:21420).
 * Role comes from the param until the session exists.
 */
export function NotificationsScreen() {
  const { role } = useLocalSearchParams<{ role?: string }>();
  const [read, setRead] = useState<Set<string>>(new Set());
  const [demo, setDemo] = useState<'default' | 'empty'>('default');
  const [gone, setGone] = useState(false);
  const buyer = role !== 'seller';
  const notices = buyer ? (demo === 'empty' ? [] : BUYER_NOTICES) : SUPPLIER_NOTICES;

  if (gone) {
    return (
      <Screen title="Notifications" onBack={() => setGone(false)}>
        <EmptyState
          icon="info"
          title="This item is gone"
          message="The order this notification is about is no longer available."
          actionLabel="Back to notifications"
          onAction={() => setGone(false)}
        />
      </Screen>
    );
  }

  const unreadCount = notices.filter((n) => n.unread && !read.has(n.id)).length;

  return (
    <Screen
      title="Notifications"
      onBack={() => router.back()}
      header={buyer ? <DemoStatePicker states={BUYER_STATES} value={demo} onChange={setDemo} /> : undefined}>
      {notices.length === 0 ? (
        <EmptyState icon="notifications" title="No notifications yet" message="Updates about your orders will show here." />
      ) : (
        <>
      <View style={styles.headerRow}>
        <Text style={[CanvasType.bodySmall, styles.muted]}>Newest first</Text>
        <Text
          accessibilityRole="button"
          accessibilityState={{ disabled: unreadCount === 0 }}
          onPress={() => setRead(new Set(notices.map((n) => n.id)))}
          style={[CanvasType.label, styles.markAll, unreadCount === 0 && styles.muted]}>
          Mark all as read
        </Text>
      </View>
      <View style={styles.list}>
        {notices.map((notice, index) => {
          const unread = notice.unread && !read.has(notice.id);
          const colors = ICON_BG[notice.tone];
          return (
            <Pressable
              key={notice.id}
              accessibilityRole="button"
              accessibilityLabel={`${unread ? 'Unread. ' : ''}${notice.text} ${notice.time}`}
              onPress={() => {
                setRead((prev) => new Set(prev).add(notice.id));
                if (notice.href) router.push(notice.href);
                else setGone(true);
              }}
              style={({ pressed }) => [
                styles.row,
                index > 0 && styles.divider,
                unread && styles.unread,
                pressed && styles.pressed,
              ]}>
              <View style={[styles.icon, { backgroundColor: colors.bg }]}>
                <Icon name={notice.icon} size={18} color={colors.fg} />
              </View>
              <View style={styles.body}>
                <Text style={[CanvasType.bodySmall, styles.text]}>{notice.text}</Text>
                <Text style={[CanvasType.helper, styles.muted]}>{notice.time}</Text>
              </View>
              {unread ? <View style={styles.dot} /> : null}
            </Pressable>
          );
        })}
      </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  markAll: {
    color: CanvasColors.textPrimary,
    textDecorationLine: 'underline',
  },
  list: {
    backgroundColor: CanvasColors.surfaceDefault,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: CanvasColors.borderSubtle,
  },
  unread: {
    backgroundColor: '#FFF3EA',
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 4,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    backgroundColor: CanvasColors.statusInfoBorder,
  },
});
