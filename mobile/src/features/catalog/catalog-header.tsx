import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/canvas';
import { ShopIcon } from './shop-assets';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';

type CatalogHeaderProps = {
  query: string;
  onChangeQuery: (text: string) => void;
  onSubmit: () => void;
  unread: number;
  chips: readonly string[];
  chip: string;
  onChip: (name: string) => void;
  filterCount: number;
  onFilter?: () => void;
  onSort?: () => void;
  transparent?: boolean;
};

/**
 * Orange Shop header as drawn on the Shop tab picture (16.11.2026): white search field and a
 * white bell, then the category chip row (selected chip white, others light orange) with a
 * filter button on the right. The orange carries on behind the sample ad in CatalogScreen.
 */
export function CatalogHeader({
  query,
  onChangeQuery,
  onSubmit,
  unread,
  chips,
  chip,
  onChip,
  filterCount,
  onFilter,
  onSort,
  transparent,
}: CatalogHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }, transparent && {backgroundColor: 'transparent'}]}>
      <StatusBar style="light" />
      <View style={styles.searchRow}>
        <View style={styles.search}>
          <ShopIcon name="search" size={20} />
          <TextInput
            value={query}
            onChangeText={onChangeQuery}
            onSubmitEditing={onSubmit}
            returnKeyType="search"
            placeholder="Search products or suppliers"
            placeholderTextColor={CanvasColors.textPlaceholder}
            accessibilityLabel="Search products or suppliers"
            style={[CanvasType.bodySmall, styles.input]}
          />
          {query ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={8} onPress={() => onChangeQuery('')}>
              <Icon name="close" size={18} color={CanvasColors.textSecondary} />
            </Pressable>
          ) : null}
        </View>
        {onSort ? <Pressable accessibilityRole="button" accessibilityLabel="Sort products" hitSlop={12} onPress={onSort}><ShopIcon name="sort" /></Pressable> : <Pressable accessibilityRole="button" accessibilityLabel={`Notifications, ${unread} unread`} hitSlop={12} onPress={() => router.push({pathname: '/notifications', params: {role: 'buyer'}})}><ShopIcon name="bell" />{unread > 0 ? <View style={styles.filterBadge}><Text style={styles.filterBadgeText}>{unread}</Text></View> : null}</Pressable>}
      </View>

      <View style={styles.chipLine}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow} style={styles.flex}>
          {chips.map((name) => {
            const selected = name === chip;
            return (
              <Pressable
                key={name}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => onChip(name)}
                style={[styles.chip, selected && styles.chipSelected]}>
                <Text style={[CanvasType.label, selected ? styles.chipTextSelected : styles.chipText]}>{name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
        {onFilter ? <Pressable
          accessibilityRole="button"
          accessibilityLabel={filterCount ? `Filters, ${filterCount} on` : 'Filters'}
          hitSlop={8}
          onPress={onFilter}
          style={styles.filter}>
          <ShopIcon name="filter" />
          {filterCount ? (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{filterCount}</Text>
            </View>
          ) : null}
        </Pressable> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 12,
    paddingBottom: 12,
    backgroundColor: CanvasColors.logoOrange,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: CanvasRadius.field,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  input: {
    flex: 1,
    color: CanvasColors.textPrimary,
    paddingVertical: 0,
  },
  chipLine: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
    gap: 8,
  },
  flex: {
    flex: 1,
  },
  chipRow: {
    gap: 8,
    paddingLeft: 16,
    paddingRight: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: CanvasRadius.button,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  chipSelected: {
    backgroundColor: CanvasColors.surfaceDefault,
  },
  chipText: {
    color: CanvasColors.actionOnPrimary,
  },
  chipTextSelected: {
    color: CanvasColors.actionPrimary,
  },
  filter: {
    width: 32,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: CanvasColors.buttonPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeText: {
    color: CanvasColors.actionOnPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
});
