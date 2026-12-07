import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ISS } from '../ISS';
import { renderWithProviders } from '../../test-utils/renderWithProviders';
import * as spaceApi from '../../services/spaceApi';

describe('ISS Tracker Page', () => {
  test('shows loading indicator then renders mocked live telemetry', async () => {
    jest.spyOn(spaceApi, 'fetchISSPosition').mockResolvedValue({
      latitude: 12.34,
      longitude: -45.67,
      altitude: 422,
      velocity: 27650,
      timestamp: 1700000000,
      isLive: true,
      dataSource: 'Live Telemetry (wheretheiss.at)',
    });

    renderWithProviders(<ISS />);

    expect(screen.getByRole('status')).toHaveTextContent('Receiving satellite telemetry signal...');

    await waitFor(() => expect(screen.getByText('12.34°')).toBeInTheDocument());
    expect(screen.getByText('-45.67°')).toBeInTheDocument();
    expect(screen.getByText('LIVE ISS TRACKER')).toBeInTheDocument();
  });

  test('displays ErrorMessage when API rejects and recovers on retry', async () => {
    const user = userEvent.setup();
    const fetchSpy = jest
      .spyOn(spaceApi, 'fetchISSPosition')
      .mockRejectedValueOnce(new Error('ISS satellite unreachable'))
      .mockResolvedValueOnce({
        latitude: 5.5,
        longitude: 10.2,
        altitude: 417,
        velocity: 27590,
        timestamp: 1700000010,
        isLive: false,
        dataSource: 'Simulated Orbital Telemetry (Offline Mode)',
      });

    renderWithProviders(<ISS />);

    await waitFor(() => expect(screen.getByText('ISS satellite unreachable')).toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: /retry connection/i }));

    await waitFor(() => expect(screen.getByText('5.5°')).toBeInTheDocument());
    expect(screen.getByText('SIMULATED ORBITAL TELEMETRY')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  test('toggles auto-poll button label', async () => {
    const user = userEvent.setup();
    jest.spyOn(spaceApi, 'fetchISSPosition').mockResolvedValue({
      latitude: 0,
      longitude: 0,
      altitude: 418,
      velocity: 27580,
      timestamp: 1700000000,
      isLive: true,
      dataSource: 'Live Telemetry (wheretheiss.at)',
    });

    renderWithProviders(<ISS />);
    await waitFor(() => expect(screen.getByText('418')).toBeInTheDocument());

    const pollButton = screen.getByRole('button', { name: /pause auto-poll/i });
    await user.click(pollButton);
    expect(screen.getByRole('button', { name: /resume auto-poll/i })).toBeInTheDocument();
  });
});
