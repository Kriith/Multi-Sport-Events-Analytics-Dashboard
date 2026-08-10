import { F1_BASE, F1_SEASON } from '../config/api.config';
import { fetchJson } from './httpClient';
import type { NormalizedFixture } from '../types/common';
import type {
  ErgastConstructorStanding,
  ErgastConstructorStandingsTable,
  ErgastDriverStanding,
  ErgastDriverStandingsTable,
  ErgastRace,
  ErgastRaceTable,
} from '../types/f1';
import { normalizeErgastRace } from '../utils/normalize';
import { sortByDateAsc } from '../utils/date';

export async function getSeasonSchedule(): Promise<ErgastRace[]> {
  const data = await fetchJson<ErgastRaceTable>(`${F1_BASE}/${F1_SEASON}.json`);
  return data.MRData.RaceTable.Races;
}

export async function getRace(season: string, round: string): Promise<ErgastRace | null> {
  const data = await fetchJson<ErgastRaceTable>(`${F1_BASE}/${season}/${round}.json`);
  return data.MRData.RaceTable.Races[0] ?? null;
}

export async function getUpcomingRaces(): Promise<NormalizedFixture[]> {
  const races = await getSeasonSchedule();
  const now = Date.now();
  const upcoming = races.filter((r) => new Date(`${r.date}T${r.time ?? '00:00:00Z'}`).getTime() >= now - 1000 * 60 * 60 * 6);
  const fixtures = (upcoming.length ? upcoming : races.slice(-5)).map(normalizeErgastRace);
  return sortByDateAsc(fixtures);
}

export async function getDriverStandings(): Promise<ErgastDriverStanding[]> {
  const data = await fetchJson<ErgastDriverStandingsTable>(`${F1_BASE}/${F1_SEASON}/driverStandings.json`);
  return data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];
}

export async function getConstructorStandings(): Promise<ErgastConstructorStanding[]> {
  const data = await fetchJson<ErgastConstructorStandingsTable>(`${F1_BASE}/${F1_SEASON}/constructorStandings.json`);
  return data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings ?? [];
}
