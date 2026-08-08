import type { NormalizedFixture } from '../../types/common';
import { SPORTS } from '../../utils/sportMeta';
import { toDate, friendlyDay, friendlyTime } from '../../utils/date';

interface FixtureCardProps {
  fixture: NormalizedFixture;
  showSportTag?: boolean;
}

export default function FixtureCard({ fixture, showSportTag = false }: FixtureCardProps) {
  const meta = SPORTS[fixture.sport];
  const date = toDate(fixture.date, fixture.time ? `${fixture.time}:00` : undefined);
  const isTeamMatch = Boolean(fixture.homeLabel && fixture.awayLabel);

  return (
    <article className="relative bg-base-panel border border-base-hairline rounded-md pl-4 pr-4 py-4 flex flex-col gap-3 hover:border-ink-faint transition-colors">
      <span className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-md" style={{ backgroundColor: meta.hex }} />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {showSportTag && (
            <span
              className="font-mono text-[10px] uppercase tracking-widest2 px-1.5 py-0.5 rounded border shrink-0"
              style={{ color: meta.hex, borderColor: `${meta.hex}55` }}
            >
              {meta.shortLabel}
            </span>
          )}
          <span className="text-ink-faint text-xs truncate">{fixture.competition}</span>
        </div>
        <span className="font-mono text-[11px] text-ink-dim shrink-0">{friendlyDay(date)}</span>
      </div>

      {isTeamMatch ? (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            {fixture.homeBadge && (
              <img src={fixture.homeBadge} alt="" className="h-6 w-6 object-contain shrink-0" loading="lazy" />
            )}
            <span className="text-ink text-sm font-medium truncate">{fixture.homeLabel}</span>
          </div>
          <span className="font-mono text-xs text-ink-faint shrink-0">vs</span>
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
        <span className="font-mono shrink-0">{friendlyTime(date, Boolean(fixture.time))}</span>
      </div>
    </article>
  );
}
