import { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const FavoritesContext = createContext(null);

const STORAGE_KEY = 'celestial_favorites';

/**
 * Favorites Global State Provider
 * Demonstrates:
 * - React Context API (createContext, useContext, Provider)
 * - Persistent global state using custom useLocalStorage hook
 * - Elimination of prop drilling and synchronization across Solar System, Details, Constellations, and APOD
 * - Immutable array manipulation for additions and removals
 * - Memoized context value and callbacks to avoid unnecessary consumer re-renders
 */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEY, []);
  const { toast } = useToast();

  const isFavorite = useCallback(
    (idOrTitle, type = 'planet') => {
      if (!favorites || !idOrTitle) return false;
      return favorites.some((item) => {
        const matchesType = item.type === type;
        const matchesIdentifier = item.id === idOrTitle || item.title === idOrTitle;
        return matchesType && matchesIdentifier;
      });
    },
    [favorites]
  );

  const addFavorite = useCallback(
    (item) => {
      if (!item) return;
      const type = item.type || 'planet';
      const idOrTitle = item.id || item.title;

      if (isFavorite(idOrTitle, type)) {
        return; // Prevent duplicate entries
      }

      const itemWithMeta = {
        ...item,
        type,
        savedAt: item.savedAt || new Date().toISOString()
      };

      setFavorites((prev) => [...(prev || []), itemWithMeta]);
      toast.success(`Saved ${item.name || item.title} to favorites!`);
    },
    [isFavorite, setFavorites, toast]
  );

  const removeFavorite = useCallback(
    (idOrTitle, type = 'planet') => {
      setFavorites((prev) =>
        (prev || []).filter((item) => {
          const isTarget = (item.id === idOrTitle || item.title === idOrTitle) && item.type === type;
          return !isTarget;
        })
      );
      toast.info(`Removed from favorites`);
    },
    [setFavorites, toast]
  );

  const toggleFavorite = useCallback(
    (item) => {
      if (!item) return;
      const type = item.type || 'planet';
      const idOrTitle = item.id || item.title;

      if (isFavorite(idOrTitle, type)) {
        removeFavorite(idOrTitle, type);
      } else {
        addFavorite(item);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    toast.info('All saved favorites cleared');
  }, [setFavorites, toast]);

  const favoritesCount = favorites ? favorites.length : 0;

  const value = useMemo(
    () => ({
      favorites: favorites || [],
      favoritesCount,
      isFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      clearFavorites
    }),
    [favorites, favoritesCount, isFavorite, addFavorite, removeFavorite, toggleFavorite, clearFavorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
