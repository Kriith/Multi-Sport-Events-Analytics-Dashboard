import { Link, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import * as footballService from '../services/footballService';
import PageContainer from '../components/layout/PageContainer';
import SectionHeader from '../components/common/SectionHeader';
import FixtureList from '../components/fixtures/FixtureList';
import StandingsTable from '../components/standings/StandingsTable';
import StatCard from '../components/common/StatCard';
import BarChartCard from '../components/analytics/BarChartCard';
import PieChartCard from '../components/analytics/PieChartCard';
import EmptyState from '../components/common/EmptyState';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import { findFootballLeague } from '../config/api.config';
import { averagePointsPerGame, leagueOutcomeSplit, topByGoalsFor, topByPoints } from '../utils/analytics';

const meta = SPORTS.football;

export default function LeaguePage() {
  const { league: slug = '' } = useParams<{ league: string }>();
  const { theme } = useTheme();
  const color = accentText(meta, theme);
  const league = findFootballLeague(slug);

  const fixturesState = useAsync(() => (league ? footballService.getUpcomingFixtures(league.id) : Promise.resolve([])), [league?.id]);
  const standingsState = useAsync(() => (league ? footballService.getStandings(league.id) : Promise.resolve({ rows: [], isFallback: false })), [league?.id]);

  if (!league) {
    return (
      <PageContainer>
        <EmptyState message="Unknown competition." />
        <div className="mt-6">
          <Link to="/football" className="font-mono text-xs uppercase tracking-widest2 text-ink-dim hover:text-ink">
            ← All competitions
          </Link>
        </div>
      </PageContainer>
    );
  }

  const table = standingsState.data?.rows ?? [];
  const isFallback = standingsState.data?.isFallback ?? false;
  const leader = table[0];
  const avgPts = averagePointsPerGame(table);

  return (
    <PageContainer>
      <Link to="/football" className="inline-flex items-center gap-1.5 text-ink-dim hover:text-ink text-xs font-mono uppercase tracking-widest2 mb-6">
        ← All competitions
      </Link>

      <div className="mb-10 pb-8 border-b border-base-hairline">
        <p className="font-mono text-xs uppercase tracking-widest2 mb-2" style={{ color }}>
          {league.country}
          {league.isCup ? ' · Cup competition' : ''}
        </p>
        <h1 className="font-display text-6xl sm:text-7xl leading-none tracking-wide text-ink">{league.name}</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard label="Table leader" value={leader ? leader.strTeam : '—'} hint={leader ? `${leader.intPoints} pts` : undefined} accentHex={color} to={leader ? `/team/football/${leader.idTeam}` : undefined} />
        <StatCard label="Clubs" value={String(table.length || '—')} accentHex={color} />
        <StatCard label="Avg pts / game" value={avgPts ? avgPts.toFixed(2) : '—'} accentHex={color} />
        <StatCard label="Next fixtures" value={String(fixturesState.data?.length ?? '—')} hint="Scheduled" accentHex={color} />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Matchday" title="Upcoming fixtures" accentHex={color} />
        <FixtureList
          fixtures={fixturesState.data}
          loading={fixturesState.loading}
          error={fixturesState.error}
          onRetry={fixturesState.reload}
          accentHex={color}
          limit={6}
        />
      </section>

      <section className="mb-16">
        <SectionHeader eyebrow="Table" title="Standings" accentHex={color} />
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
          accentHex={color}
          sport="football"
        />
      </section>

      <section>
        <SectionHeader eyebrow="Season data" title="Analytics" accentHex={color} />
        {table.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <BarChartCard title="Points — top 8" data={topByPoints(table, 8)} accentHex={color} />
            <BarChartCard title="Goals scored — top 6" data={topByGoalsFor(table, 6)} accentHex={color} layout="horizontal" />
            <PieChartCard
              title="League-wide results"
              subtitle="Across all clubs this season"
              data={leagueOutcomeSplit(table, { win: color, draw: '#8B95A5', loss: '#3A4250' })}
            />
          </div>
        ) : (
          !standingsState.loading && <p className="text-ink-dim text-sm">Analytics will appear once standings are available.</p>
        )}
      </section>
    </PageContainer>
  );
}
