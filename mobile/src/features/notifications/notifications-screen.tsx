import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Banner, Button, EmptyState, Icon, Screen } from '@/components/canvas';
import { ProcessStatus } from '@/components/canvas/process-status';
import { CanvasColors, CanvasType } from '@/constants/theme';
import { authorized, errorMessage, getSession } from '@/utils/canvas-api';
import { useNotificationPolling } from './use-notifications';
import { refreshNotifications } from './notification-events';

type Notice = {notification_id:string; message:string; created_at:string; read_at:string|null; order_id:string|null};
type Page = {items:Notice[]; unreadCount:number; nextCursor:string|null; snapshot:string};
function merge(newer: Notice[], older: Notice[]) {
  const all = new Map(older.map(value => [value.notification_id,value]));
  for (const value of newer) all.set(value.notification_id,value);
  return [...all.values()].sort((a,b) => b.created_at.localeCompare(a.created_at) || b.notification_id.localeCompare(a.notification_id));
}
function friendlyMessage(message:string) {
  const match = /^Order (.+): ([a-z_]+)$/.exec(message);
  return match ? 'Order ' + match[1] + ': ' + match[2].replaceAll('_',' ') + '.' : message;
}
export function NotificationsScreen() {
  const [notices,setNotices] = useState<Notice[]>();
  const [error,setError] = useState<string>();
  const [busy,setBusy] = useState(false), [loadingMore,setLoadingMore] = useState(false), [refreshing,setRefreshing] = useState(false);
  const [unread,setUnread] = useState(0), [hasMore,setHasMore] = useState(false);
  const items = useRef<Notice[] | undefined>(undefined);
  const tail = useRef<{cursor:string|null; snapshot:string} | undefined>(undefined);
  const owner = useRef<string | undefined>(undefined);
  const mutation = useRef(false), generation = useRef(0), moreRunning = useRef(false);
  const load = useCallback(async (isCurrent:()=>boolean) => {
    if (mutation.current || moreRunning.current) return;
    const version = generation.current;
    try {
      const user = await getSession();
      if (!user) throw new Error('Sign in required.');
      if (owner.current !== user.accessToken) {items.current = undefined;tail.current = undefined;owner.current = user.accessToken;if (isCurrent()) {setNotices(undefined);setUnread(0);}}
      if (isCurrent()) setRefreshing(true);
      const page = await authorized<Page>('/'+user.role+'/notifications');
      if (!isCurrent() || version !== generation.current) return;
      if (!tail.current || !tail.current.cursor) tail.current = {cursor:page.nextCursor,snapshot:page.snapshot};
      items.current = merge(page.items,items.current ?? []);
      setNotices(items.current);setUnread(page.unreadCount);setHasMore(Boolean(tail.current.cursor));setError(undefined);
    } catch (failure) {if (isCurrent() && version === generation.current) setError(errorMessage(failure));}
    finally {if (isCurrent()) setRefreshing(false);}
  },[]);
  useNotificationPolling(load);

  async function more() {
    if (moreRunning.current || mutation.current || !tail.current?.cursor) return;
    moreRunning.current = true;generation.current++;setLoadingMore(true);
    const version = generation.current;
    try {
      const user = await getSession();if (!user) throw new Error('Sign in required.');
      const query = new URLSearchParams({cursor:tail.current.cursor,snapshot:tail.current.snapshot});
      const page = await authorized<Page>('/'+user.role+'/notifications?'+query);
      if (version !== generation.current) return;
      items.current = merge(page.items,items.current ?? []);tail.current = {cursor:page.nextCursor,snapshot:page.snapshot};
      setNotices(items.current);setHasMore(Boolean(page.nextCursor));setUnread(page.unreadCount);setError(undefined);
    } catch (failure) {setError(errorMessage(failure));}
    finally {moreRunning.current = false;setLoadingMore(false);}
  }
  async function mark(open?:Notice) {
    if (mutation.current || moreRunning.current) return;
    mutation.current = true;generation.current++;setBusy(true);setError(undefined);
    try {
      const user = await getSession();if (!user) throw new Error('Sign in required.');
      let readAt = new Date().toISOString();
      if (!open) await authorized('/'+user.role+'/notifications/read-all','PATCH');
      else if (!open.read_at) {const saved = await authorized<{read_at:string}>('/'+user.role+'/notifications/'+open.notification_id+'/read','PATCH');readAt = saved.read_at;}
      items.current = items.current?.map(item => !open || item.notification_id === open.notification_id ? {...item,read_at:item.read_at ?? readAt} : item);
      setNotices(items.current);setUnread(value => open ? Math.max(0,value-(open.read_at ? 0 : 1)) : 0);
      if (open?.order_id) router.push(user.role === 'buyer' ? {pathname:'/order/[orderId]',params:{orderId:open.order_id}} : {pathname:'/seller-order/[orderId]',params:{orderId:open.order_id}});
    } catch (failure) {setError(errorMessage(failure));}
    finally {mutation.current = false;setBusy(false);refreshNotifications();}
  }
  return <Screen title="Notifications" onBack={()=>router.back()}>
    {error ? <Banner tone="error" title={error}><Button type="secondary" label="Retry" disabled={busy || loadingMore} onPress={refreshNotifications} /></Banner> : null}
    {!notices && !error ? <ProcessStatus message="Loading notifications…" /> : null}
    {notices ? <View style={styles.headerRow}><Text style={[CanvasType.bodySmall,styles.muted]}>Newest first</Text>
      <Pressable accessibilityRole="button" accessibilityState={{disabled:!unread || busy,busy}} disabled={!unread || busy || loadingMore} onPress={()=>void mark()} hitSlop={8}>
        <Text style={[CanvasType.label,styles.markAll,(!unread || busy) && styles.muted]}>{busy ? 'Updating…' : 'Mark all as read'}</Text>
      </Pressable></View> : null}
    {busy || loadingMore || (refreshing && notices) ? <ProcessStatus message={busy ? 'Saving read status…' : loadingMore ? 'Loading older notifications…' : 'Updating notifications…'} /> : null}
    {notices?.length === 0 ? <EmptyState icon="notifications" title="No notifications yet" message="Updates about your orders will show here." /> : null}
    {notices?.length ? <View style={styles.list}>{notices.map((notice,index)=><Pressable key={notice.notification_id} accessibilityRole="button" accessibilityLabel={(notice.read_at ? '' : 'Unread. ')+friendlyMessage(notice.message)} disabled={busy || loadingMore}
      onPress={()=>void mark(notice)} style={({pressed})=>[styles.row,index>0 && styles.divider,!notice.read_at && styles.unread,pressed && styles.pressed]}>
      <View style={styles.icon}><Icon name="notifications" size={18} color={CanvasColors.statusInfoText} /></View>
      <View style={styles.body}><Text style={[CanvasType.bodySmall,styles.text]}>{friendlyMessage(notice.message)}</Text><Text style={[CanvasType.helper,styles.muted]}>{new Date(notice.created_at).toLocaleString()}</Text></View>
      {!notice.read_at ? <View style={styles.dot} /> : null}
    </Pressable>)}</View> : null}
    {hasMore ? <Button type="secondary" label="Load older notifications" loading={loadingMore} disabled={busy} onPress={()=>void more()} /> : null}
  </Screen>;
}
const styles = StyleSheet.create({headerRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:12},muted:{color:CanvasColors.textSecondary},markAll:{color:CanvasColors.textPrimary},list:{backgroundColor:CanvasColors.surfaceDefault,borderRadius:8,borderWidth:1,borderColor:CanvasColors.borderSubtle,overflow:'hidden'},row:{flexDirection:'row',alignItems:'flex-start',gap:12,padding:16},divider:{borderTopWidth:1,borderTopColor:CanvasColors.borderSubtle},unread:{backgroundColor:'#FFF3EA'},pressed:{opacity:0.7},icon:{width:32,height:32,borderRadius:16,backgroundColor:CanvasColors.statusInfoBg,alignItems:'center',justifyContent:'center'},body:{flex:1,gap:4},text:{color:CanvasColors.textPrimary},dot:{width:8,height:8,borderRadius:4,marginTop:6,backgroundColor:CanvasColors.statusInfoBorder}});
