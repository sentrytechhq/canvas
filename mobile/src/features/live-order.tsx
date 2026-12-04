import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Text } from 'react-native';

import { ActionBar, BottomSheet, Button, Card, EmptyState, InfoRow, OrderCard, Screen, SkeletonCard, StatusTabs, TextField } from '@/components/canvas';
import { useCanvasData } from '@/hooks/use-canvas-data';
import { authorized, errorMessage, type AccountRole } from '@/utils/canvas-api';
import { formatPeso } from '@/utils/format';
import { ProcessStatus } from '@/components/canvas/process-status';
import { orderProcessDestination } from '@/utils/process-destination';
import { cashComputation, moneyCents, showMoney } from '@/utils/order-computation';
import { OrderItemsBreakdown, OrderPaymentBreakdown } from './order-computation';

import { SUPPLIER_ORDER_TABS, SupplierOrderEmpty, SupplierOrderRows, SupplierOrderSummary, type SupplierOrderTab } from './supplier-orders/live-presentation';
import { SupplierOrderNavigation } from './supplier-orders/navigation-icon';

export type Order = {
  order_id: string; order_number: string; store_name: string; order_status: string;
  total_amount: string; payment_status: string; fulfillment_method: string;
  subtotal?: string; delivery_fee?: string;
  cash_collection?: {cash_received:string;change_given:string;collected_at:string}|null;
  allowedActions: string[]; deadline: { at: string } | null;
  placed_at?: string; recipient_name?: string; recipient_mobile?: string; delivery_address_copy?: string;
  items?: { order_item_id: string; product_name: string; quantity: number; price_per_pack?:string; line_total: string; unit?: string }[];
};

function label(value: string) {
  return value.replace(/[_-]/g, ' ').replace(/^./, char => char.toUpperCase());
}

export function LiveOrderList({ role, topAction }: { role: AccountRole; topAction?: React.ReactNode }) {
  const params = useLocalSearchParams<{status?: string; refresh?: string; notice?: string}>();
  const initialTab = SUPPLIER_ORDER_TABS.find(tab => tab.key === params.status)?.key ?? 'awaiting_acceptance';
  return <OrderListContents key={role + ':' + (params.refresh ?? '') + ':' + initialTab} role={role} topAction={topAction} initialTab={initialTab} notice={params.notice} />;
}

function OrderListContents({role, topAction, initialTab, notice}: {role: AccountRole; topAction?: React.ReactNode; initialTab: SupplierOrderTab; notice?: string}) {
  const [history, setHistory] = useState(false);
  const [supplierTab, setSupplierTab] = useState<SupplierOrderTab>(initialTab);
  const [cursors, setCursors] = useState<string[]>([]);
  const cursor = cursors.at(-1);
  const supplier = role === 'supplier';
  const path = '/' + role + '/orders?limit=30&history=' + (supplier ? supplierTab === 'history' : history)
    + (supplier && supplierTab !== 'all' && supplierTab !== 'history' ? '&status=' + supplierTab : '');
  const { data, error, loading, reload } = useCanvasData<{items: Order[]; nextCursor: string | null}>(
    cursor ? path + '&cursor=' + encodeURIComponent(cursor) : path,
  );
  return (
    <Screen title={role === 'buyer' ? 'My orders' : 'Orders'} topAction={supplier ? topAction : undefined}
      header={supplier ? <StatusTabs tabs={SUPPLIER_ORDER_TABS} value={supplierTab} onChange={value => { setCursors([]); setSupplierTab(value); }} /> : topAction}>
      {notice ? <Text accessibilityRole="alert">{notice}</Text> : null}
      {loading ? <ProcessStatus message={notice ? 'Updating orders…' : 'Loading orders…'} /> : null}
      {!supplier ? <Button type="secondary" label={history ? 'Show all orders' : 'Show previous orders'} onPress={() => {
        setCursors([]);
        setHistory(!history);
      }} /> : null}
      {loading ? (supplier ? <><SkeletonCard /><SkeletonCard /><SkeletonCard /></> : <Text>Loading orders…</Text>) : error ? <><Text accessibilityRole="alert">{error}</Text><Button label="Retry" onPress={reload} /></> :
        data?.items.length ? supplier ? <SupplierOrderRows orders={data.items} onOpen={order => router.push({pathname: '/seller-order/[orderId]', params: {orderId: order.order_id}})} /> : data.items.map(order => (
          <OrderCard key={order.order_id} layout="totals" title={order.store_name} subtitle={order.order_number}
            amount={formatPeso(Number(order.total_amount))}
            status={{label: label(order.order_status), tone: 'neutral'}}
            payment={{label: label(order.payment_status), tone: order.payment_status === 'paid' ? 'success' : 'neutral'}}
            onPress={() => router.push(role === 'buyer'
              ? {pathname: '/order/[orderId]', params: {orderId: order.order_id}}
              : {pathname: '/seller-order/[orderId]', params: {orderId: order.order_id}})} />
        )) : supplier ? <SupplierOrderEmpty filtered={supplierTab !== 'awaiting_acceptance' && supplierTab !== 'all'} /> : <EmptyState icon="receipt_long" title="No orders yet" message="Saved orders will appear here." />}
      {cursor ? <Button type="secondary" label="Previous page" onPress={() => setCursors(cursors.slice(0, -1))} /> : null}
      {data?.nextCursor ? <Button type="secondary" label="Next page" onPress={() => {
        if (data.nextCursor) setCursors([...cursors, data.nextCursor]);
      }} /> : null}
    </Screen>
  );
}

