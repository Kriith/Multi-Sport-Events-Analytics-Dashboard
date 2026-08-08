import type { NormalizedFixture } from '../../types/common';
import FixtureCard from './FixtureCard';
import Loader from '../common/Loader';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';

interface FixtureListProps {
  fixtures: NormalizedFixture[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  accentHex?: string;
  showSportTag?: boolean;
  limit?: number;
  emptyMessage?: string;
}

export default function FixtureList({
  fixtures,
  loading,
  error,
  onRetry,
  accentHex,
  showSportTag = false,
  limit,
  emptyMessage = 'No fixtures scheduled right now. Check back closer to the next matchday.',
}: FixtureListProps) {
  if (loading) return <Loader label="Fetching fixtures" accent={accentHex} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!fixtures || fixtures.length === 0) return <EmptyState message={emptyMessage} />;

  const list = limit ? fixtures.slice(0, limit) : fixtures;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map((f) => (
        <FixtureCard key={f.id} fixture={f} showSportTag={showSportTag} />
      ))}
    </div>
  );
}
