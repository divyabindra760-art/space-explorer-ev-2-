import { useThemeContext } from '../context/ThemeContext';

/**
 * Custom hook for theme management (Dark Space vs Light Theme)
 * Composed on top of ThemeContext for centralized global theme state.
 */
export function useTheme() {
  return useThemeContext();
}
