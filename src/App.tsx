import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Loader from './components/common/Loader';

export default function App() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    // Move focus to the new page's main content on every route change so
    // screen reader / keyboard users get a clear signal the page changed,
    // the way a full page navigation would (WCAG 2.4.3 focus order).
    mainRef.current?.focus();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-base text-ink font-body">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<Loader label="Loading page" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
