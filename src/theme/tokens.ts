// Brand palette mirror — keep in lockstep with tailwind.config.js, global.css,
// and Slate-app/Slate/app/globals.css.
export type Tokens = {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  destructive: string;
  border: string;
  ring: string;
  success: string;
  creative: string;
  orange: string;
  slNavy: string;
};

export const lightTokens: Tokens = {
  background: '#fdfdfd',
  foreground: '#073b4c',
  card: '#ffffff',
  cardForeground: '#073b4c',
  primary: '#ef476f',
  primaryForeground: '#ffffff',
  secondary: '#ffd166',
  secondaryForeground: '#073b4c',
  accent: '#118ab2',
  accentForeground: '#ffffff',
  muted: '#f0f4f8',
  mutedForeground: '#118ab2',
  destructive: '#ef476f',
  border: '#073b4c',
  ring: '#073b4c',
  success: '#06D6A0',
  creative: '#8338EC',
  orange: '#FF6B35',
  slNavy: '#073b4c',
};

export const darkTokens: Tokens = {
  ...lightTokens,
  background: '#111111',
  foreground: '#f0f0f0',
  card: '#1a1a1a',
  cardForeground: '#f0f0f0',
  muted: '#1a1a1a',
  mutedForeground: '#a3a3a3',
  border: '#333333',
  ring: '#333333',
  slNavy: '#f0f0f0',
};
