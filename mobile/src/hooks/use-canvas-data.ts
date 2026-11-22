import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import { authorized, CanvasApiError, errorMessage } from '@/utils/canvas-api';

export function useCanvasData<T>(path: string | null, options?: {retainOnRefresh?: boolean}) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{path: string; data?: T; error?: string; errorCode?: string}>();
  const [fetching, setFetching] = useState(false);
  const keepNext = useRef(false);
  const retain = options?.retainOnRefresh === true;
  const reload = useCallback(() => {keepNext.current = retain; setRevision(value => value + 1);}, [retain]);
  const updateData = useCallback((update: (data: T) => T) => {
    setResult(previous => previous?.path === path && previous.data ? {path: previous.path, data: update(previous.data)} : previous);
  }, [path]);
  useFocusEffect(useCallback(() => {
    if (!path) return;
    let active = true;
    const keep = keepNext.current;
    keepNext.current = false;
    if (!keep) setResult(undefined);
    setFetching(true);
    void authorized<T>(path).then(
      data => { if (active) {setResult({ path, data });setFetching(false);} },
      failure => { if (active) {setResult(previous => ({ path, data: keep && previous?.path === path ? previous.data : undefined, error: errorMessage(failure), errorCode: failure instanceof CanvasApiError ? failure.code : undefined }));setFetching(false);} },
    );
    return () => { active = false; };
  }, [path, revision]));
  const current = result?.path === path ? result : undefined;
  return { data: current?.data, error: current?.error, errorCode: current?.errorCode, loading: Boolean(path && !current), refreshing: Boolean(path && fetching && current?.data), reload, updateData };
}
