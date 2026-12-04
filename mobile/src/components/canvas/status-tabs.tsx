import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useEffect, useRef, type ComponentRef } from 'react';

import { CanvasColors, CanvasType } from '@/constants/theme';

type StatusTabsProps<K extends string> = {
  tabs: readonly { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
};

/** `Nav / Order status tabs` (style guide 7.4): scrolls sideways; active tab has an orange underline. */
export function StatusTabs<K extends string>({ tabs, value, onChange }: StatusTabsProps<K>) {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<string, number>>({});
  const reveal = () => scroll.current?.scrollTo({x: Math.max(0, (positions.current[value] ?? 0) - 16), animated: true});
  useEffect(() => {
    scroll.current?.scrollTo({x: Math.max(0, (positions.current[value] ?? 0) - 16), animated: true});
  }, [value]);
  return (
    <ScrollView
      ref={scroll}
      onContentSizeChange={reveal}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.bar}
      contentContainerStyle={styles.row}
      accessibilityRole="tablist">
      {tabs.map((tab) => {
        const active = tab.key === value;
        return (
          <Pressable
            key={tab.key}
            onLayout={event => {positions.current[tab.key] = event.nativeEvent.layout.x; if (active) reveal();}}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(tab.key)}
            style={[styles.tab, active && styles.tabActive]}>
            <Text style={[CanvasType.bodySmall, active ? styles.textActive : styles.text]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexGrow: 0,
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  row: {
    paddingHorizontal: 8,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: CanvasColors.brandOrange,
  },
  text: {
    color: CanvasColors.textSecondary,
  },
  textActive: {
    color: CanvasColors.textPrimary,
    fontWeight: '500',
  },
});
