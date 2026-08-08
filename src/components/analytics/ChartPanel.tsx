import type { ReactNode } from 'react';

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function ChartPanel({ title, subtitle, children }: ChartPanelProps) {
  return (
    <div className="bg-base-panel border border-base-hairline rounded-md p-5">
      <div className="mb-4">
        <h3 className="text-ink text-sm font-semibold">{title}</h3>
        {subtitle && <p className="text-ink-faint text-xs mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
