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

export const CURRENT_SEASON = {
  football: '2025-2026',
  basketball: '2025-2026',
} as const;

export const F1_SEASON = 'current';

export const REQUEST_TIMEOUT_MS = 12_000;
