import type { ReactNode } from 'react';

interface ChartDatum {
  label: string;
  value: number | string;
}

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Plain-text data behind the chart, exposed to screen readers as a
   *  table since the chart itself is an inaccessible SVG/canvas drawing. */
  data?: ChartDatum[];
}

export default function ChartPanel({ title, subtitle, children, data }: ChartPanelProps) {
  return (
    <div className="bg-base-panel border border-base-hairline rounded-md p-5">
      <div className="mb-4">
        <h3 className="text-ink text-sm font-semibold">{title}</h3>
        {subtitle && <p className="text-ink-faint text-xs mt-0.5">{subtitle}</p>}
      </div>
      <div role="img" aria-label={`${title}${subtitle ? `, ${subtitle}` : ''}. Data table follows for screen reader users.`}>
        {children}
      </div>
      {data && data.length > 0 && (
        <table className="sr-only">
          <caption>{title} — data table</caption>
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label}>
                <td>{d.label}</td>
                <td>{d.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
