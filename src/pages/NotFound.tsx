import { Link } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';

export default function NotFound() {
  return (
    <PageContainer>
      <div className="text-center py-24">
        <p className="font-mono text-xs uppercase tracking-widest2 text-sport-athletics mb-3">404</p>
        <h1 className="font-display text-6xl text-ink mb-4">OFF THE PACE</h1>
        <p className="text-ink-dim mb-8">This page doesn't exist. Let's get you back on track.</p>
        <Link
          to="/"
          className="font-mono text-xs uppercase tracking-widest2 border border-base-hairline rounded px-4 py-2 text-ink hover:border-ink-dim transition-colors"
        >
          Back to homepage
        </Link>
      </div>
    </PageContainer>
  );
}
