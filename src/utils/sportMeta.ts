import type { SportKey, SportMeta } from '../types/common';

export const SPORTS: Record<SportKey, SportMeta> = {
  athletics: {
    key: 'athletics',
    label: 'Athletics',
    shortLabel: 'ATH',
    accent: 'sport-athletics',
    hex: '#FF4B3E',
    path: '/athletics',
    tagline: 'Wanda Diamond League',
  },
  basketball: {
    key: 'basketball',
    label: 'Basketball',
    shortLabel: 'NBA',
    accent: 'sport-basketball',
    hex: '#FF9F1C',
    path: '/basketball',
    tagline: 'NBA',
  },
  f1: {
    key: 'f1',
    label: 'Formula 1',
    shortLabel: 'F1',
    accent: 'sport-f1',
    hex: '#7B61FF',
    path: '/f1',
    tagline: 'FIA World Championship',
  },
  football: {
    key: 'football',
    label: 'Football',
    shortLabel: 'EPL',
    accent: 'sport-football',
    hex: '#2FD672',
    path: '/football',
    tagline: 'Premier League',
  },
};

export const SPORT_ORDER: SportKey[] = ['football', 'basketball', 'f1', 'athletics'];
