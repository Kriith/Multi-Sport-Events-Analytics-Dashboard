interface EmptyStateProps {
  message: string;
}

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="border border-base-hairline rounded-md py-10 px-6 text-center">
      <p className="text-ink-dim text-sm">{message}</p>
    </div>
  );
}
