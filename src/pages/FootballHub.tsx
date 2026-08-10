import { Link } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import SportPageHeader from '../components/layout/SportPageHeader';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import { FOOTBALL_LEAGUES } from '../config/api.config';

const meta = SPORTS.football;

export default function FootballHub() {
  const { theme } = useTheme();
  const color = accentText(meta, theme);

  return (
    <PageContainer>
      <SportPageHeader meta={meta} />

      <p className="text-ink-dim max-w-lg mb-10">
        Six competitions, each with its own fixtures, full standings and analytics. Pick a league to dive in.
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FOOTBALL_LEAGUES.map((league) => (
          <li key={league.slug}>
            <Link
              to={`/football/${league.slug}`}
              className="group relative block bg-base-panel border border-base-hairline rounded-md p-5 min-h-[140px] hover:border-ink-faint focus-visible:border-ink-faint transition-colors overflow-hidden"
            >
              <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: color }} aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-widest2 mb-1.5" style={{ color }}>
                {league.country}
                {league.isCup ? ' · Cup competition' : ''}
              </p>
              <p className="font-display text-2xl text-ink leading-none mb-4">{league.name}</p>
              <span className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint group-hover:text-ink transition-colors">
                Fixtures, standings &amp; analytics →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
