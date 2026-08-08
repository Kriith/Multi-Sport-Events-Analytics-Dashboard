import { CURRENT_SEASON, LEAGUE_IDS, SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type { TsdbEvent, TsdbEventsResponse, TsdbTableResponse, TsdbTableRow } from '../types/football';
import { normalizeTsdbEvent } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';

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

export async function getStandings(): Promise<TsdbTableRow[]> {
  const data = await fetchJson<TsdbTableResponse>(
    `${SPORTSDB_BASE}/lookuptable.php?l=${LEAGUE_ID}&s=${CURRENT_SEASON.basketball}`
  );
  return (data.table ?? []).sort((a, b) => Number(a.intRank) - Number(b.intRank));
}
