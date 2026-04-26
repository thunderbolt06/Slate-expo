import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as SecureStore from 'expo-secure-store';
import './config';
import { defaultLocale, type Locale } from './types';

const STORAGE_KEY = 'locale';

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string, options?: Record<string, unknown>) => string;
};

const I18nContext = createContext<Ctx | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { t, i18n } = useTranslation();
  const [locale, setLocaleState] = useState<Locale>((i18n.language || defaultLocale) as Locale);

  useEffect(() => {
    const read =
      Platform.OS === 'web'
        ? Promise.resolve(window.localStorage.getItem(STORAGE_KEY))
        : SecureStore.getItemAsync(STORAGE_KEY);
    void read.then((stored) => {
      if (stored && stored !== i18n.language) {
        void i18n.changeLanguage(stored);
        setLocaleState(stored as Locale);
      }
    });
  }, [i18n]);

  const setLocale = useCallback(
    (l: Locale) => {
      void i18n.changeLanguage(l);
      setLocaleState(l);
      if (Platform.OS === 'web') {
        try {
          window.localStorage.setItem(STORAGE_KEY, l);
        } catch {}
      } else {
        void SecureStore.setItemAsync(STORAGE_KEY, l);
      }
    },
    [i18n],
  );

  const value = useMemo<Ctx>(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
