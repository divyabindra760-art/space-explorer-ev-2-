import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Navbar } from '../Navbar';
import { renderWithProviders } from '../../test-utils/renderWithProviders';

describe('Navbar', () => {
  test('renders brand title and primary navigation links', () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByText('Space Explorer')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Solar System' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Constellations' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ISS Tracker' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'NASA APOD' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mission Log' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Space Quiz' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  });

  test('displays favorites badge count from localStorage', () => {
    window.localStorage.setItem(
      'celestial_favorites',
      JSON.stringify([
        { id: 'mars', name: 'Mars', type: 'planet' },
        { id: 'orion', name: 'Orion', type: 'constellation' },
      ])
    );

    renderWithProviders(<Navbar />);

    expect(screen.getByLabelText('Saved Favorites (2 saved)')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  test('toggles mobile navigation drawer aria-expanded state', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar />);

    const toggleButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleButton);
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });
});
