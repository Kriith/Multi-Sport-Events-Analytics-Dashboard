import type { ReactNode } from 'react';

export default function PageContainer({ children }: { children: ReactNode }) {
  return <main className="max-w-6xl mx-auto px-5 py-10">{children}</main>;
}
