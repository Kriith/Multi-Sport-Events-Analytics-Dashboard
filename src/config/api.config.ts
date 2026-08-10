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

// TheSportsDB league IDs. Football/basketball/athletics all live on TheSportsDB;
// football additionally covers five domestic leagues plus continental cup football.
export const LEAGUE_IDS = {
  basketball: '4387', // NBA
  athletics: '5282', // Wanda Diamond League
} as const;

export interface FootballLeagueConfig {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  country: string;
  isCup?: boolean;
}

export const FOOTBALL_LEAGUES: FootballLeagueConfig[] = [
  { slug: 'epl', id: '4328', name: 'Premier League', shortName: 'EPL', country: 'England' },
  { slug: 'la-liga', id: '4335', name: 'La Liga', shortName: 'La Liga', country: 'Spain' },
  { slug: 'bundesliga', id: '4331', name: 'Bundesliga', shortName: 'Bundesliga', country: 'Germany' },
  { slug: 'serie-a', id: '4332', name: 'Serie A', shortName: 'Serie A', country: 'Italy' },
  { slug: 'ligue-1', id: '4334', name: 'Ligue 1', shortName: 'Ligue 1', country: 'France' },
  { slug: 'champions-league', id: '4480', name: 'UEFA Champions League', shortName: 'UCL', country: 'Europe', isCup: true },
];

export function findFootballLeague(slug: string): FootballLeagueConfig | undefined {
  return FOOTBALL_LEAGUES.find((l) => l.slug === slug);
}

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
