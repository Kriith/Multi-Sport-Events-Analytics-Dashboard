/** The four sports covered by the dashboard. Used as a key throughout the app. */
export type SportKey = 'athletics' | 'basketball' | 'f1' | 'football';

export interface SportMeta {
  key: SportKey;
  label: string;
  shortLabel: string;
  accent: string; // tailwind color token, e.g. 'sport-football'
  hex: string; // raw hex, for inline SVG/chart fills on dark backgrounds
  hexOnLight: string; // darker variant with enough contrast to use as text on a light background
  path: string;
  tagline: string;
}

/** Normalized shape every sport's "upcoming fixture" gets mapped into,
 *  so fixture UI components stay sport-agnostic. */
export interface NormalizedFixture {
  id: string;
  sport: SportKey;
  competition: string;
  title: string; // e.g. "Lakers vs Celtics" or "Monaco Grand Prix"
  subtitle?: string; // e.g. round / venue / discipline
  venue?: string;
  date: string; // ISO date string
  time?: string; // HH:mm local/venue time, if known
  status: 'upcoming' | 'live' | 'finished' | 'unknown';
  homeLabel?: string;
  awayLabel?: string;
  homeBadge?: string;
  awayBadge?: string;
}

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
