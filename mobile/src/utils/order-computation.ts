/** Exact cents for saved NUMERIC(16,2) values and cash-entry validation. */
export function moneyCents(value: string | undefined | null): bigint | null {
  if (typeof value!=='string' || !/^\d{1,14}(\.\d{1,2})?$/.test(value.trim())) return null;
  const [whole,fraction='']=value.trim().split('.');
  return BigInt(whole)*100n+BigInt(fraction.padEnd(2,'0'));
}
export function showMoney(value:bigint|null) {
  if(value===null)return 'Not recorded';
  const absolute=value<0n ? -value : value;
  return (value<0n ? '-' : '')+'₱'+(absolute/100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+(absolute%100n).toString().padStart(2,'0');
}
export function cashComputation(total:string,cash:string,change:string) {
  const due=moneyCents(total),received=moneyCents(cash),returned=moneyCents(change);
  if(due===null || due<=0n)return {valid:false,received,returned,net:null,shortage:null,excess:null,suggestedChange:null,message:'The saved order total is unavailable. Refresh order details.'};
  if(received===null || returned===null)return {valid:false,received,returned,net:null,shortage:null,excess:null,suggestedChange:null,message:'Enter nonnegative amounts with up to two decimal places. Enter 0 if no change was given.'};
  const net=received-returned,shortage=net<due ? due-net : 0n,excess=net>due ? net-due : 0n;
  const suggestedChange=received>=due ? received-due : null;
  const valid=returned<=received && excess===0n;
  const message=returned>received ? 'Change cannot exceed cash received.' : shortage>0n
    ? 'Payment is short by '+showMoney(shortage)+'. Recording a shortage will not mark the order paid or complete the handover.'
    : excess>0n ? 'Return '+showMoney(suggestedChange)+' in total change so the retained amount equals the order total.'
    : 'The retained amount matches the order total.';
  return {valid,received,returned,net,shortage,excess,suggestedChange,message};
}
