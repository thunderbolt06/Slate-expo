import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Appearance, Platform, type ColorSchemeName } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
import { lightTokens, darkTokens, type Tokens } from './tokens';

type Theme = 'light' | 'dark' | 'system';
const STORAGE_KEY = 'slate-theme';

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'light' | 'dark';
  tokens: Tokens;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function readStored(): Theme {
  if (Platform.OS === 'web') {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      if (v === 'light' || v === 'dark' || v === 'system') return v;
    } catch {}
    return 'system';
  }
  // Native: SecureStore is async; we hydrate after mount. Default 'system'.
  return 'system';
}

function writeStored(t: Theme) {
  if (Platform.OS === 'web') {
    try {
      window.localStorage.setItem(STORAGE_KEY, t);
    } catch {}
    return;
  }
  void SecureStore.setItemAsync(STORAGE_KEY, t);
}

function resolve(t: Theme, system: ColorSchemeName | null): 'light' | 'dark' {
  if (t === 'system') return system === 'dark' ? 'dark' : 'light';
  return t;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { setColorScheme } = useNativeWindColorScheme();
  const [theme, setThemeState] = useState<Theme>(readStored);
  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme(),
  );

  // Hydrate from SecureStore on native after mount.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    void SecureStore.getItemAsync(STORAGE_KEY).then((v) => {
      if (v === 'light' || v === 'dark' || v === 'system') setThemeState(v);
    });
  }, []);

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => setSystemScheme(colorScheme));
    return () => sub.remove();
  }, []);

  const resolvedTheme = useMemo(() => resolve(theme, systemScheme), [theme, systemScheme]);

  useEffect(() => {
    setColorScheme(resolvedTheme);
    if (Platform.OS === 'web') {
      const root = document.documentElement;
      root.classList.toggle('dark', resolvedTheme === 'dark');
      root.classList.toggle('light', resolvedTheme === 'light');
      root.style.colorScheme = resolvedTheme;
    }
  }, [resolvedTheme, setColorScheme]);

  const setTheme = (t: Theme) => {
    writeStored(t);
    setThemeState(t);
  };

  const value = useMemo<ThemeContextType>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      tokens: resolvedTheme === 'dark' ? darkTokens : lightTokens,
    }),
    [theme, resolvedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
