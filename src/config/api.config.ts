/**
 * All network calls in this app run from the browser — there is no backend.
 * This file is the single place that knows about external hosts, keys and
 * league/season IDs, so swapping a provider or a season only means editing
 * here rather than hunting through components.
 */

// TheSportsDB free tier: the literal string "123" is the public test key
// (documented at thesportsdb.com/documentation). It is rate-limited and
// shared, which is fine for a demo dashboard. Drop in a premium key via
// VITE_SPORTSDB_KEY to lift those limits.
export const SPORTSDB_KEY = import.meta.env.VITE_SPORTSDB_KEY || '123';
export const SPORTSDB_BASE = `https://www.thesportsdb.com/api/v1/json/${SPORTSDB_KEY}`;

// Jolpica-F1: open-source, Ergast-compatible successor to the retired
// Ergast API. No key required, ~200 unauthenticated requests/hour.
export const F1_BASE = 'https://api.jolpi.ca/ergast/f1';

// TheSportsDB league IDs for the competitions each sport page follows.
export const LEAGUE_IDS = {
  football: '4328', // English Premier League
  basketball: '4387', // NBA
  athletics: '5282', // Wanda Diamond League
} as const;

// English football runs an Aug–May season labelled "YYYY-YYYY+1". Deriving
// it from the current date means this doesn't need a manual edit every
// pre-season — it just rolls over on its own.
function currentFootballSeason(): string {
  const now = new Date();
  const year = now.getFullYear();
  // New season kicks off in August; before that, we're still in the
  // previous season (e.g. April 2027 is still part of 2026-2027).
  const startYear = now.getMonth() >= 7 /* Aug (0-indexed) */ ? year : year - 1;
  return `${startYear}-${startYear + 1}`;
}

export const CURRENT_SEASON = {
  football: currentFootballSeason(),
} as const;

export const F1_SEASON = 'current';

export const REQUEST_TIMEOUT_MS = 12_000;
