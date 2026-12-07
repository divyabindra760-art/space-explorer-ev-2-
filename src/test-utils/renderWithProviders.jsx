import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { FavoritesProvider } from '../context/FavoritesContext';

/**
 * Custom test render helper wrapping UI components with all application Providers
 * (ThemeProvider, ToastProvider, FavoritesProvider, and MemoryRouter).
 */
export function renderWithProviders(ui, { route = '/', ...renderOptions } = {}) {
  function Wrapper({ children }) {
    return (
      <ThemeProvider>
        <ToastProvider>
          <FavoritesProvider>
            <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
          </FavoritesProvider>
        </ToastProvider>
      </ThemeProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}
