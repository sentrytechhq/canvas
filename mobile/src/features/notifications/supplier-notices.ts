import type { Href } from 'expo-router';

import type { IconName, StatusTone } from '@/components/canvas';

export type Notice = {
  id: string;
  text: string;
  time: string;
  icon: IconName;
  tone: StatusTone;
  unread: boolean;
  /** Screen the notice is about; null when that order no longer exists (B6.1). */
  href: Href | null;
};

/** Sample supplier notices (Figma 2513:21335). Frontend only. */
export const SUPPLIER_NOTICES: Notice[] = [
  {
    id: 'n1',
    text: 'Your business permit has expired. Your store now shows “Business permit expired”. Upload a new permit in Store setup.',
    time: 'Just now',
    icon: 'info',
    tone: 'info',
    unread: false,
    href: '/seller-store',
  },
  {
    id: 'n2',
    text: '12 hours left to accept order CN-10260.',
    time: 'Just now',
    icon: 'schedule',
    tone: 'error',
    unread: false,
    href: { pathname: '/dashboard', params: { status: 'awaiting' } },
  },
  {
    id: 'n3',
    text: 'New order CN-10260 received.',
    time: '12 h ago',
    icon: 'check',
    tone: 'info',
    unread: true,
    href: { pathname: '/dashboard', params: { status: 'awaiting' } },
  },
  {
    id: 'n4',
    text: 'New order CN-10255 from Juan Dela Cruz. Accept or decline within 24 hours.',
    time: '1 h ago',
    icon: 'chat',
    tone: 'info',
    unread: true,
    href: { pathname: '/dashboard', params: { status: 'awaiting' } },
  },
  {
    id: 'n5',
    text: 'Payment received for order CN-10241.',
    time: 'Yesterday',
    icon: 'check',
    tone: 'success',
    unread: false,
    href: { pathname: '/seller-order/[orderId]', params: { orderId: 'CN-10241', state: 'delivered' } },
  },
  {
    id: 'n6',
    text: 'Juan Dela Cruz reported a problem on order CN-10177.',
    time: 'Oct 10',
    icon: 'schedule',
    tone: 'error',
    unread: false,
    href: { pathname: '/seller-order/[orderId]', params: { orderId: 'CN-10177', state: 'completed' } },
  },
  {
    id: 'n7',
    text: 'Order CN-10177 was delivered.',
    time: 'Oct 4',
    icon: 'check',
    tone: 'success',
    unread: false,
    href: { pathname: '/seller-order/[orderId]', params: { orderId: 'CN-10177', state: 'delivered' } },
  },
  {
    id: 'n8',
    text: 'Your business permit expires in 30 days. Upload a new permit in Store setup to keep “Business permit on file”.',
    time: '30 days ago',
    icon: 'schedule',
    tone: 'error',
    unread: false,
    href: '/seller-store',
  },
];
