import type { ReactNode } from 'react';

import type { StatusTone } from '@/components/canvas';

export type OrderContext = {
  orderId: string;
  /** Move the screen to another sample state (stands in for the server answer). */
  go: (state: string) => void;
  toast: (message: string) => void;
};

/**
 * One Figma state of SCR-S-08 Order details. Each S5.x / S6.x component adds its own
 * states in states/<component>.tsx, so each part can be tracked on its own.
 */
export type OrderStateDef = {
  key: string;
  /** Component that owns this state, e.g. "S5.3". */
  component: string;
  /** Short name in the demo picker and the preview list. */
  label: string;
  chip: { label: string; tone: StatusTone };
  /** How many tracker steps are done (orange). */
  reached: number;
  pickup?: boolean;
  banner?: { tone: StatusTone; title: string; message: string };
  payment?: { label: string; tone: StatusTone };
  /** After completion the buyer's phone and address are hidden (AC-S-127). */
  hideContact?: boolean;
  /** Extra cards under Payment (forms, records). */
  body?: (ctx: OrderContext) => ReactNode;
  /** Buttons in the bottom action bar. */
  actions?: (ctx: OrderContext) => ReactNode;
};
