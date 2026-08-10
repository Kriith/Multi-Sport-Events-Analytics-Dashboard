// Shapes returned by TheSportsDB v1 for soccer endpoints (subset actually used).

export interface TsdbEvent {
  idEvent: string;
  strEvent: string;
  strLeague: string;
  idLeague?: string;
  strSeason?: string;
  strHomeTeam: string;
  strAwayTeam: string;
  idHomeTeam?: string;
  idAwayTeam?: string;
  strHomeTeamBadge?: string;
  strAwayTeamBadge?: string;
  intHomeScore: string | null;
  intAwayScore: string | null;
  dateEvent: string; // YYYY-MM-DD
  strTime: string | null; // HH:mm:ss
  strVenue?: string;
  strStatus?: string;
  strThumb?: string;
}

export interface TsdbEventsResponse {
  events: TsdbEvent[] | null;
}

export interface TsdbTeam {
  idTeam: string;
  strTeam: string;
  strBadge?: string;
  strStadium?: string;
  strStadiumThumb?: string;
  strCountry?: string;
  intFormedYear?: string;
  strLeague?: string;
  strWebsite?: string;
}

export interface TsdbTeamsResponse {
  teams: TsdbTeam[] | null;
}

export interface TsdbTableRow {
  idTeam: string;
  strTeam: string;
  strBadge?: string;
  intRank: string;
  intPlayed: string;
  intWin: string;
  intDraw: string;
  intLoss: string;
  intGoalsFor: string;
  intGoalsAgainst: string;
  intGoalDifference: string;
  intPoints: string;
}

export interface TsdbTableResponse {
  table: TsdbTableRow[] | null;
}
