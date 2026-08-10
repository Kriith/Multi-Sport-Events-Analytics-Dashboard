import { Link } from 'react-router-dom';

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  accentHex: string;
  to?: string;
  ariaLabel?: string;
}

export default function StatCard({ label, value, hint, accentHex, to, ariaLabel }: StatCardProps) {
  const content = (
    <>
      <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: accentHex }} aria-hidden="true" />
      <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint mb-2">{label}</p>
      <p className="font-display text-3xl text-ink leading-none">{value}</p>
      {hint && <p className="text-xs text-ink-dim mt-2">{hint}</p>}
    </>
  );

  const className =
    'relative bg-base-panel border border-base-hairline rounded-md pl-4 pr-5 py-4 overflow-hidden block';

  if (to) {
    return (
      <Link to={to} className={`${className} hover:border-ink-faint focus-visible:border-ink-faint transition-colors`} aria-label={ariaLabel ?? `${label}: ${value}. ${hint ?? ''}`}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
