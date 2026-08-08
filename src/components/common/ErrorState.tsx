interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="border border-dashed border-base-hairline rounded-md py-10 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest2 text-sport-athletics mb-2">Signal lost</p>
      <p className="text-ink-dim text-sm max-w-sm mx-auto">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 text-xs font-mono uppercase tracking-widest2 border border-base-hairline rounded px-4 py-2 text-ink hover:border-ink-dim transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
