import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DashboardStatsGrid } from '../DashboardStatsGrid';
import { ISSTelemetrySummary } from '../ISSTelemetrySummary';
import { PlanetInfoHighlights } from '../PlanetInfoHighlights';
import { RecentMissionActivity } from '../RecentMissionActivity';
import { SpaceActivitySummary } from '../SpaceActivitySummary';
import { QuickExplorationActions } from '../QuickExplorationActions';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';

describe('Dashboard Component Set', () => {
  test('DashboardStatsGrid renders loading, empty, and metric states', () => {
    const { rerender } = renderWithProviders(<DashboardStatsGrid loading={true} stats={null} />);
    expect(screen.getByRole('status')).toHaveTextContent('Calculating dashboard metrics...');

    rerender(<DashboardStatsGrid loading={false} stats={null} />);
    expect(screen.getByText('No mission statistics available')).toBeInTheDocument();

    rerender(
      <DashboardStatsGrid
        loading={false}
        stats={{
          totalPlanets: 8,
          totalMoons: 290,
          favoritesCount: 3,
          logsCount: 5,
          highScore: 9,
          quizTotal: 10,
        }}
      />
    );

    expect(screen.getByText('08')).toBeInTheDocument();
    expect(screen.getByText('290 cataloged moons')).toBeInTheDocument();
    expect(screen.getByText('9 / 10')).toBeInTheDocument();
  });

  test('ISSTelemetrySummary handles loading, error retry, empty, and live telemetry states', async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();
    const onRefresh = jest.fn();

    const { rerender } = renderWithProviders(
      <ISSTelemetrySummary telemetry={null} loading={true} error={null} onRefresh={onRefresh} />
    );
    expect(screen.getByRole('status')).toHaveTextContent('Acquiring ISS orbital telemetry...');

    rerender(
      <ISSTelemetrySummary telemetry={null} loading={false} error="Telemetry offline" onRetry={onRetry} />
    );
    expect(screen.getByText('Telemetry offline')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /retry connection/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <ISSTelemetrySummary telemetry={null} loading={false} error={null} onRefresh={onRefresh} />
    );
    expect(screen.getByText('No telemetry signal received')).toBeInTheDocument();

    rerender(
      <ISSTelemetrySummary
        telemetry={{
          latitude: 24.5,
          longitude: -81.2,
          altitude: 421,
          velocity: 27600,
          timestamp: 1700000000,
          isLive: true,
          dataSource: 'Live Telemetry (wheretheiss.at)',
        }}
        loading={false}
        error={null}
        onRefresh={onRefresh}
      />
    );
    expect(screen.getByText('LIVE')).toBeInTheDocument();
    expect(screen.getByText('24.5°')).toBeInTheDocument();
    expect(screen.getByText('421 km')).toBeInTheDocument();
  });

  test('PlanetInfoHighlights supports classification filtering and empty state reset', async () => {
    const user = userEvent.setup();
    const onTypeChange = jest.fn();
    const onResetFilter = jest.fn();

    const samplePlanets = [
      { id: 'earth', name: 'Earth', type: 'Terrestrial', gravity: '9.81 m/s²', moonsCount: 1, color: '#3b82f6' },
      { id: 'jupiter', name: 'Jupiter', type: 'Gas Giant', gravity: '24.79 m/s²', moonsCount: 95, color: '#f59e0b' },
    ];

    const { rerender } = renderWithProviders(
      <PlanetInfoHighlights
        planets={samplePlanets}
        selectedType="All"
        onTypeChange={onTypeChange}
        onResetFilter={onResetFilter}
      />
    );

    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Jupiter')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Gas Giant' }));
    expect(onTypeChange).toHaveBeenCalledWith('Gas Giant');

    rerender(
      <PlanetInfoHighlights
        planets={[]}
        selectedType="Ice Giant"
        onTypeChange={onTypeChange}
        onResetFilter={onResetFilter}
      />
    );
    expect(screen.getByText('No planets match this classification')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show All Planets' }));
    expect(onResetFilter).toHaveBeenCalledTimes(1);
  });

  test('RecentMissionActivity renders logs and empty state', () => {
    const { rerender } = renderWithProviders(<RecentMissionActivity logs={[]} />);
    expect(screen.getByText('No mission observations yet')).toBeInTheDocument();

    rerender(
      <RecentMissionActivity
        logs={[
          { id: '1', title: 'Saturn Rings', celestialObject: 'Saturn', date: '2026-10-10', category: 'Planet' },
        ]}
      />
    );
    expect(screen.getByText('Saturn Rings')).toBeInTheDocument();
    expect(screen.getByText('Target: Saturn')).toBeInTheDocument();
  });

  test('SpaceActivitySummary and QuickExplorationActions render summaries and navigation links', () => {
    renderWithProviders(
      <>
        <SpaceActivitySummary
          favoritesSummary={{ total: 4, planets: 2, constellations: 1, apod: 1 }}
          constellationsCount={12}
          highScore={8}
          quizTotal={10}
        />
        <QuickExplorationActions />
      </>
    );

    expect(screen.getByText('4 total')).toBeInTheDocument();
    expect(screen.getByText('12 Constellations')).toBeInTheDocument();
    expect(screen.getByText('Cosmic Voyager')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Planets' })).toHaveAttribute('href', '/planets');
    expect(screen.getByRole('link', { name: 'Track ISS Live' })).toHaveAttribute('href', '/iss');
  });
});
