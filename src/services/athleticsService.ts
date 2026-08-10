import { LEAGUE_IDS, SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type { TsdbEvent, TsdbEventsResponse } from '../types/football';
import { normalizeTsdbEvent } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';

const LEAGUE_ID = LEAGUE_IDS.athletics;

export async function getUpcomingMeets(): Promise<NormalizedFixture[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventsnextleague.php?id=${LEAGUE_ID}`
  );
  const events = data.events ?? [];
  return sortByDateAsc(events.map((e) => normalizeTsdbEvent(e, 'athletics')));
}

export async function getPastMeets(): Promise<TsdbEvent[]> {
  const data = await fetchJson<TsdbEventsResponse>(
    `${SPORTSDB_BASE}/eventspastleague.php?id=${LEAGUE_ID}`
  );
  return data.events ?? [];
}

export async function getEvent(eventId: string): Promise<TsdbEvent | null> {
  const data = await fetchJson<TsdbEventsResponse>(`${SPORTSDB_BASE}/lookupevent.php?id=${eventId}`);
  return data.events?.[0] ?? null;
}
