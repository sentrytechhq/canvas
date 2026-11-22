import { KeyboardScrollView } from '@/components/canvas/keyboard-layout';
import { useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View, type ScrollViewInstance } from 'react-native';

import { BottomSheet, Button, SelectField } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

import { NO_FILTERS, type Filters, type Shipping } from './filters';
import type { ShopOptions } from './shop-home';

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
  options?: ShopOptions;
  addresses?: {address_id: string; city_municipality: string}[];
  addressId?: string;
  onAddress?: (id: string) => void;
};

/**
 * SCR-B-02 Filter sheet (B2.2, Figma 2513:14018; expanded 2619:15291). Left menu of sections:
 * tapping one scrolls to it and turns it orange with a line on its left. Changes apply only
 * on Apply; X or the scrim closes without changing the list. Reset clears the sheet.
 * Mount it only while open, so each opening starts from the filters in use.
 * Price range, Shipping option, Brand and Shipped from are drawn but not backed by an AC (spec gap 1).
 */
export function FilterSheet({ visible, value, onApply, onClose, options, addresses, addressId, onAddress }: FilterSheetProps) {
  const [draft, setDraft] = useState<Filters>(value);
  const [draftAddress, setDraftAddress] = useState(addressId);
  const [active, setActive] = useState<Section>('price');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const invalidPrice = Boolean((draft.minPrice && !/^\d+(\.\d{1,2})?$/.test(draft.minPrice)) || (draft.maxPrice && !/^\d+(\.\d{1,2})?$/.test(draft.maxPrice)) || (draft.minPrice && draft.maxPrice && Number(draft.minPrice) > Number(draft.maxPrice)));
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
          <Button label="Search" disabled={invalidPrice || (draft.deliversOnly && !draftAddress)} style={styles.flex} onPress={() => {if (draftAddress) onAddress?.(draftAddress); onApply(draft);}} />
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
        <KeyboardScrollView ref={scroll} style={styles.panel} contentContainerStyle={styles.panelContent} nestedScrollEnabled>
          {section(
            'price',
            'Price range',
            <View style={styles.priceRow}>
              <TextInput
                value={draft.minPrice}
                onChangeText={(t) => setDraft((d) => ({ ...d, minPrice: t.replace(/[^0-9.]/g, '') }))}
                placeholder="₱ Min"
                placeholderTextColor={CanvasColors.textPlaceholder}
                keyboardType="number-pad"
                accessibilityLabel="Minimum price"
                style={[CanvasType.bodySmall, styles.priceInput]}
              />
              <Text style={styles.muted}>–</Text>
              <TextInput
                value={draft.maxPrice}
                onChangeText={(t) => setDraft((d) => ({ ...d, maxPrice: t.replace(/[^0-9.]/g, '') }))}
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
                <Pressable
                  key={o.key}
                  accessibilityRole="radio"
                  accessibilityState={{selected: draft.shipping === o.key}}
                  style={[styles.badge, draft.shipping === o.key && styles.badgeSelected]}
                  onPress={() => setDraft((d) => ({ ...d, shipping: d.shipping === o.key ? 'any' : o.key }))}
                ><Text style={[CanvasType.helper, draft.shipping === o.key ? styles.badgeTextSelected : styles.text]}>{o.label}</Text></Pressable>
              ))}
            </View>,
          )}
          {section('category', 'Category', group('categories', options?.categories ?? []))}
          {section(
            'coverage',
            'Delivery coverage',
            <View style={{gap: 12}}><View style={styles.switchRow}>
              <Text style={[CanvasType.bodySmall, styles.text, styles.flex]}>Show only stores that deliver to me</Text>
              <Switch
                value={draft.deliversOnly}
                onValueChange={(v) => setDraft((d) => ({ ...d, deliversOnly: v }))}
                trackColor={{ true: CanvasColors.actionPrimary, false: CanvasColors.borderSubtle }}
                accessibilityLabel="Show only stores that deliver to me"
              />
            </View>{addresses?.length ? <SelectField label="Delivery address" options={addresses.map((item, i) => `${i + 1}. ${item.city_municipality}`)} value={draftAddress ? `${addresses.findIndex(item => item.address_id === draftAddress) + 1}. ${addresses.find(item => item.address_id === draftAddress)?.city_municipality}` : null} onChange={value => {const item = addresses[Number(value.split('.')[0]) - 1]; if (item) setDraftAddress(item.address_id);}} /> : <Text style={styles.muted}>Add a delivery address in Account to check coverage.</Text>}</View>,
          )}
          {section('brand', 'Brand', group('brands', options?.brands.map(brand => brand.name) ?? []))}
          {section('city', 'Shipped from', group('cities', options?.cities ?? []))}
          {invalidPrice ? <Text accessibilityRole="alert">Enter a valid price range; minimum must not exceed maximum.</Text> : null}
        </KeyboardScrollView>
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
    width: 92,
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: CanvasColors.borderSubtle,
    backgroundColor: CanvasColors.bgPrimary,
  },
  badgeSelected: {
    backgroundColor: CanvasColors.textPrimary,
    borderColor: CanvasColors.textPrimary,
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
