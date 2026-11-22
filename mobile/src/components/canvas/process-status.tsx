import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { CanvasColors, CanvasType } from '@/constants/theme';

export function ProcessStatus({message}: {message: string}) {
  return <View accessibilityLiveRegion="polite" accessibilityState={{busy: true}} style={styles.row}>
    <ActivityIndicator size="small" color={CanvasColors.brandOrange} /><Text style={styles.text}>{message}</Text>
  </View>;
}
const styles = StyleSheet.create({row: {flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8}, text: {...CanvasType.helper, color: CanvasColors.textSecondary, flex: 1}});
