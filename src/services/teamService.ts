import { SPORTSDB_BASE } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { TsdbTeam, TsdbTeamsResponse } from '../types/football';

export async function getTeam(teamId: string): Promise<TsdbTeam | null> {
  const data = await fetchJson<TsdbTeamsResponse>(`${SPORTSDB_BASE}/lookupteam.php?id=${teamId}`);
  return data.teams?.[0] ?? null;
}
