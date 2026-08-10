import type { ErgastConstructorStanding, ErgastDriverStanding } from '../../types/f1';
import Loader from '../common/Loader';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';

interface DriverProps {
  kind: 'driver';
  rows: ErgastDriverStanding[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  accentHex: string;
}

interface ConstructorProps {
  kind: 'constructor';
  rows: ErgastConstructorStanding[] | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  accentHex: string;
}

type F1StandingsTableProps = DriverProps | ConstructorProps;

export default function F1StandingsTable(props: F1StandingsTableProps) {
  const { loading, error, onRetry, accentHex, rows } = props;

  if (loading) return <Loader label="Fetching standings" accent={accentHex} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!rows || rows.length === 0) return <EmptyState message="Standings aren't available for this season yet." />;

  return (
    <div className="border border-base-hairline rounded-md overflow-x-auto">
      <table className="w-full text-sm min-w-[480px]">
        <thead>
          <tr className="border-b border-base-hairline text-ink-faint font-mono text-[11px] uppercase tracking-widest2">
            <th scope="col" className="text-left py-3 pl-4 pr-2 w-10">#</th>
            <th scope="col" className="text-left py-3 pr-2">{props.kind === 'driver' ? 'Driver' : 'Constructor'}</th>
            {props.kind === 'driver' && <th scope="col" className="text-left py-3 pr-2 hidden sm:table-cell">Team</th>}
            <th scope="col" className="text-center py-3 px-2">Wins</th>
            <th scope="col" className="text-center py-3 pl-2 pr-4">Pts</th>
          </tr>
        </thead>
        <tbody>
          {props.kind === 'driver'
            ? props.rows!.map((row, i) => (
                <tr key={row.Driver.driverId} className={`text-ink ${i !== props.rows!.length - 1 ? 'border-b border-base-hairline' : ''}`}>
                  <td className="py-2.5 pl-4 pr-2 font-mono text-xs relative">
                    {i < 3 && <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: accentHex }} />}
                    {row.position}
                  </td>
                  <td className="py-2.5 pr-2 truncate">
                    {row.Driver.givenName} {row.Driver.familyName}
                  </td>
                  <td className="py-2.5 pr-2 text-ink-dim text-xs hidden sm:table-cell truncate">
                    {row.Constructors[0]?.name}
                  </td>
                  <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.wins}</td>
                  <td className="text-center py-2.5 pl-2 pr-4 font-mono text-sm font-semibold">{row.points}</td>
                </tr>
              ))
            : props.rows!.map((row, i) => (
                <tr key={row.Constructor.constructorId} className={`text-ink ${i !== props.rows!.length - 1 ? 'border-b border-base-hairline' : ''}`}>
                  <td className="py-2.5 pl-4 pr-2 font-mono text-xs relative">
                    {i < 3 && <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: accentHex }} />}
                    {row.position}
                  </td>
                  <td className="py-2.5 pr-2 truncate" colSpan={1}>
                    {row.Constructor.name}
                  </td>
                  <td className="text-center py-2.5 px-2 font-mono text-xs text-ink-dim">{row.wins}</td>
                  <td className="text-center py-2.5 pl-2 pr-4 font-mono text-sm font-semibold">{row.points}</td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