const actions: Record<string, string> = {
  accept: 'Accept order', cancel: 'Cancel order', 'cancellation-requests': 'Request cancellation',
  decline: 'Decline order', 'unable-to-fulfill': 'Unable to fulfill',
  'delivery-failures': 'Record failed delivery', refusal: 'Record Buyer refusal',
  ready: 'Mark ready', dispatch: 'Dispatch', restock: 'Restore stock',
  'confirm-receipt': 'Confirm receipt', handover: 'Record cash and handover',
};

const deliveryReasons = ['not_home_or_unreachable', 'payment_short', 'vehicle_problem', 'weather_or_road', 'goods_damaged', 'other'];

function actionKey() {
  return "order-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}

export function LiveOrderDetail({ role }: { role: AccountRole }) {
  const { orderId } = useLocalSearchParams<{orderId: string}>();
  const path = orderId ? '/' + role + '/orders/' + encodeURIComponent(orderId) : null;
  const { data, error, loading, reload, refreshing, updateData } = useCanvasData<Order>(path, {retainOnRefresh: true});
  const [feedback, setFeedback] = useState<string>();
  const [reason, setReason] = useState('');
  const [unableReason, setUnableReason] = useState('');
  const [shortStock, setShortStock] = useState<Record<string, string>>({});
  const [deliveryReason, setDeliveryReason] = useState('');
  const [cash, setCash] = useState('');
  const [change, setChange] = useState('0.00');
  const computation=cashComputation(data?.total_amount ?? '',cash,change);
  const handoverLabel=computation.valid && computation.shortage!==null && computation.shortage>0n ? 'Record payment shortage' : actions.handover;
  const pending = useRef<{ signature: string; key: string } | null>(null);
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [activeAction, setActiveAction] = useState<string>();
  const [formAction, setFormAction] = useState<'decline' | 'handover' | 'delivery-failures' | 'unable-to-fulfill' | null>(null);

  async function act(action: string, body: Record<string, unknown> = {}) {
    if (!path || running.current) return;
    const signature = JSON.stringify([path, action, body]);
    if (pending.current && pending.current.signature !== signature) {
      setFeedback('Retry the previous action with the same values to confirm its outcome.');
      return;
    }
    const key = pending.current?.key ?? actionKey();
    pending.current = {signature, key};
    running.current = true;
    setActiveAction(action);
    setBusy(true);
    setFeedback(undefined);
    try {
      const result = await authorized<Partial<Order> & {actionApplied?: boolean; cashAccepted?: boolean; code?: string}>(path + '/' + action, 'POST', body, {'Idempotency-Key': key});
      pending.current = null;
      if (result.actionApplied === false || result.cashAccepted === false || result.code === 'DEADLINE_EXPIRED') {
        setFeedback(result.code==='PAYMENT_SHORT' ? 'Insufficient payment was recorded. The order was not marked paid or handed over.' : label(result.code ?? 'Action unavailable'));
        reload();
        return;
      }
      setFormAction(null);
      if (result.order_status) updateData(previous => ({...previous, ...result, allowedActions: []}));
      const destination = orderProcessDestination(role,result,key);
      if (destination) {
        router.dismissTo(destination);
        return;
      }
      setFeedback('Your action was saved.');
      reload();
    } catch (failure) {
      if (failure instanceof Error && 'status' in failure && typeof failure.status === 'number' && failure.status >= 400 && failure.status < 500) pending.current = null;
      setFeedback(errorMessage(failure));
    } finally {
      running.current = false;
      setBusy(false);
      setActiveAction(undefined);
    }
  }

  function submitAction(action: string) {
    if (action === 'unable-to-fulfill') {
      if (!unableReason.trim() || unableReason.trim().length > 200) {
        setFeedback('Enter a reason of 1 to 200 characters.');
        return;
      }
      void act(action, {reason: unableReason.trim()});
      return;
    }
    if (action === 'handover') {if(computation.valid) void act(action, {cashReceived: cash.trim(), changeGiven: change.trim()});}
    else if (action === 'delivery-failures') void act(action, {reason: deliveryReason});
    else if (action === 'decline') {
      const shortLines = Object.entries(shortStock).filter(([, value]) => value.trim() !== '')
        .map(([orderItemId, value]) => ({orderItemId, stock: Number(value)}));
      void act(action, {reason: reason.trim(), ...(reason.trim() === 'out_of_stock' ? {shortLines} : {})});
    } else void act(action);
  }

  const orderForms = data ? <>
        {data.allowedActions.includes('unable-to-fulfill') && formAction === 'unable-to-fulfill' ? <Card title="Reason unable to fulfill">
          <Text>Submitting cancels this accepted order and records a supplier failure.</Text>
          <TextField label="Reason (required)" value={unableReason} maxLength={200} onChangeText={value => {setUnableReason(value);setFeedback(undefined);}} disabled={busy} />
        </Card> : null}
        {data.allowedActions.includes('handover') && (role === 'buyer' || formAction === 'handover') ? <Card title="Cash collection">
          <InfoRow label="Total due" value={showMoney(moneyCents(data.total_amount))} strong />
          <TextField label="Cash received" value={cash} onChangeText={value=>{setCash(value);setFeedback(undefined);}} keyboardType="decimal-pad" disabled={busy} />
          <TextField label="Change given" value={change} onChangeText={value=>{setChange(value);setFeedback(undefined);}} keyboardType="decimal-pad" disabled={busy} />
          <InfoRow label="Amount retained" value={computation.net===null ? 'Enter amounts' : showMoney(computation.net)} strong />
          {computation.shortage!==null && computation.shortage>0n ? <InfoRow label="Shortage" value={showMoney(computation.shortage)} /> : null}
          {computation.excess!==null && computation.excess>0n ? <InfoRow label="Excess retained" value={showMoney(computation.excess)} /> : null}
          {computation.suggestedChange!==null ? <InfoRow label="Required change" value={showMoney(computation.suggestedChange)} /> : null}
          <Text accessibilityLiveRegion="polite">{cash ? computation.message : 'Enter the cash received and the actual change given to see the computation.'}</Text>
        </Card> : null}
        {data.allowedActions.includes('decline') && (role === 'buyer' || formAction === 'decline') ? <Card title="Decline reason">
          <TextField label="Reason" value={reason} onChangeText={setReason} disabled={busy} />
          <Button label="Select out of stock" disabled={busy} onPress={() => setReason('out_of_stock')} />
          {reason === 'out_of_stock' ? data.items?.map(item => <TextField key={item.order_item_id} label={item.product_name + ' stock (leave blank if sufficient)'}
            value={shortStock[item.order_item_id] ?? ''} keyboardType="number-pad" disabled={busy}
            onChangeText={value => setShortStock(previous => ({...previous, [item.order_item_id]: value}))} />) : null}
        </Card> : null}
        {data.allowedActions.includes('delivery-failures') && (role === 'buyer' || formAction === 'delivery-failures') ? <Card title="Delivery failure reason">
          {deliveryReasons.map(value => <Button key={value} label={(deliveryReason === value ? 'Selected · ' : '') + label(value)} disabled={busy} onPress={() => setDeliveryReason(value)} />)}
        </Card> : null}
  </> : null;

  const orderActions = data ? <>
        {data.allowedActions.filter(action => actions[action]).map(action => <Button key={action} loading={busy && activeAction === action} label={busy && activeAction === action ? 'Processing…' : action === 'handover' ? handoverLabel : actions[action]} type={role === 'supplier' && ['decline', 'delivery-failures', 'refusal', 'unable-to-fulfill'].includes(action) ? 'secondary' : 'primary'} disabled={busy || refreshing || Boolean(error) || (role === 'buyer' && ((action === 'handover' && !computation.valid) || (action === 'decline' && !reason.trim()) || (action === 'delivery-failures' && !deliveryReason)))}
          onPress={() => {
            if (role === 'supplier' && (action === 'handover' || action === 'decline' || action === 'delivery-failures' || action === 'unable-to-fulfill')) {setFeedback(undefined);setFormAction(action);}
            else submitAction(action);
          }} />)}
        {data.allowedActions.includes('cancellation-answer') ? <>
          <Button label="Accept cancellation request" disabled={busy} onPress={() => void act('cancellation-request/answer', {answer: 'accept'})} />
          <Button label="Decline cancellation request" disabled={busy} onPress={() => void act('cancellation-request/answer', {answer: 'decline'})} />
        </> : null}
  </> : null;

  return (
    <Screen title={role === 'supplier' && data ? `Order #${data.order_number}` : 'Order details'} onBack={() => router.back()}
      footer={role === 'supplier' ? <>
        {data && data.allowedActions.some(action => actions[action] || action === 'cancellation-answer') ? <ActionBar aboveTabBar>{orderActions}</ActionBar> : null}
        <SupplierOrderNavigation />
      </> : undefined}
      overlay={role === 'supplier' ? <BottomSheet visible={formAction !== null} title={formAction ? actions[formAction] : 'Order action'} onClose={() => { if (!busy) setFormAction(null); }}
        footer={<Button loading={busy} label={busy ? 'Processing…' : formAction === 'handover' ? handoverLabel : formAction === 'unable-to-fulfill' ? 'Cancel order' : formAction ? actions[formAction] : 'Confirm'} disabled={busy || refreshing || !formAction || !data?.allowedActions.includes(formAction) || (formAction === 'handover' && !computation.valid) || (formAction === 'decline' && !reason.trim()) || (formAction === 'unable-to-fulfill' && (!unableReason.trim() || unableReason.trim().length > 200)) || (formAction === 'delivery-failures' && !deliveryReason)} onPress={() => { if (formAction) submitAction(formAction); }} />}>
        {busy ? <ProcessStatus message="Saving order action…" /> : null}
        {feedback ? <Text accessibilityRole="alert">{feedback}</Text> : null}
        {orderForms}
      </BottomSheet> : undefined}>
      {loading ? <Text>Loading order…</Text> : error ? <><Text accessibilityRole="alert">{feedback === 'Your action was saved.' ? 'Your action succeeded, but the latest details could not load.' : error}</Text><Button label="Retry" onPress={reload} /></> : null}
      {busy || refreshing ? <ProcessStatus message={busy ? 'Saving order action…' : 'Updating order details…'} /> : null}
      {feedback ? <Text accessibilityRole="alert">{feedback}</Text> : null}
      {data ? <>
        {role === 'supplier' ? <SupplierOrderSummary order={data} /> : <Card title={data.order_number}>
          <InfoRow label="Store" value={data.store_name} />
          <InfoRow label="Order status" value={label(data.order_status)} />
          <InfoRow label="Payment" value={label(data.payment_status)} />
          <InfoRow label="Fulfillment" value={label(data.fulfillment_method)} />
          <InfoRow label="Order total" value={showMoney(moneyCents(data.total_amount))} />
          {data.deadline ? <InfoRow label="Deadline" value={new Date(data.deadline.at).toLocaleString()} /> : null}
        </Card>}
        <Button type={role === 'supplier' ? 'secondary' : 'primary'} label="View reports" onPress={() => router.push(role === 'buyer'
          ? {pathname: '/order/[orderId]/report', params: {orderId: data.order_id}}
          : {pathname: '/seller-order/[orderId]/report', params: {orderId: data.order_id}})} />
        {role === 'buyer' ? <><OrderItemsBreakdown order={data} /><OrderPaymentBreakdown order={data} /></> : null}
        {role === 'buyer' ? orderForms : null}
        {role === 'buyer' ? orderActions : null}
      </> : null}
    </Screen>
  );
}

type Failure = {order_id: string; order_number: string; status_reason: string; cancelled_at: string};

export function SupplierFailures({ onBack }: {onBack: () => void}) {
  const {data, loading, error, reload} = useCanvasData<{count: number; items: Failure[]}>('/supplier/failure-records');
  return <Screen title="Supplier failure records" onBack={onBack}>
    {loading ? <Text>Loading failure records.</Text> : error ? <><Text accessibilityRole="alert">{error}</Text><Button label="Retry" onPress={reload} /></> : null}
    {data ? <Text>{data.count} recorded failures</Text> : null}
    {data?.items.map(item => <Card title={item.order_number} key={item.order_id}>
      <InfoRow label="Reason" value={label(item.status_reason)} />
      <InfoRow label="Cancelled" value={new Date(item.cancelled_at).toLocaleString()} />
    </Card>)}
  </Screen>;
}
