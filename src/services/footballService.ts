import { CURRENT_SEASON, LEAGUE_IDS, SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type { TsdbEvent, TsdbEventsResponse, TsdbTableResponse, TsdbTableRow } from '../types/football';
import { normalizeTsdbEvent } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';
import { buildStandingsFromResults } from '../utils/standingsFallback';

const LEAGUE_ID = LEAGUE_IDS.football;

export async function getUpcomingFixtures(): Promise<NormalizedFixture[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventsnextleague.php?id=${LEAGUE_ID}`
  );
  const events = data.events ?? [];
  return sortByDateAsc(events.map((e) => normalizeTsdbEvent(e, 'football')));
}

export async function getRecentResults(): Promise<TsdbEvent[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventspastleague.php?id=${LEAGUE_ID}`
  );
  return data.events ?? [];
}

export interface StandingsResult {
  rows: TsdbTableRow[];
  /** True when the full-season table wasn't available (e.g. very early in
   *  a new season) and this was reconstructed from recent results instead. */
  isFallback: boolean;
}

export async function getStandings(): Promise<StandingsResult> {
  try {
    const data = await fetchJson<TsdbTableResponse>(
      `${SPORTSDB_BASE}/lookuptable.php?l=${LEAGUE_ID}&s=${CURRENT_SEASON.football}`
    );
    const rows = data.table ?? [];
    if (rows.length > 0) {
      return { rows: rows.sort((a, b) => Number(a.intRank) - Number(b.intRank)), isFallback: false };
    }
  } catch {
    // fall through to the results-derived table below
  }

  const results = await getRecentResults();
  return { rows: buildStandingsFromResults(results), isFallback: true };
}
