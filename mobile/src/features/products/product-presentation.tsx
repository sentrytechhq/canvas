import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/canvas';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { authorized } from '@/utils/canvas-api';

// Original Figma receipt vector used by Feedback / Empty state (2634:15591).
const RECEIPT = require('../../../assets/images/supplier-orders/empty-receipt.svg');
export function ProductEmpty({filtered = false}: {filtered?: boolean}) {
  return <View style={styles.empty}>
    <View style={styles.circle}><Image source={RECEIPT} style={{width: 32, height: 32}} accessibilityLabel="" /></View>
    <Text style={[CanvasType.title, styles.title]}>{filtered ? 'No matching products' : 'No products yet'}</Text>
    <Text style={[CanvasType.bodySmall, styles.message]}>{filtered ? 'Try another category or status.' : 'Add your first product so buyers can find it.'}</Text>
  </View>;
}

/** Resolve owned private uploads through the existing access endpoint. */
export function ProductPhoto({path, label, size = 72, height = size}: {path?: string; label: string; size?: number; height?: number}) {
  const [resolved, setResolved] = useState<{path: string; url: string}>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    if (path) void authorized<{url: string}>('/files/access', 'POST', {path, kind: 'product'})
      .then(value => { if (active) { setResolved({path, url: value.url}); setFailed(false); } })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [path]);
  return <View style={[styles.photo, {width: size, height}]}>
    {path && resolved?.path === path && !failed ? <Image source={{uri: resolved.url}} contentFit="cover" style={{width: size, height}} accessibilityLabel={label} onError={() => setFailed(true)} />
      : <Icon name="photo" color={CanvasColors.textSecondary} />}
  </View>;
}
const styles = StyleSheet.create({
  empty: {alignItems: 'center', paddingVertical: 24, gap: 12},
  circle: {width: 72, height: 72, borderRadius: 36, backgroundColor: '#F0EEEB', alignItems: 'center', justifyContent: 'center'},
  title: {color: CanvasColors.textPrimary, textAlign: 'center', lineHeight: 28},
  message: {color: CanvasColors.textSecondary, textAlign: 'center'},
  photo: {borderRadius: 8, overflow: 'hidden', backgroundColor: CanvasColors.bgPrimary, alignItems: 'center', justifyContent: 'center'},
});
