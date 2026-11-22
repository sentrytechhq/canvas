import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';
import { Button, Card, InfoRow, Screen, TextField } from '@/components/canvas';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage, type AccountRole } from '@/utils/canvas-api';

import { uploadCanvasFile } from '@/utils/canvas-files';

type ReportReason = 'wrong_item' | 'missing_item' | 'damaged_item' | 'defective_item' | 'not_received';
const reasons: Record<ReportReason, string> = {
  wrong_item: 'Wrong item', missing_item: 'Missing item', damaged_item: 'Damaged item',
  defective_item: 'Defective item', not_received: 'Order not received',
};
type ReportOrder = {allowedReportReasons: ReportReason[]; items: {order_item_id: string; product_name: string}[]};
type Report = { report_id: string; reason: string; status: string; description?: string; preferred_remedy?: string; photo_paths?: string[] };

function ReportCard({ report, role }: {report: Report; role: AccountRole}) {
  const [photo, setPhoto] = useState<string>();
  const [failure, setFailure] = useState<string>();
  const [loading, setLoading] = useState(false);
  async function open(path: string) {
    if (loading) return;
    setLoading(true);
    setPhoto(undefined);
    setFailure(undefined);
    try {
      const {url} = await authorized<{url: string}>('/' + role + '/problem-reports/' + report.report_id + '/photos/access', 'POST', {path});
      setPhoto(url);
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }
  return <Card title={report.reason.replaceAll('_', ' ')}>
    <InfoRow label="Status" value={report.status} />
    {report.description ? <Text>{report.description}</Text> : null}
    {report.preferred_remedy ? <InfoRow label="Requested remedy" value={report.preferred_remedy} /> : null}
    {report.photo_paths?.map((path, index) => <Button key={path} label={`View photo ${index + 1}`} disabled={loading} onPress={() => void open(path)} />)}
    {photo ? <Image source={photo} cachePolicy="none" style={{width: '100%', height: 220}} contentFit="contain" /> : null}
    {failure ? <Text accessibilityRole="alert">{failure}</Text> : null}
  </Card>;
}

export function LiveOrderReports({role}: {role: AccountRole}) {
  const {orderId} = useLocalSearchParams<{orderId: string}>();
  const endpoint = orderId ? '/' + role + '/orders/' + encodeURIComponent(orderId) + '/problem-reports' : null;
  const {data, loading, error, reload} = useCanvasData<{items: Report[]}>(endpoint);
  const order = useCanvasData<ReportOrder>(role === 'buyer' && orderId ? '/buyer/orders/' + encodeURIComponent(orderId) : null);
  return <Screen title="Order reports" onBack={() => router.back()}>
    {loading ? <Text>Loading reports…</Text> : error ? <><Text accessibilityRole="alert">{error}</Text><Button label="Retry" onPress={reload} /></> : null}
    {order.error ? <Text accessibilityRole="alert">{order.error}</Text> : null}
    {role === 'buyer' && endpoint && order.data && order.data.allowedReportReasons.length > 0
      ? <ReportForm endpoint={endpoint} order={order.data} onSubmitted={() => {reload(); order.reload();}} /> : null}
    {data?.items.length === 0 ? <Text>No reports for this order.</Text> : null}
    {data?.items.map(report => <ReportCard key={report.report_id} report={report} role={role} />)}
  </Screen>;
}


function ReportForm({endpoint, order, onSubmitted}: {endpoint: string; order: ReportOrder; onSubmitted: () => void}) {
  const [reason, setReason] = useState<ReportReason>();
  const [selected, setSelected] = useState<string[]>([]);
  const [photos, setPhotos] = useState<{name: string; path: string}[]>([]);
  const [description, setDescription] = useState('');
  const [noPhotoReason, setNoPhotoReason] = useState('');
  const [remedy, setRemedy] = useState<'replace' | 'refund'>();
  const [feedback, setFeedback] = useState<string>();
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const pending = useRef<{body: string; key: string} | undefined>(undefined);
  const requiresExplanation = reason && ['wrong_item', 'damaged_item', 'defective_item'].includes(reason);

  async function submit() {
    if (!reason || running.current) return;
    const body = {
      reason, photoPaths: photos.map(photo => photo.path), orderItemIds: reason === 'not_received' ? [] : selected,
      ...(description.trim() ? {description: description.trim()} : {}),
      ...(requiresExplanation && photos.length === 0 ? {noPhotoReason: noPhotoReason.trim()} : {}),
      ...(remedy ? {preferredRemedy: remedy} : {}),
    };
    const serialized = JSON.stringify(body);
    if (pending.current && pending.current.body !== serialized) {
      setFeedback('Retry the previous report with the same values to confirm its outcome.');
      return;
    }
    const key = pending.current?.key ?? ('report-' + Date.now() + '-' + Math.random().toString(36).slice(2));
    pending.current = {body: serialized, key};
    setFeedback(undefined);
    running.current = true;
    setBusy(true);
    try {
      const result = await authorized<{report_id?: string; actionApplied?: boolean}>(endpoint, 'POST', body, {'Idempotency-Key': key});
      pending.current = undefined;
      if (result.actionApplied === false || !result.report_id) {
        setFeedback('The report could not be submitted. The order status has changed.');
        onSubmitted();
        return;
      }
      setReason(undefined);
      setSelected([]);
      setDescription('');
      setPhotos([]);
      setNoPhotoReason('');
      setRemedy(undefined);
      onSubmitted();
    } catch (error) {
      if (error instanceof Error && 'status' in error && Number(error.status) >= 400 && Number(error.status) < 500) pending.current = undefined;
      setFeedback(errorMessage(error));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  async function attach() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setFeedback(undefined);
    try {
      const photo = await uploadCanvasFile('report');
      if (photo) setPhotos(previous => [...previous, photo]);
    } catch (error) {
      setFeedback(errorMessage(error));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return <Card title="Submit a problem report">
    {order.allowedReportReasons.map(value =>
      <Button key={value} label={(reason === value ? 'Selected · ' : '') + reasons[value]} onPress={() => setReason(value)} disabled={busy} />)}
    {reason && reason !== 'not_received' ? order.items?.map(item => <Button key={item.order_item_id}
      label={(selected.includes(item.order_item_id) ? 'Selected · ' : '') + item.product_name}
      onPress={() => setSelected(previous => previous.includes(item.order_item_id) ? previous.filter(id => id !== item.order_item_id) : [...previous, item.order_item_id])} disabled={busy} />) : null}
    {reason ? <>
      <TextField label="Description (optional)" value={description} onChangeText={setDescription} disabled={busy} />
      {photos.map(photo => <Button key={photo.path} type="secondary" label={'Remove ' + photo.name} disabled={busy} onPress={() => setPhotos(previous => previous.filter(item => item !== photo))} />)}
      <Button label="Attach a photo" disabled={busy || photos.length >= 3} onPress={() => void attach()} />
      {requiresExplanation && photos.length === 0 ? <TextField label="Why a photo is unavailable" value={noPhotoReason} onChangeText={setNoPhotoReason} disabled={busy} /> : null}
      {(['replace', 'refund'] as const).map(value => <Button key={value} label={(remedy === value ? 'Selected · ' : '') + (value === 'replace' ? 'Request replacement' : 'Request refund')}
        onPress={() => setRemedy(remedy === value ? undefined : value)} disabled={busy} />)}
      <Button label="Submit report" disabled={busy || (reason !== 'not_received' && selected.length === 0) || (requiresExplanation && photos.length === 0 && !noPhotoReason.trim())}
        onPress={() => void submit()} />
    </> : null}
    {feedback ? <Text accessibilityRole="alert">{feedback}</Text> : null}
  </Card>;
}

export function LiveReportsList({role, onBack}: {role: AccountRole; onBack?: () => void}) {
  const {data, loading, error, reload} = useCanvasData<{items: Report[]}>('/' + role + '/reports');
  return <Screen title="Problem reports" onBack={onBack ?? (() => router.back())}>
    {loading ? <Text>Loading reports.</Text> : error ? <><Text accessibilityRole="alert">{error}</Text><Button label="Retry" onPress={reload} /></> : null}
    {data?.items.length === 0 ? <Text>No saved problem reports.</Text> : null}
    {data?.items.map(report => <ReportCard key={report.report_id} report={report} role={role} />)}
  </Screen>;
}
