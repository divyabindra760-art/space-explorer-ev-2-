import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('delays updating value until specified delay elapses', () => {
    const { result, rerender } = renderHook(({ val, delay }) => useDebounce(val, delay), {
      initialProps: { val: 'M', delay: 300 },
    });

    expect(result.current).toBe('M');

    rerender({ val: 'Ma', delay: 300 });
    rerender({ val: 'Mars', delay: 300 });

    // Before 300ms, value remains initial
    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(result.current).toBe('M');

    // After full 300ms from last update, debounced value updates to latest
    act(() => {
      jest.advanceTimersByTime(100);
    });
    expect(result.current).toBe('Mars');
  });
});
