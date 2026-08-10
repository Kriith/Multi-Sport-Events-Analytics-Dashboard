import { Link } from 'react-router-dom';
import type { NormalizedFixture } from '../../types/common';
import { SPORTS, accentText } from '../../utils/sportMeta';
import { useTheme } from '../../context/ThemeContext';
import { toDate, friendlyDay } from '../../utils/date';

interface TickerProps {
  fixtures: NormalizedFixture[];
}

function tickerContent(f: NormalizedFixture, color: string) {
  const meta = SPORTS[f.sport];
  const date = toDate(f.date, f.time ? `${f.time}:00` : undefined);
  return (
    <>
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">{meta.shortLabel}</span>
      <span className="text-ink text-sm">{f.title}</span>
      <span className="font-mono text-[11px] text-ink-dim">{friendlyDay(date)}</span>
    </>
  );
}

export default function Ticker({ fixtures }: TickerProps) {
  const { theme } = useTheme();
  if (fixtures.length === 0) return null;

  return (
    <div className="relative border-y border-base-hairline bg-base-panel overflow-hidden">
      <div className="flex w-max ticker-track divide-x divide-base-hairline" aria-label="Upcoming fixtures ticker" role="region">
        {/* Real, focusable copy — this is what keyboard and screen reader users reach. */}
        {fixtures.map((f) => (
          <Link
            key={f.id}
            to={`/fixture/${f.sport}/${f.id}`}
            className="inline-flex items-center gap-2.5 px-6 py-3 shrink-0 hover:bg-base-raised focus-visible:bg-base-raised transition-colors"
          >
            {tickerContent(f, accentText(SPORTS[f.sport], theme))}
          </Link>
        ))}
        {/* Visual-only duplicate so the marquee loops seamlessly at -50%.
            Not a link, not focusable, and hidden from assistive tech — it
            exists purely to fill the animation, not as extra content. */}
        {fixtures.map((f) => (
          <div key={`dup-${f.id}`} aria-hidden="true" className="inline-flex items-center gap-2.5 px-6 py-3 shrink-0">
            {tickerContent(f, accentText(SPORTS[f.sport], theme))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-base-panel to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-base-panel to-transparent" aria-hidden="true" />
    </div>
  );
}
