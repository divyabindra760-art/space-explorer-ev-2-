import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { APOD } from '../APOD';
import { renderWithProviders } from '../../test-utils/renderWithProviders';
import * as spaceApi from '../../services/spaceApi';

describe('NASA APOD Page', () => {
  test('renders loading state then displays mocked APOD data and supports favorites', async () => {
    const user = userEvent.setup();
    jest.spyOn(spaceApi, 'fetchNASA_APOD').mockResolvedValue({
      date: '2026-10-20',
      title: 'Pillars of Creation',
      explanation: 'Iconic star-forming region in the Eagle Nebula.',
      url: 'https://example.com/pillars.jpg',
      media_type: 'image',
      isFallback: false,
      dataSource: 'Live NASA APOD API',
    });

    renderWithProviders(<APOD />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading NASA Astronomy Picture of the Day...');

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Pillars of Creation' })).toBeInTheDocument());
    expect(screen.getByText('Live NASA APOD API')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /save image/i }));
    expect(screen.getByRole('button', { name: /saved to favorites/i })).toBeInTheDocument();

    // Open enlarge modal
    await user.click(screen.getByRole('button', { name: 'Enlarge image' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  test('renders error state and retries fetch on Retry Connection click', async () => {
    const user = userEvent.setup();
    const apodSpy = jest
      .spyOn(spaceApi, 'fetchNASA_APOD')
      .mockRejectedValueOnce(new Error('NASA API unavailable'))
      .mockResolvedValueOnce({
        date: '2026-10-20',
        title: 'Carina Nebula',
        explanation: 'Deep space nebula view.',
        url: 'https://example.com/carina.jpg',
        media_type: 'image',
        isFallback: true,
        dataSource: 'Simulated Archive Data (Demo Mode)',
      });

    renderWithProviders(<APOD />);

    await waitFor(() => expect(screen.getByText('NASA API unavailable')).toBeInTheDocument());

    await user.click(screen.getByRole('button', { name: /retry connection/i }));

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Carina Nebula' })).toBeInTheDocument());
    expect(apodSpy).toHaveBeenCalledTimes(2);
  });
});
