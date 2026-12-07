import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import { AppRoutes } from '../App';
import * as spaceApi from '../services/spaceApi';

function renderAppAt(route) {
  return render(
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <MemoryRouter initialEntries={[route]}>
            <AppRoutes />
          </MemoryRouter>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('App Routing & Lazy Loading Integration', () => {
  beforeEach(() => {
    jest.spyOn(spaceApi, 'fetchISSPosition').mockResolvedValue({
      latitude: 10,
      longitude: 20,
      altitude: 418,
      velocity: 27580,
      timestamp: 1700000000,
      isLive: false,
      dataSource: 'Simulated Orbital Telemetry (Offline Mode)',
    });
  });

  test('renders Home route immediately', async () => {
    renderAppAt('/');
    expect(screen.getByRole('heading', { name: /explore the universe/i })).toBeInTheDocument();
    expect(await screen.findByText('418 km', {}, { timeout: 4000 })).toBeInTheDocument();
  });

  test('lazy loads Dashboard route via React.lazy and Suspense', async () => {
    renderAppAt('/dashboard');
    expect(
      await screen.findByRole('heading', { name: 'Space Exploration Dashboard' }, { timeout: 5000 })
    ).toBeInTheDocument();
  });

  test('lazy loads Solar System Planets route via React.lazy and Suspense', async () => {
    renderAppAt('/planets');
    expect(
      await screen.findByRole('heading', { name: 'Explore Our Cosmic Neighborhood' }, { timeout: 5000 })
    ).toBeInTheDocument();
  });

  test('renders 404 NotFound page for unknown routes', async () => {
    renderAppAt('/unknown-nebula-sector');
    expect(
      await screen.findByRole('heading', { name: 'Lost in Deep Space' }, { timeout: 5000 })
    ).toBeInTheDocument();
  });
});
