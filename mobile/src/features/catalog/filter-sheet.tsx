import { useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View, type ScrollViewInstance } from 'react-native';

import { BottomSheet, Button, RadioCard } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { FILTER_BRANDS, FILTER_CATEGORIES, FILTER_CITIES, NO_FILTERS, type Filters, type Shipping } from './filters';

type Section = 'price' | 'shipping' | 'category' | 'coverage' | 'brand' | 'city';

const SECTIONS: { key: Section; label: string }[] = [
  { key: 'price', label: 'Price range' },
  { key: 'shipping', label: 'Shipping option' },
  { key: 'category', label: 'Category' },
  { key: 'coverage', label: 'Delivery coverage' },
  { key: 'brand', label: 'Brand' },
  { key: 'city', label: 'Shipped from' },
];

const SHIPPING: { key: Shipping; label: string }[] = [
  { key: 'pickup', label: 'Pick up only' },
  { key: 'delivery', label: 'Delivery only' },
  { key: 'both', label: 'Both' },
];

type FilterSheetProps = {
  visible: boolean;
  value: Filters;
  onApply: (next: Filters) => void;
  onClose: () => void;
};

/**
 * SCR-B-02 Filter sheet (B2.2, Figma 2513:14018; expanded 2619:15291). Left menu of sections:
 * tapping one scrolls to it and turns it orange with a line on its left. Changes apply only
 * on Apply; X or the scrim closes without changing the list. Reset clears the sheet.
 * Mount it only while open, so each opening starts from the filters in use.
 * Price range, Shipping option, Brand and Shipped from are drawn but not backed by an AC (spec gap 1).
 */
