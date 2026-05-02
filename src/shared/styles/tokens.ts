/**
 * Design tokens for use in JS/TS contexts (e.g. canvas, charting libraries)
 * where CSS custom properties are not accessible.
 *
 * For all other styling, use tokens.css via var(--token-name).
 */
export const tokens = {
  // Surfaces
  bg: '#FFFFFF',
  surface: '#F5F6F7',
  surface2: '#ECEEF0',

  // Borders
  border: '#E0E3E6',
  borderMid: '#CDD2D8',

  // Accent — Citrus
  accent: '#C8D944',
  accentDark: '#8A9A00',
  accentFaint: '#F8FAE8',
  accentFaint2: '#F0F3CC',

  // Text
  textPrimary: '#1E2428',
  textSecondary: '#5A6370',
  textTertiary: '#9AA3AD',
  textOnAccent: '#2A2A00',
} as const;

export type TokenKey = keyof typeof tokens;
