interface LoaderProps {
  label?: string;
  accent?: string;
}

export default function Loader({ label = 'Loading', accent = '#8B95A5' }: LoaderProps) {
  return (
    <div className="flex items-center gap-3 py-10 justify-center text-ink-dim">
      <span className="flex gap-1.5">
        <span
          className="h-2 w-2 rounded-full animate-pulseDot"
          style={{ backgroundColor: accent, animationDelay: '0ms' }}
        />
        <span
          className="h-2 w-2 rounded-full animate-pulseDot"
          style={{ backgroundColor: accent, animationDelay: '200ms' }}
        />
        <span
          className="h-2 w-2 rounded-full animate-pulseDot"
          style={{ backgroundColor: accent, animationDelay: '400ms' }}
        />
      </span>
      <span className="font-mono text-xs uppercase tracking-widest2">{label}</span>
    </div>
  );
}
