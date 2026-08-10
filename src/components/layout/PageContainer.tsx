import type { ReactNode } from 'react';

export default function PageContainer({ children }: { children: ReactNode }) {
  return <div className="max-w-6xl mx-auto px-5 py-10">{children}</div>;
}
