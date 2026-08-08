// Jolpica-F1 (api.jolpi.ca/ergast) is a drop-in, Ergast-compatible JSON API.
// Every response is wrapped in an MRData envelope.

export interface ErgastCircuit {
  circuitId: string;
  circuitName: string;
  Location: { locality: string; country: string; lat: string; long: string };
}

export interface ErgastRace {
  season: string;
  round: string;
  raceName: string;
  Circuit: ErgastCircuit;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm:ssZ
  FirstPractice?: { date: string; time: string };
  Qualifying?: { date: string; time: string };
  Sprint?: { date: string; time: string };
}

export interface ErgastRaceTable {
  MRData: {
    RaceTable: { season: string; Races: ErgastRace[] };
  };
}

export interface ErgastDriver {
  driverId: string;
  code?: string;
  permanentNumber?: string;
  givenName: string;
  familyName: string;
  nationality: string;
}

export interface ErgastConstructor {
  constructorId: string;
  name: string;
  nationality: string;
}

export interface ErgastDriverStanding {
  position: string;
  points: string;
  wins: string;
  Driver: ErgastDriver;
  Constructors: ErgastConstructor[];
}

export interface ErgastDriverStandingsTable {
  MRData: {
    StandingsTable: {
      season: string;
      StandingsLists: [{ round: string; DriverStandings: ErgastDriverStanding[] }] | [];
    };
  };
}

export interface ErgastConstructorStanding {
  position: string;
  points: string;
  wins: string;
  Constructor: ErgastConstructor;
}

export interface ErgastConstructorStandingsTable {
  MRData: {
    StandingsTable: {
      season: string;
      StandingsLists: [{ round: string; ConstructorStandings: ErgastConstructorStanding[] }] | [];
    };
  };
}
