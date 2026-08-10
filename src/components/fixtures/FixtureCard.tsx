import { Link } from 'react-router-dom';
import type { NormalizedFixture } from '../../types/common';
import { SPORTS, accentText } from '../../utils/sportMeta';
import { useTheme } from '../../context/ThemeContext';
import { toDate, friendlyDay, friendlyTime } from '../../utils/date';

interface FixtureCardProps {
  fixture: NormalizedFixture;
  showSportTag?: boolean;
}

export default function FixtureCard({ fixture, showSportTag = false }: FixtureCardProps) {
  const { theme } = useTheme();
  const meta = SPORTS[fixture.sport];
  const color = accentText(meta, theme);
  const date = toDate(fixture.date, fixture.time ? `${fixture.time}:00` : undefined);
  const isTeamMatch = Boolean(fixture.homeLabel && fixture.awayLabel);
  const dayLabel = friendlyDay(date);
  const timeLabel = friendlyTime(date, Boolean(fixture.time));

  const accessibleName = isTeamMatch
    ? `${fixture.homeLabel} vs ${fixture.awayLabel}, ${fixture.competition}, ${dayLabel} ${timeLabel !== 'TBC' ? timeLabel : ''}. View analytics.`
    : `${fixture.title}, ${fixture.competition}, ${dayLabel} ${timeLabel !== 'TBC' ? timeLabel : ''}. View analytics.`;

  return (
    <Link
      to={`/fixture/${fixture.sport}/${fixture.id}`}
      aria-label={accessibleName}
      className="group relative block bg-base-panel border border-base-hairline rounded-md pl-4 pr-4 py-4 flex flex-col gap-3 hover:border-ink-faint focus-visible:border-ink-faint transition-colors"
    >
      <span className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-md" style={{ backgroundColor: color }} aria-hidden="true" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {showSportTag && (
            <span
              className="font-mono text-[10px] uppercase tracking-widest2 px-1.5 py-0.5 rounded border shrink-0"
              style={{ color, borderColor: `${color}66` }}
            >
              {meta.shortLabel}
            </span>
          )}
          <span className="text-ink-faint text-xs truncate">{fixture.competition}</span>
        </div>
        <span className="font-mono text-[11px] text-ink-dim shrink-0">{dayLabel}</span>
      </div>

      {isTeamMatch ? (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {fixture.homeBadge && (
              <img src={fixture.homeBadge} alt="" className="h-6 w-6 object-contain shrink-0" loading="lazy" />
            )}
            <span className="text-ink text-sm font-medium truncate">{fixture.homeLabel}</span>
          </div>
          <span className="font-mono text-xs text-ink-faint shrink-0" aria-hidden="true">vs</span>
          <div className="flex items-center gap-2 min-w-0 justify-end text-right">
            <span className="text-ink text-sm font-medium truncate">{fixture.awayLabel}</span>
            {fixture.awayBadge && (
              <img src={fixture.awayBadge} alt="" className="h-6 w-6 object-contain shrink-0" loading="lazy" />
            )}
          </div>
        </div>
      ) : (
        <p className="text-ink text-sm font-medium leading-snug">{fixture.title}</p>
      )}

      <div className="flex items-center justify-between text-xs text-ink-dim pt-2 border-t border-base-hairline">
        <span className="truncate pr-2">{fixture.venue ?? fixture.subtitle ?? '\u00A0'}</span>
        <span className="font-mono shrink-0">{timeLabel}</span>
      </div>
    </Link>
  );
}
