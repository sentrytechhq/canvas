import type { OrderStateDef } from '../types';
import { S5_1_STATES } from './s5-1-order-intake';
import { S5_2_STATES } from './s5-2-accept-or-decline';
import { S5_3_STATES } from './s5-3-cancellation-request';
import { S5_4_STATES } from './s5-4-preparation-and-ready';
import { S5_5_STATES } from './s5-5-supplier-failure-records';
import { S6_1_STATES } from './s6-1-dispatch-delivery-and-privacy';
import { S6_2_STATES } from './s6-2-failed-delivery-and-redelivery';
import { S6_3_STATES } from './s6-3-cash-collection';
import { S6_4_STATES } from './s6-4-pickup-handover-and-expiry';

/** All SCR-S-08 sample states, in component order. Each component adds one line. */
export const ORDER_STATES: OrderStateDef[] = [...S5_1_STATES, ...S5_2_STATES, ...S5_3_STATES, ...S5_4_STATES, ...S5_5_STATES, ...S6_1_STATES, ...S6_2_STATES, ...S6_3_STATES, ...S6_4_STATES];

export function findOrderState(key: string) {
  return ORDER_STATES.find((s) => s.key === key) ?? ORDER_STATES[0];
}
