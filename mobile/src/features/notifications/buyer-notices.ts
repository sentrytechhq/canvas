import type { Notice } from './supplier-notices';

/**
 * Sample buyer notices (Figma 2513:21197, B6.1). Frontend only. "Payment received" is reworded
 * for cash (spec gap 1). A notice whose order is gone has no href (Item no longer exists, 2513:21420).
 */
export const BUYER_NOTICES: Notice[] = [
  {
    id: 'b1',
    text: 'Reminder: 12 hours left to collect order CN-10255 at BuildMart Supply.',
    time: 'Just now',
    icon: 'schedule',
    tone: 'warning',
    unread: true,
    href: { pathname: '/orders', params: { status: 'ready' } },
  },
  {
    id: 'b3',
    text: 'Order CN-10241 is out for delivery. Prepare the exact cash amount.',
    time: '1 hour ago',
    icon: 'inventory_2',
    tone: 'info',
    unread: true,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10241' } },
  },
  {
    id: 'b2',
    text: 'ABC Hardware Store accepted order CN-10241.',
    time: '2 hours ago',
    icon: 'check_circle',
    tone: 'success',
    unread: true,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10241', notice: 'accepted' } },
  },
  {
    id: 'b4',
    text: 'Cash payment recorded for order CN-10230.',
    time: 'Yesterday',
    icon: 'receipt_long',
    tone: 'success',
    unread: false,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10230' } },
  },
  {
    id: 'b5',
    text: 'Order CN-10218 was cancelled: ABC Hardware Store did not answer within 24 hours.',
    time: 'Oct 3',
    icon: 'error',
    tone: 'error',
    unread: false,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10218' } },
  },
  {
    id: 'b6',
    text: 'Your report RP-20318 was recorded.',
    time: 'Oct 5',
    icon: 'report',
    tone: 'info',
    unread: false,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10177', state: 'report-recorded' } },
  },
  {
    id: 'b7',
    text: 'Order CN-10177 was delivered. Confirm that you received it.',
    time: 'Oct 4',
    icon: 'check_circle',
    tone: 'success',
    unread: false,
    href: { pathname: '/order/[orderId]', params: { orderId: 'CN-10177' } },
  },
  {
    id: 'b8',
    text: 'Order CN-10150 is out for delivery.',
    time: 'Sep 20',
    icon: 'inventory_2',
    tone: 'info',
    unread: false,
    href: null,
  },
];
