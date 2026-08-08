import { createHashRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Football from './pages/Football';
import Basketball from './pages/Basketball';
import Athletics from './pages/Athletics';
import F1 from './pages/F1';
import NotFound from './pages/NotFound';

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
      { path: 'football', element: <Football /> },
      { path: 'basketball', element: <Basketball /> },
      { path: 'athletics', element: <Athletics /> },
      { path: 'f1', element: <F1 /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
