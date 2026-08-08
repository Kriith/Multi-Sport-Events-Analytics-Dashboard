import type { TsdbEvent, TsdbTableRow } from '../types/football';
import type { ErgastDriverStanding, ErgastConstructorStanding } from '../types/f1';
import type { BarDatum } from '../components/analytics/BarChartCard';
import type { PieDatum } from '../components/analytics/PieChartCard';

// ---------- Team-sport tables (football / basketball) ----------

export function topByPoints(table: TsdbTableRow[], count: number): BarDatum[] {
  return table
    .slice(0, count)
    .map((r) => ({ label: shortenTeamName(r.strTeam), value: Number(r.intPoints) }));
}

export function topByGoalsFor(table: TsdbTableRow[], count: number): BarDatum[] {
  return [...table]
    .sort((a, b) => Number(b.intGoalsFor) - Number(a.intGoalsFor))
    .slice(0, count)
    .map((r) => ({ label: shortenTeamName(r.strTeam), value: Number(r.intGoalsFor) }));
}

export function topByWins(table: TsdbTableRow[], count: number): BarDatum[] {
  return [...table]
    .sort((a, b) => Number(b.intWin) - Number(a.intWin))
    .slice(0, count)
    .map((r) => ({ label: shortenTeamName(r.strTeam), value: Number(r.intWin) }));
}

export function leagueOutcomeSplit(table: TsdbTableRow[], colors: { win: string; draw: string; loss: string }): PieDatum[] {
  const totals = table.reduce(
    (acc, r) => {
      acc.win += Number(r.intWin);
      acc.draw += Number(r.intDraw);
      acc.loss += Number(r.intLoss);
      return acc;
    },
    { win: 0, draw: 0, loss: 0 }
  );
  return [
    { label: 'Wins', value: totals.win, color: colors.win },
    { label: 'Draws', value: totals.draw, color: colors.draw },
    { label: 'Losses', value: totals.loss, color: colors.loss },
  ];
}

export function averagePointsPerGame(table: TsdbTableRow[]): number {
  if (table.length === 0) return 0;
  const totalPoints = table.reduce((sum, r) => sum + Number(r.intPoints), 0);
  const totalPlayed = table.reduce((sum, r) => sum + Number(r.intPlayed), 0);
  return totalPlayed === 0 ? 0 : Math.round((totalPoints / totalPlayed) * 100) / 100;
}

function shortenTeamName(name: string): string {
  return name.length > 12 ? `${name.slice(0, 11)}…` : name;
}

// ---------- F1 ----------

export function driverPointsChart(standings: ErgastDriverStanding[], count: number): BarDatum[] {
  return standings.slice(0, count).map((s) => ({ label: s.Driver.familyName, value: Number(s.points) }));
}

export function constructorPointsChart(standings: ErgastConstructorStanding[], count: number): BarDatum[] {
  return standings.slice(0, count).map((s) => ({ label: s.Constructor.name, value: Number(s.points) }));
}

export function constructorShare(standings: ErgastConstructorStanding[], palette: string[]): PieDatum[] {
  const top = standings.slice(0, palette.length);
  return top.map((s, i) => ({ label: s.Constructor.name, value: Number(s.points), color: palette[i % palette.length] }));
}

// ---------- Athletics (event/meet based, no table) ----------

export function meetsByMonth(events: TsdbEvent[]): BarDatum[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const month = new Date(e.dateEvent).toLocaleString('en-US', { month: 'short' });
    counts.set(month, (counts.get(month) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([label, value]) => ({ label, value }));
}

export function meetsByCountry(events: TsdbEvent[], palette: string[]): PieDatum[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const country = (e.strVenue?.split(',').pop() || 'Unknown').trim();
    counts.set(country, (counts.get(country) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, value], i) => ({ label, value, color: palette[i % palette.length] }));
}
