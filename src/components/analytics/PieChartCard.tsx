import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import ChartPanel from './ChartPanel';

export interface PieDatum {
  label: string;
  value: number;
  color: string;
}

interface PieChartCardProps {
  title: string;
  subtitle?: string;
  data: PieDatum[];
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload as PieDatum;
  return (
    <div className="bg-base-raised border border-base-hairline rounded px-3 py-2 text-xs">
      <p className="text-ink-faint mb-0.5">{d.label}</p>
      <p className="text-ink font-mono font-semibold">{d.value}</p>
    </div>
  );
}

export default function PieChartCard({ title, subtitle, data }: PieChartCardProps) {
  return (
    <ChartPanel title={title} subtitle={subtitle} data={data}>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width="55%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius={52} outerRadius={80} paddingAngle={3} strokeWidth={0}>
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="flex-1 space-y-2">
          {data.map((d) => (
            <li key={d.label} className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-2 min-w-0">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-ink-dim truncate">{d.label}</span>
              </span>
              <span className="font-mono text-ink shrink-0">{d.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartPanel>
  );
}
