import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '../useLocalStorage';

describe('useLocalStorage', () => {
  test('initializes with default value and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', 'initial'));

    expect(result.current[0]).toBe('initial');

    act(() => {
      result.current[1]('updated');
    });

    expect(result.current[0]).toBe('updated');
    expect(JSON.parse(window.localStorage.getItem('test_key'))).toBe('updated');
  });

  test('falls back safely when stored JSON is malformed', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.setItem('bad_json', '{invalid');

    const { result } = renderHook(() => useLocalStorage('bad_json', { count: 0 }));

    expect(result.current[0]).toEqual({ count: 0 });
    consoleSpy.mockRestore();
  });
});
