import { useAsync } from './useAsync';
import * as football from '../services/footballService';
import * as basketball from '../services/basketballService';
import * as athletics from '../services/athleticsService';
import * as f1 from '../services/f1Service';
import type { NormalizedFixture } from '../types/common';
import { sortByDateAsc } from '../utils/date';
import { FOOTBALL_LEAGUES } from '../config/api.config';

async function loadAll(): Promise<NormalizedFixture[]> {
  const results = await Promise.allSettled([
    ...FOOTBALL_LEAGUES.map((l) => football.getUpcomingFixtures(l.id)),
    basketball.getUpcomingFixtures(),
    athletics.getUpcomingMeets(),
    f1.getUpcomingRaces(),
  ]);

  const fixtures: NormalizedFixture[] = [];
  for (const r of results) {
    if (r.status === 'fulfilled') fixtures.push(...r.value);
  }
  return sortByDateAsc(fixtures);
}

export function useAllUpcomingFixtures() {
  return useAsync(loadAll, []);
}