export function FilterSheet({ visible, value, onApply, onClose }: FilterSheetProps) {
  const [draft, setDraft] = useState<Filters>(value);
  const [active, setActive] = useState<Section>('price');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const scroll = useRef<ScrollViewInstance>(null);
  const offsets = useRef<Partial<Record<Section, number>>>({});

  const toggle = (key: 'categories' | 'brands' | 'cities', item: string) =>
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(item) ? d[key].filter((x) => x !== item) : [...d[key], item],
    }));

  const jump = (key: Section) => {
    setActive(key);
    scroll.current?.scrollTo({ y: offsets.current[key] ?? 0, animated: true });
  };

  const group = (key: 'categories' | 'brands' | 'cities', items: string[]) => {
    const open = expanded[key];
    const shown = open ? items : items.slice(0, 4);
    return (
      <>
        <View style={styles.badges}>
          {shown.map((item) => {
            const selected = draft[key].includes(item);
            return (
              <Pressable
                key={item}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                onPress={() => toggle(key, item)}
                style={[styles.badge, selected && styles.badgeSelected]}>
                <Text style={[CanvasType.helper, selected ? styles.badgeTextSelected : styles.text]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
        {items.length > 4 ? (
          <Text
            accessibilityRole="button"
            onPress={() => setExpanded((e) => ({ ...e, [key]: !open }))}
            style={[CanvasType.label, styles.link]}>
            {open ? 'Show less' : 'Show more'}
          </Text>
        ) : null}
      </>
    );
  };

  const section = (key: Section, title: string, body: ReactNode) => (
    <View
      key={key}
      style={styles.section}
      onLayout={(e) => {
        offsets.current[key] = e.nativeEvent.layout.y;
      }}>
      <Text style={[CanvasType.sectionTitle, styles.text]} accessibilityRole="header">
        {title}
      </Text>
      {body}
    </View>
  );

  return (
    <BottomSheet
      visible={visible}
      title="Filters"
      onClose={onClose}
      footer={
        <View style={styles.footer}>
          <Button label="Reset" type="secondary" style={styles.flex} onPress={() => setDraft(NO_FILTERS)} />
          <Button label="Apply" style={styles.flex} onPress={() => onApply(draft)} />
        </View>
      }>
      <View style={styles.body}>
        <View style={styles.menu}>
          {SECTIONS.map((s) => {
            const selected = s.key === active;
            return (
              <Pressable
                key={s.key}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => jump(s.key)}
                style={[styles.menuItem, selected && styles.menuItemActive]}>
                <Text style={[CanvasType.helper, selected ? styles.menuTextActive : styles.muted]}>{s.label}</Text>
              </Pressable>
            );
          })}
        </View>
        <ScrollView ref={scroll} style={styles.panel} contentContainerStyle={styles.panelContent} nestedScrollEnabled>
          {section(
            'price',
            'Price range',
            <View style={styles.priceRow}>
              <TextInput
                value={draft.minPrice}
                onChangeText={(t) => setDraft((d) => ({ ...d, minPrice: t.replace(/[^0-9]/g, '') }))}
                placeholder="₱ Min"
                placeholderTextColor={CanvasColors.textPlaceholder}
                keyboardType="number-pad"
                accessibilityLabel="Minimum price"
                style={[CanvasType.bodySmall, styles.priceInput]}
              />
              <Text style={styles.muted}>–</Text>
              <TextInput
                value={draft.maxPrice}
                onChangeText={(t) => setDraft((d) => ({ ...d, maxPrice: t.replace(/[^0-9]/g, '') }))}
                placeholder="₱ Max"
                placeholderTextColor={CanvasColors.textPlaceholder}
                keyboardType="number-pad"
                accessibilityLabel="Maximum price"
                style={[CanvasType.bodySmall, styles.priceInput]}
              />
            </View>,
          )}
          {section(
            'shipping',
            'Shipping option',
            <View style={styles.radios}>
              {SHIPPING.map((o) => (
                <RadioCard
                  key={o.key}
                  label={o.label}
                  selected={draft.shipping === o.key}
                  onPress={() => setDraft((d) => ({ ...d, shipping: d.shipping === o.key ? 'any' : o.key }))}
                />
              ))}
            </View>,
          )}
          {section('category', 'Category', group('categories', FILTER_CATEGORIES))}
          {section(
            'coverage',
            'Delivery coverage',
            <View style={styles.switchRow}>
              <Text style={[CanvasType.bodySmall, styles.text, styles.flex]}>Show only stores that deliver to me</Text>
              <Switch
                value={draft.deliversOnly}
                onValueChange={(v) => setDraft((d) => ({ ...d, deliversOnly: v }))}
                trackColor={{ true: CanvasColors.actionPrimary, false: CanvasColors.borderSubtle }}
                accessibilityLabel="Show only stores that deliver to me"
              />
            </View>,
          )}
          {section('brand', 'Brand', group('brands', FILTER_BRANDS))}
          {section('city', 'Shipped from', group('cities', FILTER_CITIES))}
        </ScrollView>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  body: {
    flexDirection: 'row',
    gap: 12,
    height: 440,
  },
  menu: {
    width: 104,
    gap: 4,
  },
  menuItem: {
    paddingVertical: 8,
    paddingLeft: 8,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  menuItemActive: {
    borderLeftColor: CanvasColors.brandOrange,
  },
  menuTextActive: {
    color: CanvasColors.actionPrimary,
    fontWeight: '500',
  },
  panel: {
    flex: 1,
  },
  panelContent: {
    gap: 20,
    paddingBottom: 120,
  },
  section: {
    gap: 8,
  },
  text: {
    color: CanvasColors.textPrimary,
  },
  muted: {
    color: CanvasColors.textSecondary,
  },
  link: {
    color: CanvasColors.textLink,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priceInput: {
    flex: 1,
    minWidth: 0,
    width: 0,
    height: 40,
    paddingHorizontal: 10,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    color: CanvasColors.textPrimary,
  },
  radios: {
    gap: 8,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.bgPrimary,
  },
  badgeSelected: {
    backgroundColor: CanvasColors.actionPrimary,
    borderColor: CanvasColors.actionPrimary,
  },
  badgeTextSelected: {
    color: CanvasColors.actionOnPrimary,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footer: {
    flexDirection: 'row',
    gap: 8,
  },
  flex: {
    flex: 1,
  },
});
