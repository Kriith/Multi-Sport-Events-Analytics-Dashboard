import { Link, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import * as footballService from '../services/footballService';
import * as basketballService from '../services/basketballService';
import * as athleticsService from '../services/athleticsService';
import * as f1Service from '../services/f1Service';
import PageContainer from '../components/layout/PageContainer';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { SPORTS, accentText } from '../utils/sportMeta';
import { useTheme } from '../context/ThemeContext';
import { toDate, friendlyDay, friendlyTime } from '../utils/date';
import type { SportKey } from '../types/common';
import type { TsdbEvent } from '../types/football';
import type { ErgastRace } from '../types/f1';

function isTsdbSport(sport: string): sport is 'football' | 'basketball' | 'athletics' {
  return sport === 'football' || sport === 'basketball' || sport === 'athletics';
}

async function loadTsdbEvent(sport: 'football' | 'basketball' | 'athletics', id: string): Promise<TsdbEvent | null> {
  if (sport === 'football') return footballService.getEvent(id);
  if (sport === 'basketball') return basketballService.getEvent(id);
  return athleticsService.getEvent(id);
}

async function loadF1Race(id: string): Promise<ErgastRace | null> {
  const [season, round] = id.split('-');
  if (!season || !round) return null;
  return f1Service.getRace(season, round);
}

export default function FixtureDetail() {
  const { sport = '', id = '' } = useParams<{ sport: string; id: string }>();
  const { theme } = useTheme();
  const validSport = (Object.keys(SPORTS) as SportKey[]).includes(sport as SportKey) ? (sport as SportKey) : null;
  const meta = validSport ? SPORTS[validSport] : null;
  const color = meta ? accentText(meta, theme) : '#8B95A5';

  const isF1 = sport === 'f1';

  const tsdbState = useAsync(
    () => (validSport && isTsdbSport(validSport) ? loadTsdbEvent(validSport, id) : Promise.resolve(null)),
    [validSport, id]
  );
  const f1State = useAsync(() => (isF1 ? loadF1Race(id) : Promise.resolve(null)), [isF1, id]);

  if (!validSport) {
    return (
      <PageContainer>
        <EmptyState message="Unknown sport." />
      </PageContainer>
    );
  }

  const loading = isF1 ? f1State.loading : tsdbState.loading;
  const error = isF1 ? f1State.error : tsdbState.error;
  const reload = isF1 ? f1State.reload : tsdbState.reload;

  return (
    <PageContainer>
      <Link
        to={meta!.path}
        className="inline-flex items-center gap-1.5 text-ink-dim hover:text-ink text-xs font-mono uppercase tracking-widest2 mb-8"
      >
        ← Back to {meta!.label}
      </Link>

      {loading && <Loader label="Fetching fixture" accent={color} />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && isF1 && f1State.data && <F1RaceDetail race={f1State.data} color={color} />}
      {!loading && !error && !isF1 && tsdbState.data && (
        <TsdbEventDetail event={tsdbState.data} sport={validSport} color={color} />
      )}
      {!loading && !error && ((isF1 && !f1State.data) || (!isF1 && !tsdbState.data)) && (
        <EmptyState message="This fixture couldn't be found — it may have been removed from the free-tier feed." />
      )}
    </PageContainer>
  );
}

function TsdbEventDetail({ event, sport, color }: { event: TsdbEvent; sport: SportKey; color: string }) {
  const date = toDate(event.dateEvent, event.strTime ?? undefined);
  const isTeamMatch = Boolean(event.strHomeTeam && event.strAwayTeam && event.idHomeTeam);
  const finished = event.intHomeScore !== null && event.intAwayScore !== null;

  return (
    <article>
      <p className="font-mono text-xs uppercase tracking-widest2 mb-2" style={{ color }}>
        {event.strLeague}
      </p>
      <h1 className="font-display text-4xl sm:text-5xl leading-tight text-ink mb-6">{event.strEvent}</h1>

      {isTeamMatch ? (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 bg-base-panel border border-base-hairline rounded-md p-6 mb-8">
          <TeamBlock name={event.strHomeTeam} badge={event.strHomeTeamBadge} teamId={event.idHomeTeam} sport={sport} align="left" />
          <div className="text-center">
            {finished ? (
              <p className="font-display text-4xl text-ink">
                {event.intHomeScore} <span className="text-ink-faint text-2xl">–</span> {event.intAwayScore}
              </p>
            ) : (
              <p className="font-mono text-sm text-ink-faint uppercase tracking-widest2">vs</p>
            )}
          </div>
          <TeamBlock name={event.strAwayTeam} badge={event.strAwayTeamBadge} teamId={event.idAwayTeam} sport={sport} align="right" />
        </div>
      ) : (
        <div className="bg-base-panel border border-base-hairline rounded-md p-6 mb-8">
          <p className="text-ink text-lg">{event.strEvent}</p>
        </div>
      )}

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Fact label="Date" value={friendlyDay(date)} />
        <Fact label="Time" value={friendlyTime(date, Boolean(event.strTime))} />
        <Fact label="Venue" value={event.strVenue || 'TBC'} />
        <Fact label="Status" value={finished ? 'Finished' : 'Upcoming'} />
      </dl>
    </article>
  );
}

function TeamBlock({
  name,
  badge,
  teamId,
  sport,
  align,
}: {
  name: string;
  badge?: string;
  teamId?: string;
  sport: SportKey;
  align: 'left' | 'right';
}) {
  const content = (
    <div className={`flex flex-col items-center gap-3 ${align === 'right' ? 'text-right' : 'text-left'}`}>
      {badge && <img src={badge} alt="" className="h-14 w-14 object-contain" loading="lazy" />}
      <span className="text-ink font-medium text-sm text-center">{name}</span>
    </div>
  );

  if (!teamId) return content;

  return (
    <Link
      to={`/team/${sport}/${teamId}`}
      className="rounded-md p-2 hover:bg-base-raised focus-visible:bg-base-raised transition-colors"
      aria-label={`View ${name} team page`}
    >
      {content}
    </Link>
  );
}

function F1RaceDetail({ race, color }: { race: ErgastRace; color: string }) {
  const date = toDate(race.date, race.time ? race.time.replace('Z', '') : undefined);
  return (
    <article>
      <p className="font-mono text-xs uppercase tracking-widest2 mb-2" style={{ color }}>
        Round {race.round} · FIA Formula 1 World Championship
      </p>
      <h1 className="font-display text-4xl sm:text-5xl leading-tight text-ink mb-8">{race.raceName}</h1>

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Fact label="Date" value={friendlyDay(date)} />
        <Fact label="Time" value={friendlyTime(date, Boolean(race.time))} />
        <Fact label="Circuit" value={race.Circuit.circuitName} />
        <Fact label="Location" value={`${race.Circuit.Location.locality}, ${race.Circuit.Location.country}`} />
      </dl>

      <Link
        to="/f1"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest2 border border-base-hairline rounded px-4 py-2 text-ink hover:border-ink-faint transition-colors"
      >
        View full driver &amp; constructor standings →
      </Link>
    </article>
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
