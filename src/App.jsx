import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { Loader } from './components/Loader';
import { ErrorBoundary } from './components/ErrorBoundary';

// Keep landing page eager for fast First Contentful Paint; code-split secondary routes
import { Home } from './pages/Home';

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const Planets = lazy(() => import('./pages/Planets').then((m) => ({ default: m.Planets })));
const PlanetDetail = lazy(() => import('./pages/PlanetDetail').then((m) => ({ default: m.PlanetDetail })));
const ISS = lazy(() => import('./pages/ISS').then((m) => ({ default: m.ISS })));
const APOD = lazy(() => import('./pages/APOD').then((m) => ({ default: m.APOD })));
const Constellations = lazy(() => import('./pages/Constellations').then((m) => ({ default: m.Constellations })));
const MissionLog = lazy(() => import('./pages/MissionLog').then((m) => ({ default: m.MissionLog })));
const Quiz = lazy(() => import('./pages/Quiz').then((m) => ({ default: m.Quiz })));
const Favorites = lazy(() => import('./pages/Favorites').then((m) => ({ default: m.Favorites })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

/**
 * Exported Route Tree so tests can verify routing and lazy Suspense boundaries
 * inside a MemoryRouter without nesting BrowserRouters.
 */
export function AppRoutes() {
  return (
    <div className="cosmic-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<Loader message="Loading cosmic module..." />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/planets" element={<Planets />} />
              <Route path="/planet/:id" element={<PlanetDetail />} />
              <Route path="/iss" element={<ISS />} />
              <Route path="/apod" element={<APOD />} />
              <Route path="/constellations" element={<Constellations />} />
              <Route path="/mission-log" element={<MissionLog />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}

/**
 * Master Application Component
 * Configures Context Providers (Theme, Toast, Favorites),
 * React Router declarative routing, and route-level code splitting via React.lazy + Suspense.
 */
function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
