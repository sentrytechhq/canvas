import type { OrderStateDef } from '../types';
import { S5_3_STATES } from './s5-3-cancellation-request';
import { S5_4_STATES } from './s5-4-preparation-and-ready';

/** All SCR-S-08 sample states, in component order. Each component adds one line. */
export const ORDER_STATES: OrderStateDef[] = [...S5_3_STATES, ...S5_4_STATES];

export function findOrderState(key: string) {
  return ORDER_STATES.find((s) => s.key === key) ?? ORDER_STATES[0];
}
