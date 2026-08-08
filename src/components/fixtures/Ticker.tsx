import type { NormalizedFixture } from '../../types/common';
import { SPORTS } from '../../utils/sportMeta';
import { toDate, friendlyDay } from '../../utils/date';

interface TickerProps {
  fixtures: NormalizedFixture[];
}

function TickerItem({ f }: { f: NormalizedFixture }) {
  const meta = SPORTS[f.sport];
  const date = toDate(f.date, f.time ? `${f.time}:00` : undefined);
  return (
    <span className="inline-flex items-center gap-2.5 px-6 py-3 shrink-0">
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.hex }} />
      <span className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">{meta.shortLabel}</span>
      <span className="text-ink text-sm">{f.title}</span>
      <span className="font-mono text-[11px] text-ink-dim">{friendlyDay(date)}</span>
    </span>
  );
}

export default function Ticker({ fixtures }: TickerProps) {
  if (fixtures.length === 0) return null;
  // Duplicate the list so the CSS animation (-50%) loops seamlessly.
  const doubled = [...fixtures, ...fixtures];

  return (
    <div className="relative border-y border-base-hairline bg-base-panel overflow-hidden">
      <div className="flex w-max animate-ticker divide-x divide-base-hairline">
        {doubled.map((f, i) => (
          <TickerItem key={`${f.id}-${i}`} f={f} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-base-panel to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-base-panel to-transparent" />
    </div>
  );
}
