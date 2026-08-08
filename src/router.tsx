import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Football from './pages/Football';
import Basketball from './pages/Basketball';
import Athletics from './pages/Athletics';
import F1 from './pages/F1';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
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
