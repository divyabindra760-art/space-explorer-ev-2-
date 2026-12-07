import { useState, useMemo, useCallback } from 'react';
import planetsData from '../data/planetsData.json';
import constellationsData from '../data/constellationsData.json';
import quizData from '../data/quizData.json';
import { DEFAULT_MISSION_LOGS } from '../data/defaultLogs';
import { useFavorites } from '../context/FavoritesContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useFetch } from '../hooks/useFetch';
import { fetchISSPosition } from '../services/spaceApi';
import { DashboardStatsGrid } from '../components/dashboard/DashboardStatsGrid';
import { ISSTelemetrySummary } from '../components/dashboard/ISSTelemetrySummary';
import { PlanetInfoHighlights } from '../components/dashboard/PlanetInfoHighlights';
import { RecentMissionActivity } from '../components/dashboard/RecentMissionActivity';
import { SpaceActivitySummary } from '../components/dashboard/SpaceActivitySummary';
import { QuickExplorationActions } from '../components/dashboard/QuickExplorationActions';

/**
 * Space Exploration Command Dashboard Page
 * Mini Project & Capstone Hub (Topics 82, 85–90):
 * Integrates tested, memoized dashboard widgets powered by existing
 * planetary datasets, local observation logs, Context API favorites,
 * and live ISS telemetry via useFetch.
 */
export function Dashboard() {
  const { favorites, favoritesCount } = useFavorites();
  const [logs] = useLocalStorage('celestial_mission_logs', DEFAULT_MISSION_LOGS);
  const [highScore] = useLocalStorage('celestial_high_score', 0);
  const [selectedPlanetType, setSelectedPlanetType] = useState('All');

  const {
    data: issTelemetry,
    loading: issLoading,
    error: issError,
    refetch: refetchISS,
    retry: retryISS,
  } = useFetch(fetchISSPosition, true);

  const stats = useMemo(() => {
    const totalMoons = planetsData.reduce((sum, planet) => sum + (planet.moonsCount || 0), 0);
    return {
      totalPlanets: planetsData.length,
      totalMoons,
      favoritesCount,
      logsCount: Array.isArray(logs) ? logs.length : 0,
      highScore: Number(highScore) || 0,
      quizTotal: quizData.length,
    };
  }, [favoritesCount, logs, highScore]);

  const filteredPlanets = useMemo(() => {
    if (selectedPlanetType === 'All') return planetsData;
    return planetsData.filter((planet) => planet.type === selectedPlanetType);
  }, [selectedPlanetType]);

  const sortedRecentLogs = useMemo(() => {
    if (!Array.isArray(logs)) return [];
    return [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [logs]);

  const favoritesSummary = useMemo(() => {
    return favorites.reduce(
      (acc, item) => {
        acc.total += 1;
        if (item.type === 'planet') acc.planets += 1;
        else if (item.type === 'constellation') acc.constellations += 1;
        else if (item.type === 'apod') acc.apod += 1;
        return acc;
      },
      { total: 0, planets: 0, constellations: 0, apod: 0 }
    );
  }, [favorites]);

  const handleResetPlanetFilter = useCallback(() => {
    setSelectedPlanetType('All');
  }, []);

  const handleRefreshISS = useCallback(() => {
    refetchISS();
  }, [refetchISS]);

  const handleRetryISS = useCallback(() => {
    retryISS();
  }, [retryISS]);

  return (
    <div className="container section-padding" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        <span className="badge" style={{ marginBottom: '0.75rem' }}>MISSION COMMAND HUB</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
          Space Exploration Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0.5rem auto 0 auto' }}>
          Unified cosmic telemetry, planetary intelligence, recent observation activity, and exploration progress in one responsive workspace.
        </p>
      </header>

      <DashboardStatsGrid stats={stats} />

      <ISSTelemetrySummary
        telemetry={issTelemetry}
        loading={issLoading}
        error={issError}
        onRefresh={handleRefreshISS}
        onRetry={handleRetryISS}
      />

      <div className="grid grid-cols-2">
        <RecentMissionActivity logs={sortedRecentLogs} maxItems={3} />
        <SpaceActivitySummary
          favoritesSummary={favoritesSummary}
          constellationsCount={constellationsData.length}
          highScore={Number(highScore) || 0}
          quizTotal={quizData.length}
        />
      </div>

      <PlanetInfoHighlights
        planets={filteredPlanets}
        selectedType={selectedPlanetType}
        onTypeChange={setSelectedPlanetType}
        onResetFilter={handleResetPlanetFilter}
      />

      <QuickExplorationActions />
    </div>
  );
}
