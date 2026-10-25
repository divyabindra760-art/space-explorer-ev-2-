import { useState, useEffect } from 'react';

/**
 * Custom Hook: useDebounce
 * Delays updating the debounced value until after the specified delay has elapsed
 * since the last time the value changed.
 *
 * Demonstrates:
 * - useEffect with cleanup (clearTimeout) to prevent race conditions & memory leaks
 * - React hook composition for performance optimization
 * - Responsive UI typing while delaying expensive filtering or API calls
 */
export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Schedule state update after delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel timeout if value changes or component unmounts
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
