import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { useDebounce } from './useDebounce';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test('devuelve el valor inicial de inmediato', () => {
  const { result } = renderHook(() => useDebounce('a', 300));
  expect(result.current).toBe('a');
});

test('actualiza recién después de `ms`', () => {
  const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), {
    initialProps: { v: 'a' },
  });

  rerender({ v: 'ab' });
  expect(result.current).toBe('a'); // todavía no

  act(() => vi.advanceTimersByTime(299));
  expect(result.current).toBe('a');

  act(() => vi.advanceTimersByTime(1));
  expect(result.current).toBe('ab');
});

test('reinicia el retardo con cada cambio (sólo emite el último)', () => {
  const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), {
    initialProps: { v: 'a' },
  });

  rerender({ v: 'ab' });
  act(() => vi.advanceTimersByTime(200));
  rerender({ v: 'abc' });
  act(() => vi.advanceTimersByTime(200));
  expect(result.current).toBe('a'); // ninguno cumplió los 300 seguidos

  act(() => vi.advanceTimersByTime(100));
  expect(result.current).toBe('abc');
});
