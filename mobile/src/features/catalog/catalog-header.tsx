import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/canvas';
import { CanvasColors, CanvasRadius, CanvasType } from '@/constants/theme';
import { BellButton } from '@/features/notifications';

type CatalogHeaderProps = {
  query: string;
  onChangeQuery: (text: string) => void;
  onSubmit: () => void;
  unread: number;
};

/** `Nav / Top bar` Main with search: search field and the notifications bell (SCR-B-02). */
export function CatalogHeader({ query, onChangeQuery, onSubmit, unread }: CatalogHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 8 }]}>
      <StatusBar style="dark" />
      <View style={styles.search}>
        <Icon name="search" size={20} color={CanvasColors.textSecondary} />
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
      <BellButton role="buyer" unread={unread} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: CanvasColors.surfaceDefault,
    borderBottomWidth: 1,
    borderBottomColor: CanvasColors.borderSubtle,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: CanvasRadius.field,
    borderWidth: 1,
    borderColor: CanvasColors.borderControl,
    backgroundColor: CanvasColors.surfaceDefault,
  },
  input: {
    flex: 1,
    color: CanvasColors.textPrimary,
    paddingVertical: 0,
  },
});
