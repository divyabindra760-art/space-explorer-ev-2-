import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Favorites } from '../Favorites';
import { renderWithProviders } from '../../test-utils/renderWithProviders';

describe('Favorites Page', () => {
  test('renders empty state when no favorites are saved', () => {
    renderWithProviders(<Favorites />);
    expect(screen.getByText('No favorites saved yet')).toBeInTheDocument();
  });

  test('filters, removes individual items, and clears all favorites', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      'celestial_favorites',
      JSON.stringify([
        { id: 'earth', name: 'Earth', tagline: 'Blue marble', type: 'planet' },
        { id: 'orion', name: 'Orion', englishMeaning: 'The Hunter', type: 'constellation' },
        { id: 'apod-1', title: 'Carina Nebula', date: '2026-10-01', url: 'https://example.com/a.jpg', type: 'apod' },
      ])
    );

    const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);

    renderWithProviders(<Favorites />);

    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Orion')).toBeInTheDocument();
    expect(screen.getByText('Carina Nebula')).toBeInTheDocument();

    // Filter to Planets only
    await user.click(screen.getByRole('button', { name: 'Planets (1)' }));
    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.queryByText('Orion')).not.toBeInTheDocument();

    // Remove Earth
    await user.click(screen.getByRole('button', { name: 'Remove favorite' }));
    expect(screen.queryByText('Earth')).not.toBeInTheDocument();

    // Switch back to All and Clear All Favorites
    await user.click(screen.getByRole('button', { name: 'All (2)' }));
    await user.click(screen.getByRole('button', { name: /clear all favorites/i }));

    expect(confirmSpy).toHaveBeenCalled();
    expect(screen.getByText('No favorites saved yet')).toBeInTheDocument();
  });
});
