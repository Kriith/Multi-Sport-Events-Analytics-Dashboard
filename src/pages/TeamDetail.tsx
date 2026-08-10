import { Link, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { getTeam } from '../services/teamService';
import PageContainer from '../components/layout/PageContainer';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import type { SportKey } from '../types/common';

export default function TeamDetail() {
  const { sport = '', teamId = '' } = useParams<{ sport: string; teamId: string }>();
  const { theme } = useTheme();
  const validSport = (Object.keys(SPORTS) as SportKey[]).includes(sport as SportKey) ? (sport as SportKey) : null;
  const meta = validSport ? SPORTS[validSport] : null;
  const color = meta ? accentText(meta, theme) : '#8B95A5';

  const { data: team, loading, error, reload } = useAsync(() => getTeam(teamId), [teamId]);

  return (
    <PageContainer>
      <Link
        to={meta?.path ?? '/'}
        className="inline-flex items-center gap-1.5 text-ink-dim hover:text-ink text-xs font-mono uppercase tracking-widest2 mb-8"
      >
        ← Back to {meta?.label ?? 'home'}
      </Link>

      {loading && <Loader label="Fetching team" accent={color} />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !team && <EmptyState message="This team couldn't be found on the free-tier feed." />}

      {!loading && !error && team && (
        <article>
          <div className="flex items-center gap-5 mb-8">
            {team.strBadge && <img src={team.strBadge} alt="" className="h-20 w-20 object-contain" loading="lazy" />}
            <div>
              {meta && (
                <p className="font-mono text-xs uppercase tracking-widest2 mb-1.5" style={{ color }}>
                  {meta.tagline}
                </p>
              )}
              <h1 className="font-display text-5xl leading-none text-ink">{team.strTeam}</h1>
            </div>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {team.strStadium && <Fact label="Stadium" value={team.strStadium} />}
            {team.strCountry && <Fact label="Country" value={team.strCountry} />}
            {team.intFormedYear && <Fact label="Founded" value={team.intFormedYear} />}
            {team.strLeague && <Fact label="League" value={team.strLeague} />}
          </dl>

          {team.strWebsite && (
            <a
              href={team.strWebsite.startsWith('http') ? team.strWebsite : `https://${team.strWebsite}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest2 border border-base-hairline rounded px-4 py-2 text-ink hover:border-ink-faint transition-colors mt-8"
            >
              Official site (opens in a new tab) →
            </a>
          )}
        </article>
      )}
    </PageContainer>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-base-panel border border-base-hairline rounded-md p-4">
      <dt className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint mb-1.5">{label}</dt>
      <dd className="text-ink text-sm font-medium">{value}</dd>
    </div>
  );
}
