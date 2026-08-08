import { useAsync } from '../hooks/useAsync';
import * as footballService from '../services/footballService';
import PageContainer from '../components/layout/PageContainer';
import SportPageHeader from '../components/layout/SportPageHeader';
import SectionHeader from '../components/common/SectionHeader';
import FixtureList from '../components/fixtures/FixtureList';
import StandingsTable from '../components/standings/StandingsTable';
import StatCard from '../components/common/StatCard';
import BarChartCard from '../components/analytics/BarChartCard';
import PieChartCard from '../components/analytics/PieChartCard';
import { SPORTS } from '../utils/sportMeta';
import { averagePointsPerGame, leagueOutcomeSplit, topByGoalsFor, topByPoints } from '../utils/analytics';

const meta = SPORTS.football;

export default function Football() {
  const fixturesState = useAsync(footballService.getUpcomingFixtures, []);
  const standingsState = useAsync(footballService.getStandings, []);

  const table = standingsState.data?.rows ?? [];
  const isFallback = standingsState.data?.isFallback ?? false;
  const leader = table[0];
  const avgPts = averagePointsPerGame(table);

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard label="Table leader" value={leader ? leader.strTeam : '—'} hint={leader ? `${leader.intPoints} pts` : undefined} accentHex={meta.hex} />
        <StatCard label="Clubs" value={String(table.length || 20)} hint="Premier League" accentHex={meta.hex} />
        <StatCard label="Avg pts / game" value={avgPts ? avgPts.toFixed(2) : '—'} accentHex={meta.hex} />
        <StatCard
          label="Next fixtures"
          value={String(fixturesState.data?.length ?? '—')}
          hint="Scheduled"
          accentHex={meta.hex}
        />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Matchday" title="Upcoming fixtures" accentHex={meta.hex} />
        <FixtureList
          fixtures={fixturesState.data}
          loading={fixturesState.loading}
          error={fixturesState.error}
          onRetry={fixturesState.reload}
          accentHex={meta.hex}
          limit={6}
        />
      </section>

      <section className="mb-16">
        <SectionHeader eyebrow="Table" title="Standings" accentHex={meta.hex} />
        {isFallback && !standingsState.loading && table.length > 0 && (
          <p className="text-ink-faint text-xs mb-4 -mt-2">
            The full-season table isn't published yet, so this is built from the most recently completed
            fixtures instead.
          </p>
        )}
        <StandingsTable
          rows={table}
          loading={standingsState.loading}
          error={standingsState.error}
          onRetry={standingsState.reload}
          accentHex={meta.hex}
        />
      </section>

      <section>
        <SectionHeader eyebrow="Season data" title="Analytics" accentHex={meta.hex} />
        {table.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <BarChartCard title="Points — top 8" data={topByPoints(table, 8)} accentHex={meta.hex} />
            <BarChartCard title="Goals scored — top 6" data={topByGoalsFor(table, 6)} accentHex={meta.hex} layout="horizontal" />
            <PieChartCard
              title="League-wide results"
              subtitle="Across all clubs this season"
              data={leagueOutcomeSplit(table, { win: meta.hex, draw: '#8B95A5', loss: '#3A4250' })}
            />
          </div>
        ) : (
          !standingsState.loading && <p className="text-ink-dim text-sm">Analytics will appear once standings are available.</p>
        )}
      </section>
    </PageContainer>
  );
}
