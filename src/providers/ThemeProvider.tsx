// src/providers/ThemeProvider.tsx
import React, { createContext, useContext, useMemo, useState } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';

type Mode = 'system' | 'dark' | 'light';

type Palette = {
  bg: string;
  text: string;
  card: string;
  subtext: string;
};

type ThemeContextValue = {
  mode: Mode;
  setMode: (m: Mode) => void;
  palette: Palette;
};

const defaultLight: Palette = { bg: '#ffffff', text: '#0f1720', card: '#f8fafb', subtext: '#6b7280' };
const defaultDark: Palette = { bg: '#0b0b0b', text: '#f8fafc', card: '#111214', subtext: '#9ca3af' };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<Mode>('system');

  const palette = useMemo<Palette>(() => {
    const useDark = mode === 'dark' || (mode === 'system' && system === 'dark');
    return useDark ? defaultDark : defaultLight;
  }, [mode, system]);

  return <ThemeContext.Provider value={{ mode, setMode, palette }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
