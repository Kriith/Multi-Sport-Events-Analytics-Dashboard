import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ChartPanel from './ChartPanel';

export interface BarDatum {
  label: string;
  value: number;
}

interface BarChartCardProps {
  title: string;
  subtitle?: string;
  data: BarDatum[];
  accentHex: string;
  valueSuffix?: string;
  layout?: 'horizontal' | 'vertical';
}

function ChartTooltip({ active, payload, valueSuffix }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-base-raised border border-base-hairline rounded px-3 py-2 text-xs">
      <p className="text-ink-faint mb-0.5">{payload[0].payload.label}</p>
      <p className="text-ink font-mono font-semibold">
        {payload[0].value}
        {valueSuffix}
      </p>
    </div>
  );
}

export default function BarChartCard({ title, subtitle, data, accentHex, valueSuffix = '', layout = 'vertical' }: BarChartCardProps) {
  const isHorizontal = layout === 'vertical'; // recharts calls bar-orientation 'vertical' when bars go up
  return (
    <ChartPanel title={title} subtitle={subtitle} data={data}>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          layout={isHorizontal ? 'horizontal' : 'vertical'}
          margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid stroke="#262D37" strokeDasharray="3 3" vertical={!isHorizontal} horizontal={isHorizontal} />
          {isHorizontal ? (
            <>
              <XAxis dataKey="label" stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={{ stroke: '#262D37' }} />
              <YAxis stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={false} width={32} />
            </>
          ) : (
            <>
              <XAxis type="number" stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={{ stroke: '#262D37' }} />
              <YAxis type="category" dataKey="label" stroke="#5A6472" tick={{ fill: '#8B95A5', fontSize: 11 }} tickLine={false} axisLine={false} width={90} />
            </>
          )}
          <Tooltip content={<ChartTooltip valueSuffix={valueSuffix} />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="value" radius={isHorizontal ? [4, 4, 0, 0] : [0, 4, 4, 0]} maxBarSize={28}>
            {data.map((_, i) => (
              <Cell key={i} fill={accentHex} fillOpacity={1 - i * 0.06 < 0.35 ? 0.35 : 1 - i * 0.06} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
