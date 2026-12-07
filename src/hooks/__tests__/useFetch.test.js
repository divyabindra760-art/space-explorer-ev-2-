import { renderHook, waitFor, act } from '@testing-library/react';
import { useFetch } from '../useFetch';

describe('useFetch', () => {
  test('resolves loading and data states on successful fetch', async () => {
    const mockFetchFn = jest.fn().mockResolvedValue({ altitude: 420 });
    const { result } = renderHook(() => useFetch(mockFetchFn, true));

    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual({ altitude: 420 });
    expect(result.current.error).toBeNull();
  });

  test('handles errors and supports bounded manual retry', async () => {
    const mockFetchFn = jest
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce({ altitude: 419 });

    const { result } = renderHook(() => useFetch(mockFetchFn, true, 2));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network down');
    expect(result.current.canRetry).toBe(true);

    await act(async () => {
      await result.current.retry();
    });

    expect(result.current.error).toBeNull();
    expect(result.current.data).toEqual({ altitude: 419 });
    expect(result.current.retryCount).toBe(1);
  });

  test('aborts active AbortController signal on unmount', () => {
    let capturedSignal = null;
    const mockFetchFn = jest.fn((signal) => {
      capturedSignal = signal;
      return new Promise(() => {});
    });

    const { unmount } = renderHook(() => useFetch(mockFetchFn, true));
    expect(capturedSignal.aborted).toBe(false);

    unmount();
    expect(capturedSignal.aborted).toBe(true);
  });
});
