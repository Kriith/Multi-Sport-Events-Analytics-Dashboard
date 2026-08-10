import { useAsync } from '../hooks/useAsync';
import * as basketballService from '../services/basketballService';
import PageContainer from '../components/layout/PageContainer';
import SportPageHeader from '../components/layout/SportPageHeader';
import SectionHeader from '../components/common/SectionHeader';
import FixtureList from '../components/fixtures/FixtureList';
import StatCard from '../components/common/StatCard';
import BarChartCard from '../components/analytics/BarChartCard';
import PieChartCard from '../components/analytics/PieChartCard';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import { leagueOutcomeSplit, topByGoalsFor, topByWins } from '../utils/analytics';

const meta = SPORTS.basketball;

export default function Basketball() {
  const { theme } = useTheme();
  const color = accentText(meta, theme);

  const fixturesState = useAsync(basketballService.getUpcomingFixtures, []);
  const formState = useAsync(basketballService.getRecentForm, []);

  const table = formState.data ?? [];
  const leader = [...table].sort((a, b) => Number(b.intWin) - Number(a.intWin))[0];
  const totalGames = table.reduce((sum, r) => sum + Number(r.intPlayed), 0);

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <p className="text-ink-dim max-w-lg -mt-6 mb-10 text-sm">
        TheSportsDB doesn't serve a full NBA standings table on its free tier, so this page
        skips the league table and focuses on fixtures and form from recent results instead.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard
          label="Best recent form"
          value={leader ? leader.strTeam : '—'}
          hint={leader ? `${leader.intWin}-${leader.intLoss} in tracked games` : undefined}
          accentHex={color}
          to={leader ? `/team/basketball/${leader.idTeam}` : undefined}
        />
        <StatCard label="Teams tracked" value={String(table.length || '—')} hint="From recent results" accentHex={color} />
        <StatCard label="Games tracked" value={String(totalGames || '—')} accentHex={color} />
        <StatCard label="Next fixtures" value={String(fixturesState.data?.length ?? '—')} hint="Scheduled" accentHex={color} />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Gameday" title="Upcoming fixtures" accentHex={color} />
        <FixtureList
          fixtures={fixturesState.data}
          loading={fixturesState.loading}
          error={fixturesState.error}
          onRetry={fixturesState.reload}
          accentHex={color}
          limit={6}
        />
      </section>

      <section>
        <SectionHeader eyebrow="Recent results" title="Form guide" accentHex={color} />
        {formState.loading && <Loader label="Fetching recent results" accent={color} />}
        {formState.error && <ErrorState message={formState.error} onRetry={formState.reload} />}
        {!formState.loading && !formState.error && table.length === 0 && (
          <EmptyState message="No recent results are available from the free tier right now." />
        )}
        {!formState.loading && !formState.error && table.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <BarChartCard title="Wins — top 8" data={topByWins(table, 8)} accentHex={color} />
            <BarChartCard title="Points for — top 6" data={topByGoalsFor(table, 6)} accentHex={color} layout="horizontal" />
            <PieChartCard
              title="Results breakdown"
              subtitle="Across tracked recent games"
              data={leagueOutcomeSplit(table, { win: color, draw: '#8B95A5', loss: '#3A4250' })}
            />
          </div>
        )}
      </section>
    </PageContainer>
  );
}
