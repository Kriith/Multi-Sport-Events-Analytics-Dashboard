import { useAsync } from '../hooks/useAsync';
import * as basketballService from '../services/basketballService';
import PageContainer from '../components/layout/PageContainer';
import SportPageHeader from '../components/layout/SportPageHeader';
import SectionHeader from '../components/common/SectionHeader';
import FixtureList from '../components/fixtures/FixtureList';
import StandingsTable from '../components/standings/StandingsTable';
import StatCard from '../components/common/StatCard';
import BarChartCard from '../components/analytics/BarChartCard';
import PieChartCard from '../components/analytics/PieChartCard';
import { SPORTS } from '../utils/sportMeta';
import { leagueOutcomeSplit, topByGoalsFor, topByWins } from '../utils/analytics';

const meta = SPORTS.basketball;

export default function Basketball() {
  const fixturesState = useAsync(basketballService.getUpcomingFixtures, []);
  const standingsState = useAsync(basketballService.getStandings, []);

  const table = standingsState.data?.rows ?? [];
  const isFallback = standingsState.data?.isFallback ?? false;
  const leader = [...table].sort((a, b) => Number(b.intWin) - Number(a.intWin))[0];
  const totalGames = table.reduce((sum, r) => sum + Number(r.intPlayed), 0);

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard label="Pace-setter" value={leader ? leader.strTeam : '—'} hint={leader ? `${leader.intWin}-${leader.intLoss}` : undefined} accentHex={meta.hex} />
        <StatCard label="Teams" value={String(table.length || 30)} hint="NBA" accentHex={meta.hex} />
        <StatCard label="Games played" value={String(totalGames || '—')} hint="League-wide" accentHex={meta.hex} />
        <StatCard label="Next fixtures" value={String(fixturesState.data?.length ?? '—')} hint="Scheduled" accentHex={meta.hex} />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Gameday" title="Upcoming fixtures" accentHex={meta.hex} />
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
            TheSportsDB doesn't serve a full NBA table on its free tier, so this is built from the most
            recently completed games instead of the full season.
          </p>
        )}
        <StandingsTable
          rows={table}
          loading={standingsState.loading}
          error={standingsState.error}
          onRetry={standingsState.reload}
          accentHex={meta.hex}
          playedColumnLabel="GP"
        />
      </section>

      <section>
        <SectionHeader eyebrow="Season data" title="Analytics" accentHex={meta.hex} />
        {table.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <BarChartCard title="Wins — top 8" data={topByWins(table, 8)} accentHex={meta.hex} />
            <BarChartCard title="Points for — top 6" data={topByGoalsFor(table, 6)} accentHex={meta.hex} layout="horizontal" />
            <PieChartCard
              title="League-wide results"
              subtitle="Across all teams this season"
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
