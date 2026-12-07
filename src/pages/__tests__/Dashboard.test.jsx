import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dashboard } from '../Dashboard';
import { renderWithProviders } from '../../test-utils/renderWithProviders';
import * as spaceApi from '../../services/spaceApi';

describe('Dashboard Page Integration', () => {
  test('renders dashboard stats, mocked ISS summary, planetary intelligence, and mission activity', async () => {
    const user = userEvent.setup();
    jest.spyOn(spaceApi, 'fetchISSPosition').mockResolvedValue({
      latitude: 31.12,
      longitude: 74.22,
      altitude: 419,
      velocity: 27610,
      timestamp: 1700000000,
      isLive: true,
      dataSource: 'Live Telemetry (wheretheiss.at)',
    });

    renderWithProviders(<Dashboard />);

    expect(screen.getByRole('heading', { name: 'Space Exploration Dashboard' })).toBeInTheDocument();
    expect(screen.getByText('Planets Indexed')).toBeInTheDocument();
    expect(screen.getByText('08')).toBeInTheDocument();

    await waitFor(() => expect(screen.getByText('31.12°')).toBeInTheDocument());

    // Filter planetary intelligence by Ice Giant
    await user.click(screen.getByRole('button', { name: 'Ice Giant' }));
    expect(screen.getByText('Uranus')).toBeInTheDocument();
    expect(screen.getByText('Neptune')).toBeInTheDocument();
    expect(screen.queryByText('Mars')).not.toBeInTheDocument();
  });
});
