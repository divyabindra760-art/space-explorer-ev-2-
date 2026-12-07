import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlanetCard } from '../PlanetCard';
import { renderWithProviders } from '../../test-utils/renderWithProviders';

const samplePlanet = {
  id: 'mars',
  name: 'Mars',
  type: 'Terrestrial',
  tagline: 'The Red Planet of dusty deserts and ancient volcanoes',
  gravity: '3.72 m/s²',
  moonsCount: 2,
  distanceFromSun: '227.9 million km',
  image: 'https://example.com/mars.jpg',
  color: '#ef4444',
};

describe('PlanetCard', () => {
  test('renders planet properties and detail route link', () => {
    renderWithProviders(<PlanetCard planet={samplePlanet} />);

    expect(screen.getByRole('heading', { name: 'Mars' })).toBeInTheDocument();
    expect(screen.getByText(samplePlanet.tagline)).toBeInTheDocument();
    expect(screen.getByText('Terrestrial')).toBeInTheDocument();
    expect(screen.getByText(/3.72 m\/s²/)).toBeInTheDocument();
    expect(screen.getByText(/227.9 million km/)).toBeInTheDocument();

    const detailLink = screen.getByRole('link', { name: /view planet details/i });
    expect(detailLink).toHaveAttribute('href', '/planet/mars');
  });

  test('toggles favorite state on heart button click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PlanetCard planet={samplePlanet} />);

    const favoriteBtn = screen.getByRole('button', { name: 'Favorite Mars' });
    expect(favoriteBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(favoriteBtn);
    expect(favoriteBtn).toHaveAttribute('aria-pressed', 'true');

    await user.click(favoriteBtn);
    expect(favoriteBtn).toHaveAttribute('aria-pressed', 'false');
  });

  test('renders fallback graphic when planet image fails to load', () => {
    renderWithProviders(<PlanetCard planet={samplePlanet} />);

    const img = screen.getByAltText('Mars');
    fireEvent.error(img);

    expect(screen.getByRole('img', { name: 'Mars' })).toHaveClass('planet-fallback');
  });
});
