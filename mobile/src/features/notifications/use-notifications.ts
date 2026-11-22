import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState } from 'react-native';
import { authorized, getSession, type AccountRole } from '@/utils/canvas-api';
import { onNotificationsChanged } from './notification-events';

export function useNotificationPolling(load: (isCurrent: () => boolean) => Promise<void>) {
  useFocusEffect(useCallback(() => {
    let active = true, foreground = AppState.currentState !== 'background' && AppState.currentState !== 'inactive';
    let running = false, queued = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    function refresh() {
      if (!active || !foreground) return;
      if (running) {queued = true;return;}
      running = true;
      void load(() => active && foreground).catch(() => {}).finally(() => {
        running = false;
        if (queued) {queued = false;refresh();}
      });
    }
    function start() {refresh();timer = setInterval(refresh,15000);}
    if (foreground) start();
    const subscription = AppState.addEventListener('change',state => {
      const next = state === 'active';
      if (next === foreground) return;
      foreground = next;
      if (timer) clearInterval(timer);
      timer = undefined;
      if (foreground) start();
    });
    const unsubscribe = onNotificationsChanged(refresh);
    return () => {active = false;if (timer) clearInterval(timer);subscription.remove();unsubscribe();};
  },[load]));
}

export function useUnreadNotifications(role: AccountRole) {
  const [count, setCount] = useState(0);
  const load = useCallback(async (isCurrent: () => boolean) => {
    try {
      const session = await getSession();
      if (!session || session.role !== role) {if (isCurrent()) setCount(0);return;}
      const result = await authorized<{unreadCount:number}>('/'+role+'/notifications/unread-count');
      if (isCurrent()) setCount(result.unreadCount);
    } catch { /* Keep the last confirmed count until the next foreground refresh. */ }
  },[role]);
  useNotificationPolling(load);
  return count;
}
