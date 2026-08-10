import { CURRENT_SEASON, SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type { TsdbEvent, TsdbEventsResponse, TsdbTableResponse, TsdbTableRow } from '../types/football';
import { normalizeTsdbEvent } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';
import { buildStandingsFromResults } from '../utils/standingsFallback';

export async function getUpcomingFixtures(leagueId: string): Promise<NormalizedFixture[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventsnextleague.php?id=${leagueId}`
  );
  const events = data.events ?? [];
  return sortByDateAsc(events.map((e) => normalizeTsdbEvent(e, 'football')));
}

export async function getRecentResults(leagueId: string): Promise<TsdbEvent[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventspastleague.php?id=${leagueId}`
  );
  return data.events ?? [];
}

export interface StandingsResult {
  rows: TsdbTableRow[];
  /** True when the full-season table wasn't available (e.g. very early in
   *  a new season, or a cup competition mid-knockout-stage) and this was
   *  reconstructed from recent results instead. */
  isFallback: boolean;
}

export async function getStandings(leagueId: string): Promise<StandingsResult> {
  try {
    const data = await fetchJson<TsdbTableResponse>(
      `${SPORTSDB_BASE}/lookuptable.php?l=${leagueId}&s=${CURRENT_SEASON.football}`
    );
    const rows = data.table ?? [];
    if (rows.length > 0) {
      return { rows: rows.sort((a, b) => Number(a.intRank) - Number(b.intRank)), isFallback: false };
    }
  } catch {
    // fall through to the results-derived table below
  }

  const results = await getRecentResults(leagueId);
  return { rows: buildStandingsFromResults(results), isFallback: true };
}

export async function getEvent(eventId: string): Promise<TsdbEvent | null> {
  const data = await fetchJson<TsdbEventsResponse>(`${SPORTSDB_BASE}/lookupevent.php?id=${eventId}`);
  return data.events?.[0] ?? null;
}
