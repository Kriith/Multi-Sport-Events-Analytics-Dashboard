import { useAsync } from '../hooks/useAsync';
import * as f1Service from '../services/f1Service';
import PageContainer from '../components/layout/PageContainer';
import SportPageHeader from '../components/layout/SportPageHeader';
import SectionHeader from '../components/common/SectionHeader';
import FixtureList from '../components/fixtures/FixtureList';
import F1StandingsTable from '../components/standings/F1StandingsTable';
import StatCard from '../components/common/StatCard';
import BarChartCard from '../components/analytics/BarChartCard';
import PieChartCard from '../components/analytics/PieChartCard';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import { constructorPointsChart, constructorShare, driverPointsChart } from '../utils/analytics';

const meta = SPORTS.f1;
const CONSTRUCTOR_PALETTE = ['#7B61FF', '#B4A5FF', '#4B3B99', '#FF9F1C', '#2FD672', '#FF4B3E', '#8B95A5', '#5A6472', '#C9BEFF', '#3A4250'];

export default function F1() {
  const { theme } = useTheme();
  const color = accentText(meta, theme);

  const racesState = useAsync(f1Service.getUpcomingRaces, []);
  const driversState = useAsync(f1Service.getDriverStandings, []);
  const constructorsState = useAsync(f1Service.getConstructorStandings, []);

  const drivers = driversState.data ?? [];
  const constructors = constructorsState.data ?? [];
  const championshipLeader = drivers[0];

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        <StatCard
          label="Championship leader"
          value={championshipLeader ? `${championshipLeader.Driver.givenName[0]}. ${championshipLeader.Driver.familyName}` : '—'}
          hint={championshipLeader ? `${championshipLeader.points} pts` : undefined}
          accentHex={color}
        />
        <StatCard
          label="Leading team"
          value={constructors[0]?.Constructor.name ?? '—'}
          hint={constructors[0] ? `${constructors[0].points} pts` : undefined}
          accentHex={color}
        />
        <StatCard label="Grids" value={String(drivers.length || '—')} hint="Full-time drivers" accentHex={color} />
        <StatCard
          label="Next race"
          value={racesState.data?.[0]?.title ?? '—'}
          hint={`${racesState.data?.length ?? 0} remaining`}
          accentHex={color}
          to={racesState.data?.[0] ? `/fixture/f1/${racesState.data[0].id}` : undefined}
        />
      </div>

      <section className="mb-16">
        <SectionHeader eyebrow="Calendar" title="Upcoming races" accentHex={color} />
        <FixtureList
          fixtures={racesState.data}
          loading={racesState.loading}
          error={racesState.error}
          onRetry={racesState.reload}
          accentHex={color}
          limit={6}
          emptyMessage="No races left on the calendar this season."
        />
      </section>

      <section className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <SectionHeader eyebrow="Championship" title="Drivers" accentHex={color} />
          <F1StandingsTable
            kind="driver"
            rows={driversState.data}
            loading={driversState.loading}
            error={driversState.error}
            onRetry={driversState.reload}
            accentHex={color}
          />
        </div>
        <div>
          <SectionHeader eyebrow="Championship" title="Constructors" accentHex={color} />
          <F1StandingsTable
            kind="constructor"
            rows={constructorsState.data}
            loading={constructorsState.loading}
            error={constructorsState.error}
            onRetry={constructorsState.reload}
            accentHex={color}
          />
        </div>
      </section>

      <section>
        <SectionHeader eyebrow="Season data" title="Analytics" accentHex={color} />
        {drivers.length > 0 || constructors.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <BarChartCard title="Driver points — top 8" data={driverPointsChart(drivers, 8)} accentHex={color} layout="horizontal" />
            <BarChartCard title="Constructor points" data={constructorPointsChart(constructors, 6)} accentHex={color} />
            <PieChartCard title="Constructor points share" subtitle="Top teams this season" data={constructorShare(constructors, CONSTRUCTOR_PALETTE)} />
          </div>
        ) : (
          !driversState.loading && <p className="text-ink-dim text-sm">Analytics will appear once standings are available.</p>
        )}
      </section>
    </PageContainer>
  );
}
