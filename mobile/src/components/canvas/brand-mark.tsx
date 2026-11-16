import { StyleSheet, Text, View } from 'react-native';

import { CanvasColors } from '@/constants/theme';

/**
 * Stand-in for the Canvas combination mark (basket icon + "Canvas" in Fugaz One).
 * The logo files are not exported from Figma yet, so it is drawn with text.
 */
export function BrandMark() {
  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="Canvas">
      <View style={styles.icon}>
        <Text style={styles.iconText}>C</Text>
      </View>
      <Text style={styles.word}>Canvas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
  },
  icon: {
    width: 36,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: CanvasColors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: CanvasColors.actionOnPrimary,
    fontSize: 20,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  word: {
    color: CanvasColors.brandOrange,
    fontSize: 22,
    fontWeight: '800',
    fontStyle: 'italic',
  },
});
