import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartPanel from './ChartPanel';

export interface LineDatum {
  label: string;
  value: number;
}

interface LineChartCardProps {
  title: string;
  subtitle?: string;
  data: LineDatum[];
  accentHex: string;
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-base-raised border border-base-hairline rounded px-3 py-2 text-xs">
      <p className="text-ink-faint mb-0.5">{payload[0].payload.label}</p>
      <p className="text-ink font-mono font-semibold">{payload[0].value}</p>
    </div>
  );
}

export default function LineChartCard({ title, subtitle, data, accentHex }: LineChartCardProps) {
  return (
    <ChartPanel title={title} subtitle={subtitle} data={data}>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#262D37" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={{ stroke: '#262D37' }} />
          <YAxis stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#262D37' }} />
          <Line type="monotone" dataKey="value" stroke={accentHex} strokeWidth={2.5} dot={{ r: 3, fill: accentHex, strokeWidth: 0 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
