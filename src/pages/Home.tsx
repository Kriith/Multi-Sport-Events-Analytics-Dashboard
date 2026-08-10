import { Link } from 'react-router-dom';
import { useAllUpcomingFixtures } from '../hooks/useAllUpcomingFixtures';
import Ticker from '../components/fixtures/Ticker';
import FixtureCard from '../components/fixtures/FixtureCard';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { SPORTS, SPORT_ORDER, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import PageContainer from '../components/layout/PageContainer';

export default function Home() {
  const { data: fixtures, loading, error, reload } = useAllUpcomingFixtures();
  const { theme } = useTheme();

  return (
    <>
      <section className="border-b border-base-hairline">
        <PageContainer>
          <div className="pb-2">
            <p className="font-mono text-xs uppercase tracking-widest2 mb-3" style={{ color: accentText(SPORTS.athletics, theme) }}>
              Four sports · One scoreboard
            </p>
            <h1 className="font-display text-6xl sm:text-8xl leading-[0.92] tracking-wide text-ink max-w-3xl">
              EVERY FIXTURE.
              <br />
              EVERY STANDING.
              <br />
              ONE FEED.
            </h1>
            <p className="text-ink-dim max-w-lg mt-6 text-base">
              Live upcoming fixtures, league tables and analytics for athletics, basketball,
              Formula&nbsp;1 and football — pulled straight from public REST APIs, no backend in between.
              Tap any fixture, stat or team to dig into its analytics.
            </p>
          </div>
        </PageContainer>
      </section>

      {!loading && !error && fixtures && <Ticker fixtures={fixtures.slice(0, 10)} />}

      <PageContainer>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-3xl tracking-wide text-ink">Upcoming across every sport</h2>
        </div>

        {loading && <Loader label="Fetching fixtures" />}
        {error && <ErrorState message={error} onRetry={reload} />}
        {!loading && !error && fixtures && fixtures.length === 0 && (
          <EmptyState message="Nothing scheduled right now — check back soon." />
        )}
        {!loading && !error && fixtures && fixtures.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {fixtures.slice(0, 9).map((f) => (
              <FixtureCard key={f.id} fixture={f} showSportTag />
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPORT_ORDER.map((key) => {
            const meta = SPORTS[key];
            const color = accentText(meta, theme);
            const sportFixtures = (fixtures ?? []).filter((f) => f.sport === key).slice(0, 2);
            return (
              <Link
                key={key}
                to={meta.path}
                className="group relative bg-base-panel border border-base-hairline rounded-md p-5 flex flex-col justify-between min-h-[180px] hover:border-ink-faint focus-visible:border-ink-faint transition-colors overflow-hidden"
              >
                <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: color }} aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest2 mb-1" style={{ color }}>
                    {meta.tagline}
                  </p>
                  <p className="font-display text-2xl text-ink leading-none">{meta.label}</p>
                </div>
                <div className="mt-4 space-y-1">
                  {sportFixtures.length === 0 && <p className="text-ink-faint text-xs">No fixtures yet</p>}
                  {sportFixtures.map((f) => (
                    <p key={f.id} className="text-ink-dim text-xs truncate">
                      {f.title}
                    </p>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint mt-4 group-hover:text-ink transition-colors">
                  View page →
                </span>
              </Link>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
