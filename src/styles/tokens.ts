/**
 * Ascend Study — design tokens (ported from lib/app/theme/app_colors.dart).
 * Hex colours are stored as strings so they can be reused in inline CSS
 * (rgba()) and Tailwind classes alike.
 */

export type Hex = `#${string}`;

export const ACCENTS = {
  blue: '#8AB4FF',
  ai: '#C6A7FF',
  success: '#9BE7C4',
  warning: '#FFD89B',
  danger: '#FF9B9B',
  teal: '#8CE0E0',
  orchid: '#E0B0FF',
} as const;
export type AccentKey = keyof typeof ACCENTS;

/** Subject palette — order preserved exactly from AppColors.subjectPalette. */
export const SUBJECT_PALETTE: readonly Hex[] = [
  '#8AB4FF',
  '#FFD89B',
  '#C6A7FF',
  '#9BE7C4',
  '#FF9B9B',
  '#8CE0E0',
  '#E0B0FF',
] as const;

/** App background gradient stops (mirrors lib/core/widgets/app_background.dart). */
export const BG = {
  lightStart: '#F6F4F1',
  lightEnd: '#EAEBF7',
  darkStart: '#0A0B10',
  darkEnd: '#11131C',
} as const;

/** Text colours per theme (mirrors lib/app/theme/app_colors.dart). */
export const INK = {
  light: { primary: '#1C1C1E', secondary: '#6E6E73' },
  dark: { primary: '#F5F6FA', secondary: '#A1A5B5' },
} as const;

/** Sidebar panel tokens (mirrors lib/navigation/main_navigation.dart). */
export const SIDEBAR = {
  light: {
    surface: '#FFFFFF',
    active: '#16171D',
    logoBg: '#16171D',
    inactiveIcon: '#9A9AA2',
    inactiveLabel: '#6E6E73',
  },
  dark: {
    surface: '#14151C',
    active: '#2A2C38',
    logoBg: '#2A2C38',
    inactiveIcon: '#6C6E7C',
    inactiveLabel: '#9297AA',
  },
} as const;

/** Glass elevation tier — matches GlassElevation dart enum. */
export type GlassElevation = 'primary' | 'secondary' | 'subtle';

/** Per-tier opacity specs (white alpha fill & border). Light / dark. */
export const GLASS = {
  primary: {
    blur: 30,
    fill: { light: 0.62, dark: 0.09 },
    border: { light: 0.9, dark: 0.22 },
    width: 1.2,
  },
  secondary: {
    blur: 22,
    fill: { light: 0.55, dark: 0.06 },
    border: { light: 0.75, dark: 0.12 },
    width: 1,
  },
  subtle: {
    blur: 12,
    fill: { light: 0.4, dark: 0.035 },
    border: { light: 0.6, dark: 0.08 },
    width: 1,
  },
} as const;

/** Parse `#RRGGBB` into `[r,g,b]` ints. Throws on malformed input. */
export function parseHex(hex: string): [number, number, number] {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) throw new Error(`Invalid hex colour: ${hex}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

/** `rgba('#8AB4FF', 0.18)` → `'rgba(138,180,255,0.18)'`. */
export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Default accent glow CSS colour for a given accent hex. */
export function accentGlow(hex: string, isDark: boolean): string {
  return rgba(hex, isDark ? 0.28 : 0.18);
}
