import type { TsdbEvent, TsdbTableRow } from '../types/football';

/**
 * TheSportsDB's `lookuptable.php` restricts its `strSeason` parameter to
 * "featured soccer leagues" and can return an empty body for others
 * (notably the NBA). Rather than surface an error, we reconstruct a
 * best-effort table from whatever finished events we already fetched
 * (`eventspastleague.php`, capped at ~15 games on the free tier).
 *
 * This is intentionally partial — it reflects only the games available
 * from that endpoint, not the full season — and callers should label it
 * as such in the UI.
 */
export function buildStandingsFromResults(events: TsdbEvent[]): TsdbTableRow[] {
  interface Row {
    team: string;
    badge?: string;
    played: number;
    win: number;
    draw: number;
    loss: number;
    scored: number;
    conceded: number;
  }

  const rows = new Map<string, Row>();

  const ensure = (team: string, badge?: string): Row => {
    let row = rows.get(team);
    if (!row) {
      row = { team, badge, played: 0, win: 0, draw: 0, loss: 0, scored: 0, conceded: 0 };
      rows.set(team, row);
    }
    return row;
  };

  for (const ev of events) {
    const home = Number(ev.intHomeScore);
    const away = Number(ev.intAwayScore);
    if (ev.intHomeScore === null || ev.intAwayScore === null || Number.isNaN(home) || Number.isNaN(away)) continue;

    const homeRow = ensure(ev.strHomeTeam, ev.strHomeTeamBadge);
    const awayRow = ensure(ev.strAwayTeam, ev.strAwayTeamBadge);

    homeRow.played += 1;
    awayRow.played += 1;
    homeRow.scored += home;
    homeRow.conceded += away;
    awayRow.scored += away;
    awayRow.conceded += home;

    if (home > away) {
      homeRow.win += 1;
      awayRow.loss += 1;
    } else if (home < away) {
      awayRow.win += 1;
      homeRow.loss += 1;
    } else {
      homeRow.draw += 1;
      awayRow.draw += 1;
    }
  }

  return Array.from(rows.values())
    .sort((a, b) => b.win - a.win || b.scored - b.conceded - (a.scored - a.conceded))
    .map((r, i) => ({
      idTeam: r.team,
      strTeam: r.team,
      strBadge: r.badge,
      intRank: String(i + 1),
      intPlayed: String(r.played),
      intWin: String(r.win),
      intDraw: String(r.draw),
      intLoss: String(r.loss),
      intGoalsFor: String(r.scored),
      intGoalsAgainst: String(r.conceded),
      intGoalDifference: String(r.scored - r.conceded),
      intPoints: String(r.win),
    }));
}
