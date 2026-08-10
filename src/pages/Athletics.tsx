import { useAsync } from '../hooks/useAsync';
import * as athleticsService from '../services/athleticsService';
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
import { meetsByCountry, meetsByMonth } from '../utils/analytics';

const meta = SPORTS.athletics;

export default function Athletics() {
  const { theme } = useTheme();
  const color = accentText(meta, theme);
  const palette = [color, '#B36B00', '#5B3FE0', '#137A3E', '#8B95A5', '#5A6472'];

  const upcomingState = useAsync(athleticsService.getUpcomingMeets, []);
  const pastState = useAsync(athleticsService.getPastMeets, []);

  const pastMeets = pastState.data ?? [];
  const nextMeet = upcomingState.data?.[0];

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard
          label="Next meet"
          value={nextMeet ? nextMeet.title : '—'}
          accentHex={color}
          to={nextMeet ? `/fixture/athletics/${nextMeet.id}` : undefined}
        />
        <StatCard label="Upcoming meets" value={String(upcomingState.data?.length ?? '—')} accentHex={color} />
        <StatCard label="Meets this season" value={String(pastMeets.length || '—')} hint="Completed" accentHex={color} />
        <StatCard label="Series" value="Diamond League" hint="World Athletics" accentHex={color} />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Calendar" title="Upcoming meets" accentHex={color} />
        <FixtureList
          fixtures={upcomingState.data}
          loading={upcomingState.loading}
          error={upcomingState.error}
          onRetry={upcomingState.reload}
          accentHex={color}
          limit={6}
          emptyMessage="No meets currently scheduled — the Diamond League calendar runs May to September."
        />
      </section>

      <section>
        <SectionHeader eyebrow="Season data" title="Analytics" accentHex={color} />
        {pastState.loading && <Loader label="Fetching meet history" accent={color} />}
        {pastState.error && <ErrorState message={pastState.error} onRetry={pastState.reload} />}
        {!pastState.loading && !pastState.error && pastMeets.length === 0 && (
          <EmptyState message="No completed meets on record for this season yet." />
        )}
        {!pastState.loading && !pastState.error && pastMeets.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <BarChartCard title="Meets per month" subtitle="Completed this season" data={meetsByMonth(pastMeets)} accentHex={color} />
            <PieChartCard title="Meets by host country" subtitle="Where the season has travelled" data={meetsByCountry(pastMeets, palette)} />
          </div>
        )}
      </section>
    </PageContainer>
  );
}
