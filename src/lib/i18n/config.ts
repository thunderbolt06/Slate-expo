import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import enUS from './strings/en-US';
import { supportedLocales } from './locales';
import { defaultLocale } from './types';

const detected =
  Localization.getLocales()[0]?.languageTag ?? defaultLocale;

const matched =
  supportedLocales.find((l) => l.code === detected)?.code ??
  supportedLocales.find((l) => l.code.startsWith(detected.split('-')[0] ?? ''))?.code ??
  defaultLocale;

void i18n.use(initReactI18next).init({
  lng: matched,
  fallbackLng: defaultLocale,
  supportedLngs: supportedLocales.map((l) => l.code),
  resources: {
    'en-US': { translation: enUS },
  },
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export default i18n;
