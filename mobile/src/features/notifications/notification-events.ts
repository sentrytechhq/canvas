const listeners = new Set<() => void>();
export function refreshNotifications() {
  for (const listener of listeners) {
    try {listener();} catch { /* A view refresh must not turn a saved order into a failed request. */ }
  }
}
export function onNotificationsChanged(listener: () => void) {listeners.add(listener);return () => {listeners.delete(listener);};}
