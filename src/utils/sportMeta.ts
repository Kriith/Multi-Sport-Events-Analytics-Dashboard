import type { SportKey, SportMeta } from '../types/common';
import type { Theme } from '../context/ThemeContext';

export const SPORTS: Record<SportKey, SportMeta> = {
  athletics: {
    key: 'athletics',
    label: 'Athletics',
    shortLabel: 'ATH',
    accent: 'sport-athletics',
    hex: '#FF4B3E',
    hexOnLight: '#C42A1D',
    path: '/athletics',
    tagline: 'Wanda Diamond League',
  },
  basketball: {
    key: 'basketball',
    label: 'Basketball',
    shortLabel: 'NBA',
    accent: 'sport-basketball',
    hex: '#FF9F1C',
    hexOnLight: '#966000',
    path: '/basketball',
    tagline: 'NBA',
  },
  f1: {
    key: 'f1',
    label: 'Formula 1',
    shortLabel: 'F1',
    accent: 'sport-f1',
    hex: '#7B61FF',
    hexOnLight: '#5B3FE0',
    path: '/f1',
    tagline: 'FIA World Championship',
  },
  football: {
    key: 'football',
    label: 'Football',
    shortLabel: 'FB',
    accent: 'sport-football',
    hex: '#2FD672',
    hexOnLight: '#137A3E',
    path: '/football',
    tagline: 'Top 5 leagues + Champions League',
  },
};

export const SPORT_ORDER: SportKey[] = ['football', 'basketball', 'f1', 'athletics'];

/**
 * Sport accent colors are tuned for a dark background. Used as small
 * non-text elements (bars, dots, borders) they clear WCAG's 3:1 non-text
 * contrast minimum on a light background too — but used as *text*, several
 * fail 4.5:1 against white (amber and violet especially). This returns the
 * darker, light-safe variant whenever the accent is rendered as text.
 */
export function accentText(meta: SportMeta, theme: Theme): string {
  return theme === 'light' ? meta.hexOnLight : meta.hex;
}
