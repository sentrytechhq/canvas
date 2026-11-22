import {StyleSheet,Text,View} from 'react-native';
import {Banner,Card,Divider,InfoRow,StatusChip} from '@/components/canvas';
import {CanvasColors,CanvasType} from '@/constants/theme';
import type {Order} from './live-order';
import {moneyCents,showMoney} from '@/utils/order-computation';

export function OrderItemsBreakdown({order}:{order:Order}) {
  const feeLabel=order.fulfillment_method==='pickup' ? 'Delivery fee (Pickup)' : 'Delivery fee (Delivery)';
  return <Card title="Items">
    {order.items?.map(item=><View key={item.order_item_id} style={styles.item}>
      <Text style={styles.name}>{item.product_name}</Text>
      <Text style={styles.detail}>{moneyCents(item.price_per_pack)===null ? item.quantity+' item(s). Unit price not recorded. Saved subtotal: '+showMoney(moneyCents(item.line_total)) : item.quantity+' × '+showMoney(moneyCents(item.price_per_pack))+' = '+showMoney(moneyCents(item.line_total))}</Text>
    </View>)}
    <Divider />
    <InfoRow label="Items subtotal" value={showMoney(moneyCents(order.subtotal))} />
    <InfoRow label={feeLabel} value={showMoney(moneyCents(order.delivery_fee))} />
    <InfoRow label="Order total" value={showMoney(moneyCents(order.total_amount))} strong />
  </Card>;
}

export function OrderPaymentBreakdown({order}:{order:Order}) {
  const collection=order.cash_collection,paid=order.payment_status==='paid',due=moneyCents(order.total_amount);
  const received=moneyCents(collection?.cash_received),change=moneyCents(collection?.change_given);
  const net=received!==null && change!==null ? received-change : null;
  const balance=due===null ? null : net!==null ? (due>net ? due-net : 0n) : paid ? 0n : due;
  const mismatch=net!==null && due!==null && (net!==due || net<0n);
  return <Card title="Payment">
    <InfoRow label={order.fulfillment_method==='pickup' ? 'Cash on pickup' : 'Cash on delivery'} aside={<StatusChip label={paid ? 'Paid' : 'Unpaid'} tone={paid ? 'success' : 'neutral'} />} />
    <InfoRow label="Order total" value={showMoney(due)} strong />
    {collection ? <>
      <InfoRow label="Cash received" value={showMoney(received)} />
      <InfoRow label="Change given" value={showMoney(change)} />
      <Text style={styles.detail}>{showMoney(received)} − {showMoney(change)} = {showMoney(net)}</Text>
      <InfoRow label="Net payment" value={showMoney(net)} strong />
      {collection.collected_at ? <InfoRow label="Recorded on" value={new Date(collection.collected_at).toLocaleString()} /> : null}
    </> : <Text style={styles.detail}>{paid ? 'Payment is marked paid, but historical cash received and change details were not recorded.' : 'No cash collection has been recorded.'}</Text>}
    <InfoRow label="Remaining balance" value={showMoney(balance)} strong />
    {mismatch ? <Banner tone="warning" title="Saved payment differs from the order total. Review the payment records." /> : null}
  </Card>;
}
const styles=StyleSheet.create({item:{gap:4},name:{...CanvasType.label,color:CanvasColors.textPrimary},detail:{...CanvasType.helper,color:CanvasColors.textSecondary}});
