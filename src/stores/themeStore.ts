import { useEffect } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { usePrefersDark } from '../lib/hooks';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface ThemeState {
  /** Persisted user choice — system follows the OS preference. */
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  toggle: () => void;
}

/**
 * App-wide theme store — port of lib/providers/theme_provider.dart.
 *
 * `setMode('dark')` toggles the .dark class on <html> (applied in App.tsx
 * via a watching effect). `toggle()` flips between `light` and `dark`
 * only — once toggled, the mode never returns to `system` (matches
 * Flutter behaviour).
 */
export const useThemeMode = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: 'system',
      setMode: (mode) => set({ mode }),
      toggle: () => set({ mode: get().mode === 'dark' ? 'light' : 'dark' }),
    }),
    {
      name: 'ascend.theme',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

/** Resolve the user's effective theme from `mode` and the live OS preference. */
export function resolveEffective(mode: ThemeMode, osDark: boolean): 'light' | 'dark' {
  return mode === 'system' ? (osDark ? 'dark' : 'light') : mode;
}

/**
 * Returns the effective ('light' | 'dark') appearance, derived from the
 * persisted `mode` plus a live watch on `prefers-color-scheme: dark`.
 * Use this hook in any component to pick the right colours.
 */
export function useEffectiveTheme(): 'light' | 'dark' {
  const mode = useThemeMode((s) => s.mode);
  const osDark = usePrefersDark();
  return resolveEffective(mode, osDark);
}

/**
 * Watch the theme store and apply the `dark` class on <html>.
 * Mount once near the root of the tree (App.tsx).
 */
export function useApplyThemeClass(): void {
  const effective = useEffectiveTheme();
  useEffect(() => {
    const root = document.documentElement;
    if (effective === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.colorScheme = effective;
  }, [effective]);
}
