// Mirrors brand tokens from Slate-app/Slate/app/globals.css.
// Single source of truth for colors, fonts, radii — used by NativeWind on
// iOS/Android and by Tailwind on Web.
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    '../packages/shared/src/**/*.{ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Brand palette (verbatim from BRAND.md / globals.css).
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        'card-foreground': 'rgb(var(--card-foreground) / <alpha-value>)',
        popover: 'rgb(var(--popover) / <alpha-value>)',
        'popover-foreground': 'rgb(var(--popover-foreground) / <alpha-value>)',
        primary: 'rgb(var(--primary) / <alpha-value>)',
        'primary-foreground': 'rgb(var(--primary-foreground) / <alpha-value>)',
        secondary: 'rgb(var(--secondary) / <alpha-value>)',
        'secondary-foreground': 'rgb(var(--secondary-foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-foreground': 'rgb(var(--muted-foreground) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-foreground': 'rgb(var(--accent-foreground) / <alpha-value>)',
        destructive: 'rgb(var(--destructive) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        input: 'rgb(var(--input) / <alpha-value>)',
        ring: 'rgb(var(--ring) / <alpha-value>)',
        // Slate brand-specific
        'sl-navy': 'rgb(var(--sl-navy) / <alpha-value>)',
        success: '#06D6A0',
        creative: '#8338EC',
        slorange: '#FF6B35',
      },
      fontFamily: {
        sans: ['Nunito_400Regular'],
        'sans-bold': ['Nunito_700Bold'],
        display: ['Fredoka_500Medium'],
        'display-bold': ['Fredoka_700Bold'],
        mono: ['GeistMono_400Regular'],
      },
      borderRadius: {
        sm: 'calc(var(--radius) - 4px)',
        DEFAULT: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        lg: 'var(--radius)',
        xl: 'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 8px)',
        '3xl': 'calc(var(--radius) + 12px)',
        '4xl': 'calc(var(--radius) + 16px)',
      },
      borderWidth: {
        3: '3px',
      },
      boxShadow: {
        // Neubrutalist offset shadow (web only — native uses platform shadow utility).
        neu: '4px 4px 0 #073b4c',
        'neu-lg': '8px 8px 0 #073b4c',
      },
    },
  },
  plugins: [],
};
