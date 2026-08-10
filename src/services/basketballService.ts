import { LEAGUE_IDS, SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type { TsdbEvent, TsdbEventsResponse, TsdbTableRow } from '../types/football';
import { normalizeTsdbEvent } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';
import { buildStandingsFromResults } from '../utils/standingsFallback';

const LEAGUE_ID = LEAGUE_IDS.basketball;

export async function getUpcomingFixtures(): Promise<NormalizedFixture[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventsnextleague.php?id=${LEAGUE_ID}`
  );
  const events = data.events ?? [];
  return sortByDateAsc(events.map((e) => normalizeTsdbEvent(e, 'basketball')));
}

export async function getRecentResults(): Promise<TsdbEvent[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventspastleague.php?id=${LEAGUE_ID}`
  );
  return data.events ?? [];
}

/**
 * TheSportsDB's `lookuptable.php` is documented as serving `strSeason`-scoped
 * tables for "featured soccer leagues ONLY" — in practice it also returns an
 * empty body for the NBA with no season param. Rather than show a broken
 * table (or silently guess), the NBA page skips a standings table entirely
 * and only uses this win/loss breakdown, built from recent results, to
 * power the analytics charts.
 */
export async function getRecentForm(): Promise<TsdbTableRow[]> {
  const results = await getRecentResults();
  return buildStandingsFromResults(results);
}

export async function getEvent(eventId: string): Promise<TsdbEvent | null> {
  const data = await fetchJson<TsdbEventsResponse>(`${SPORTSDB_BASE}/lookupevent.php?id=${eventId}`);
  return data.events?.[0] ?? null;
}
