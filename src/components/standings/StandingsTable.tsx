import type { TsdbTableRow } from '../../types/football';
import Loader from '../common/Loader';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';

interface StandingsTableProps {
  rows: TsdbTableRow[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  accentHex: string;
  playedColumnLabel?: string;
}

export default function StandingsTable({
  rows,
  loading,
  error,
  onRetry,
  accentHex,
  playedColumnLabel = 'P',
}: StandingsTableProps) {
  if (loading) return <Loader label="Fetching standings" accent={accentHex} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!rows || rows.length === 0) return <EmptyState message="Standings aren't published yet for this season." />;

  return (
    <div className="border border-base-hairline rounded-md overflow-x-auto">
      <table className="w-full text-sm min-w-[520px]">
        <thead>
          <tr className="border-b border-base-hairline text-ink-faint font-mono text-[11px] uppercase tracking-widest2">
            <th className="text-left py-3 pl-4 pr-2 w-10">#</th>
            <th className="text-left py-3 pr-2">Team</th>
            <th className="text-center py-3 px-2">{playedColumnLabel}</th>
            <th className="text-center py-3 px-2">W</th>
            <th className="text-center py-3 px-2">D</th>
            <th className="text-center py-3 px-2">L</th>
            <th className="text-center py-3 px-2 hidden sm:table-cell">GD</th>
            <th className="text-center py-3 pl-2 pr-4">Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.idTeam}
              className={`text-ink ${i !== rows.length - 1 ? 'border-b border-base-hairline' : ''}`}
            >
              <td className="py-2.5 pl-4 pr-2 font-mono text-xs relative">
                {i < 4 && <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: accentHex }} />}
                {row.intRank}
              </td>
              <td className="py-2.5 pr-2">
                <div className="flex items-center gap-2 min-w-0">
                  {row.strBadge && <img src={row.strBadge} alt="" className="h-5 w-5 object-contain shrink-0" loading="lazy" />}
                  <span className="truncate">{row.strTeam}</span>
                </div>
              </td>
              <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.intPlayed}</td>
              <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.intWin}</td>
              <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.intDraw}</td>
              <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.intLoss}</td>
              <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim hidden sm:table-cell">{row.intGoalDifference}</td>
              <td className="text-center py-2.5 pl-2 pr-4 font-mono text-sm font-semibold">{row.intPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
