import { useSyncExternalStore } from 'react';

/**
 * Tiny in-memory store so two screens can share fake data while the app runs
 * (for example a service area added on one screen and listed on another).
 * Frontend only: nothing is saved; data resets when the app reloads.
 */
export function createLocalStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const get = () => value;
  const set = (next: T | ((prev: T) => T)) => {
    value = typeof next === 'function' ? (next as (prev: T) => T)(value) : next;
    listeners.forEach((l) => l());
  };
  const use = () => useSyncExternalStore(subscribe, get, get);
  return { get, set, use };
}
