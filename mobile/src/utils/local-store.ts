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
  // Named useValue, not `use`: the React Compiler (app.json reactCompiler) treats a `.useValue()` call like
  // React `use` and may skip it on a re-render, which breaks the hook order.
  const useValue = () => useSyncExternalStore(subscribe, get, get);
  return { get, set, useValue };
}
