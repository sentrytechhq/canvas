/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/**
 * Canvas design tokens (docs/style-guide.md, Part A).
 *
 * These mirror the Figma variable collection "Canvas Color" (Light mode only;
 * no dark theme is defined for Release 1, see style guide section 6).
 * Use these names in Canvas screens instead of raw hex values.
 */
export const CanvasColors = {
  /** Brand orange verified in Figma v5: back arrows, active tab indicators, badges, logo, launch surface, accents. */
  brandOrange: '#FE711D',
  /** Product card price text only (Figma v5 and style guide 7.2). */
  priceOrange: '#FF6800',
  /** Orange of the Canvas combination mark and the App launch screen (Figma 2513:25804). */
  logoOrange: '#FE711D',
  bgPrimary: '#F1F1F1',
  surfaceDefault: '#FFFFFF',

  actionPrimary: '#C94D00',
  actionPrimaryHover: '#B84A00',
  actionPrimaryPressed: '#8A3700',
  actionOnPrimary: '#FFFFFF',

  buttonPrimary: '#2D0F07',
  buttonPrimaryHover: '#4A2418',
  buttonPrimaryPressed: '#1A0803',
  buttonDestructive: '#C8243B',
  buttonDestructiveHover: '#A81D31',
  buttonDestructivePressed: '#811727',
  buttonDisabledFill: '#F0EEEB',

  textPrimary: '#121212',
  textSecondary: '#6B665F',
  textLink: '#B84A00',
  textDisabled: '#ABA39C',
  textPlaceholder: '#68665F',

  borderControl: '#8C877F',
  borderSubtle: '#E4E1DD',

  statusErrorBg: '#FDECEE',
  statusErrorBorder: '#C8243B',
  statusErrorText: '#A81D31',
  statusWarningBg: '#FFF7DB',
  statusWarningBorder: '#CC9600',
  statusInfoBg: '#EDF4FD',
  statusInfoBorder: '#2F6FD1',
  statusInfoText: '#1D478C',
  statusSuccessBg: '#EAF6EE',
  statusSuccessBorder: '#1E9150',
  statusSuccessText: '#126632',

  /** Not tokens yet (style guide 3.4) but repeated on the screens. */
  scrim: 'rgba(0, 0, 0, 0.4)',
  handle: '#CFCBC6',
  toastBg: '#121212',
} as const;

/** Interface font is Roboto (style guide section 4). Android ships Roboto; iOS falls back to the system font. */
export const CanvasFont = Platform.select({
  web: 'Roboto, system-ui, -apple-system, "Segoe UI", sans-serif',
  android: 'Roboto',
  default: undefined,
});

/** Text styles the components and screens use (style guide 4.2). */
export const CanvasType = {
  heading: { fontFamily: CanvasFont, fontSize: 22, lineHeight: 30, fontWeight: '500' },
  title: { fontFamily: CanvasFont, fontSize: 20, lineHeight: 30, fontWeight: '500' },
  sectionTitle: { fontFamily: CanvasFont, fontSize: 16, lineHeight: 24, fontWeight: '500' },
  body: { fontFamily: CanvasFont, fontSize: 16, lineHeight: 24, fontWeight: '400' },
  label: { fontFamily: CanvasFont, fontSize: 14, lineHeight: 20, fontWeight: '500' },
  bodySmall: { fontFamily: CanvasFont, fontSize: 14, lineHeight: 20, fontWeight: '400' },
  helper: { fontFamily: CanvasFont, fontSize: 13, lineHeight: 20, fontWeight: '400' },
  button: { fontFamily: CanvasFont, fontSize: 13, lineHeight: 20, fontWeight: '500' },
} as const;

/** Corner radius (style guide 5.4). */
export const CanvasRadius = {
  button: 8,
  field: 8,
  checkbox: 4,
  toast: 8,
  sheet: 24,
  actionBar: 20,
  /** Grouped cards on the High-Fidelity screens. */
  card: 8,
} as const;

/** Fixed sizes (style guide 5.3 and 5.5). */
export const CanvasSize = {
  topBar: 56,
  button: 42,
  buttonCompact: 32,
  field: 48,
  checkbox: 20,
  checkboxRow: 48,
  icon: 24,
  iconInline: 16,
  screenGutter: 16,
} as const;
