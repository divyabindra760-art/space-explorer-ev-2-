import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '../ThemeToggle';
import { renderWithProviders } from '../../test-utils/renderWithProviders';

describe('ThemeToggle', () => {
  test('switches between dark and light themes and persists to localStorage', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ThemeToggle />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    const toggleBtn = screen.getByRole('button', { name: 'Switch to light theme' });

    await user.click(toggleBtn);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('celestial_theme'))).toBe('light');
  });
});
