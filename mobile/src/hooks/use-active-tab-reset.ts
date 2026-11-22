import { useNavigation } from 'expo-router';
import { useEffect } from 'react';

type TabNavigation = {
  isFocused(): boolean;
  addListener(event: 'tabPress', listener: () => void): () => void;
};

/** Switching tabs preserves state. Only pressing the already focused tab resets it. */
export function useActiveTabReset(reset: () => void) {
  const navigation = useNavigation<TabNavigation>();
  useEffect(() => navigation.addListener('tabPress', () => {
    if (navigation.isFocused()) reset();
  }), [navigation, reset]);
}
