// Mirror of Slate-app/Slate/lib/i18n/types.ts.
import { supportedLocales } from './locales';

export type Locale = (typeof supportedLocales)[number]['code'];
export const defaultLocale: Locale = 'en-US';
