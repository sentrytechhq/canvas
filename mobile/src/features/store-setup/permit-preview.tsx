import {useEffect, useMemo, useState} from 'react';
import {Image} from 'expo-image';
import {ActivityIndicator, Modal, Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';
import {Button, FieldError, Icon} from '@/components/canvas';
import {CanvasColors, CanvasRadius, CanvasType} from '@/constants/theme';
import {permitPdfHtml} from './permit-pdf-html';

export function PermitPreview({url, pdf, onClose, onRetry}: {url: string; pdf: boolean; onClose: () => void; onRetry: () => void}) {
  const insets = useSafeAreaInsets();
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const html = useMemo(() => pdf ? permitPdfHtml(url) : '', [pdf, url]);
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {setLoading(false); setFailed(true);}, 30000);
    return () => clearTimeout(timer);
  }, [loading]);
  return <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
    <View style={[styles.scrim, {paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20}]}>
      <View style={styles.popup} accessibilityViewIsModal>
        <View style={styles.header}>
          <Text style={[CanvasType.sectionTitle, styles.title]} accessibilityRole="header">Saved business permit</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Close permit preview" onPress={onClose} hitSlop={8} style={styles.close}><Icon name="close" size={20} /></Pressable>
        </View>
        {loading && !failed ? <View style={styles.loading}><ActivityIndicator color={CanvasColors.actionPrimary} /><Text style={[CanvasType.helper, styles.title]}>Loading permit...</Text></View> : null}
        {failed ? <View style={styles.error}><FieldError message="Could not display this permit. Retry to load the saved file again." /><Button label="Retry permit preview" type="secondary" onPress={onRetry} /></View>
          : pdf ? Platform.OS === 'web'
            ? <iframe title="Saved business permit" srcDoc={html} sandbox="allow-scripts allow-same-origin" style={{flex: 1, width: '100%', border: 0}} onLoad={() => setLoading(false)} />
            : <WebView source={{html}} originWhitelist={['*']} style={styles.document} javaScriptEnabled domStorageEnabled={false} setSupportMultipleWindows={false}
                allowFileAccess={false} mixedContentMode="never" onShouldStartLoadWithRequest={request => request.url === 'about:blank'}
                onMessage={event => {if(event.nativeEvent.data === 'ready') setLoading(false); if(event.nativeEvent.data === 'error') {setLoading(false); setFailed(true);}}}
                onError={() => {setLoading(false); setFailed(true);}} />
          : <Image source={{uri: url}} style={styles.document} contentFit="contain" accessibilityLabel="Saved business permit" onLoad={() => setLoading(false)} onError={() => {setLoading(false); setFailed(true);}} />}
      </View>
    </View>
  </Modal>;
}
const styles = StyleSheet.create({
  scrim: {flex: 1, backgroundColor: CanvasColors.scrim, paddingHorizontal: 16, justifyContent: 'center'},
  popup: {height: '90%', backgroundColor: CanvasColors.surfaceDefault, borderRadius: CanvasRadius.sheet, overflow: 'hidden'},
  header: {flexDirection: 'row', alignItems: 'center', padding: 12, gap: 8, borderBottomWidth: 1, borderBottomColor: CanvasColors.borderSubtle},
  title: {color: CanvasColors.textPrimary, flexShrink: 1},
  close: {marginLeft: 'auto', width: 40, height: 40, alignItems: 'center', justifyContent: 'center'},
  document: {flex: 1, backgroundColor: CanvasColors.bgPrimary},
  loading: {padding: 12, flexDirection: 'row', justifyContent: 'center', gap: 8},
  error: {padding: 16, gap: 12},
});
