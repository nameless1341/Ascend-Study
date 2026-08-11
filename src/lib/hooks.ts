import { useEffect, useState } from 'react';

/**
 * Track `prefers-color-scheme` reactively. Re-evaluates on change.
 */
export function usePrefersDark(): boolean {
  const [prefers, setPrefers] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setPrefers(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return prefers;
}

/**
 * Generic min-width matcher — drives the 900 / 640 / 620 px breakpoints
 * that the Flutter LayoutBuilder widgets used.
 */
export function useMinWidth(px: number): boolean {
  const [isWide, setIsWide] = useState(
    () => typeof window === 'object' && window.matchMedia(`(min-width: ${px}px)`).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${px}px)`);
    const handler = (e: MediaQueryListEvent) => setIsWide(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [px]);
  return isWide;
}
