import { lazy } from 'react';
import { createHashRouter } from 'react-router-dom';
import App from './App';

// Route-level code splitting: each page becomes its own chunk, fetched only
// when visited. This keeps the initial load light — the heaviest page-only
// dependency (recharts, used by the analytics sections) never has to load
// before someone actually opens a sport page.
const Home = lazy(() => import('./pages/Home'));
const FootballHub = lazy(() => import('./pages/FootballHub'));
const LeaguePage = lazy(() => import('./pages/LeaguePage'));
const Basketball = lazy(() => import('./pages/Basketball'));
const Athletics = lazy(() => import('./pages/Athletics'));
const F1 = lazy(() => import('./pages/F1'));
const FixtureDetail = lazy(() => import('./pages/FixtureDetail'));
const TeamDetail = lazy(() => import('./pages/TeamDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

// GitHub Pages serves this app as a static file bundle with no server-side
// rewrite rule, so a direct load of /football would 404 before React Router
// ever sees the URL. A hash router (/#/football) keeps all routing on the
// client and needs no server config — it works identically on GitHub Pages,
// a plain `npm run dev`, or any other static host.
export const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'football', element: <FootballHub /> },
      { path: 'football/:league', element: <LeaguePage /> },
      { path: 'basketball', element: <Basketball /> },
      { path: 'athletics', element: <Athletics /> },
      { path: 'f1', element: <F1 /> },
      { path: 'fixture/:sport/:id', element: <FixtureDetail /> },
      { path: 'team/:sport/:teamId', element: <TeamDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
