import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  accentHex?: string;
  right?: ReactNode;
}

export default function SectionHeader({ eyebrow, title, accentHex = '#8B95A5', right }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        {eyebrow && (
          <p
            className="font-mono text-[11px] uppercase tracking-widest2 mb-1.5"
            style={{ color: accentHex }}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl leading-none tracking-wide text-ink">{title}</h2>
      </div>
      {right}
    </div>
  );
}
