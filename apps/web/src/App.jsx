import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { useLocation, useRoutes } from 'react-router-dom';
import RouteTransition from './components/RouteTransition.jsx';
import SiteLayout from './components/SiteLayout.jsx';
import PageLoader from './components/PageLoader.jsx';

const AssistancePage = lazy(() => import('./pages/AssistancePage.jsx'));
const DestinationPage = lazy(() => import('./pages/DestinationPage.jsx'));
const ExplorePage = lazy(() => import('./pages/ExplorePage.jsx'));
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
const PlannerPage = lazy(() => import('./pages/PlannerPage.jsx'));
const StatePage = lazy(() => import('./pages/StatePage.jsx'));

const routes = [{
  element: <SiteLayout />,
  children: [
    { path: '/', element: <HomePage /> },
    { path: '/explore', element: <ExplorePage /> },
    { path: '/states/:slug', element: <StatePage /> },
    { path: '/destinations/:slug', element: <DestinationPage /> },
    { path: '/assistance', element: <AssistancePage /> },
    { path: '/plan-trip', element: <PlannerPage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
}];

export default function App() {
  const location = useLocation();
  const route = useRoutes(routes, location);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <RouteTransition key={location.pathname}><Suspense fallback={<PageLoader />}>{route}</Suspense></RouteTransition>
    </AnimatePresence>
  );
}
