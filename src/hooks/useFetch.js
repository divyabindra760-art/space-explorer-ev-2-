import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Enhanced Data Fetching Hook with AbortController, Retry logic, and Race-Condition Protection
 * Demonstrates:
 * - useState, useEffect, useCallback, useRef
 * - AbortController cleanup to cancel stale in-flight network requests
 * - Manual retry mechanism with retry count limits
 * - Loading, success, empty, and error states
 */
export function useFetch(fetchFn, autoFetch = true, maxRetries = 3) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // References to keep track of active abort controller and request sequence
  const abortControllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const executeFetch = useCallback(
    async (...args) => {
      // Abort any pending fetch request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const currentRequestId = ++requestIdRef.current;

      setLoading(true);
      setError(null);

      try {
        const result = await fetchFn(controller.signal, ...args);

        // Prevent race condition: only update state if this is the most recent request
        if (currentRequestId === requestIdRef.current) {
          setData(result);
          setError(null);
          return result;
        }
      } catch (err) {
        // Ignore deliberate abort signals
        if (err.name === 'AbortError') {
          return null;
        }
        if (currentRequestId === requestIdRef.current) {
          setError(err.message || 'Failed to fetch telemetry or space data');
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    },
    [fetchFn]
  );

  const retry = useCallback(() => {
    if (retryCount < maxRetries) {
      setRetryCount((prev) => prev + 1);
      return executeFetch();
    }
  }, [retryCount, maxRetries, executeFetch]);

  useEffect(() => {
    if (autoFetch) {
      executeFetch();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [autoFetch, executeFetch]);

  return {
    data,
    loading,
    error,
    refetch: executeFetch,
    retry,
    retryCount,
    canRetry: retryCount < maxRetries
  };
}
