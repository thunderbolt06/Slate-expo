// Mirror of Slate-app/Slate/lib/i18n/locales.ts.
export type LocaleEntry = {
  code: string;
  label: string;
  shortLabel: string;
};

export const supportedLocales = [
  { code: 'en-US', label: 'English', shortLabel: 'EN' },
] as const satisfies readonly LocaleEntry[];
