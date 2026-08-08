import type { NormalizedFixture, SportKey } from '../types/common';
import type { TsdbEvent } from '../types/football';
import type { ErgastRace } from '../types/f1';

/** TheSportsDB event -> NormalizedFixture (used for football, basketball, athletics). */
export function normalizeTsdbEvent(ev: TsdbEvent, sport: SportKey): NormalizedFixture {
  const isTeamSport = sport === 'football' || sport === 'basketball';
  return {
    id: ev.idEvent,
    sport,
    competition: ev.strLeague,
    title: isTeamSport ? `${ev.strHomeTeam} vs ${ev.strAwayTeam}` : ev.strEvent,
    subtitle: ev.strSeason,
    venue: ev.strVenue,
    date: ev.dateEvent,
    time: ev.strTime ? ev.strTime.slice(0, 5) : undefined,
    status: ev.intHomeScore !== null ? 'finished' : 'upcoming',
    homeLabel: isTeamSport ? ev.strHomeTeam : undefined,
    awayLabel: isTeamSport ? ev.strAwayTeam : undefined,
    homeBadge: ev.strHomeTeamBadge,
    awayBadge: ev.strAwayTeamBadge,
  };
}

/** Ergast/Jolpica race -> NormalizedFixture. */
export function normalizeErgastRace(race: ErgastRace): NormalizedFixture {
  return {
    id: `${race.season}-${race.round}`,
    sport: 'f1',
    competition: 'FIA Formula 1 World Championship',
    title: race.raceName,
    subtitle: `Round ${race.round}`,
    venue: `${race.Circuit.circuitName}, ${race.Circuit.Location.locality}, ${race.Circuit.Location.country}`,
    date: race.date,
    time: race.time ? race.time.replace('Z', '').slice(0, 5) : undefined,
    status: 'upcoming',
  };
}
