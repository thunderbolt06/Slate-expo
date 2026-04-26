# Slate Expo (OpenMAIC)

Cross-platform React Native + Expo replica of the Slate webapp.

- **iOS / Android** — native via EAS Build
- **Windows / Linux / macOS** — Expo Web (any modern browser)

The backend is the existing Next.js webapp at `https://slateup.ai`. This client
calls the same `/api/*` routes with a Supabase Bearer token.

## First-time setup

```bash
# from /Slate-all (monorepo root)
pnpm install

# create env
cp Slate-expo/.env.example Slate-expo/.env
# fill EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY,
# EXPO_PUBLIC_GOOGLE_*_CLIENT_ID
```

### Backend changes (one-time, manual)

1. **CORS_ORIGINS** on the webapp — add Expo origins:
   ```
   CORS_ORIGINS=http://localhost:3001,https://slateup.ai,https://www.slateup.ai,openmaic://,exp://192.168.*.*,https://*.exp.host
   ```
2. **Supabase OAuth redirect URLs** — add `openmaic://auth/callback` (and any
   EAS preview URLs) in the Google provider settings.
3. **Google Cloud OAuth client IDs** — create three (iOS, Android, Web) under
   the same project; paste into `.env`.

## Run

```bash
# from Slate-expo/
pnpm start          # bundler
pnpm ios            # iOS simulator
pnpm android        # Android emulator
pnpm web            # Web (defaults to http://localhost:8081)
pnpm typecheck
```

For native builds:

```bash
eas build --profile preview --platform ios
eas build --profile preview --platform android
```

For Web production deploy:

```bash
pnpm build:web      # → dist/  (host on Vercel/Netlify or any static host)
```

## Architecture

| Concern | Choice |
|---|---|
| Routing | Expo Router v4 — `app/` mirrors webapp `app/` |
| Styling | NativeWind v4 — same Tailwind tokens as webapp (`global.css`) |
| State | Zustand stores shared via `@slate/shared` (workspace package) |
| Data fetching | TanStack Query |
| Auth | `@supabase/supabase-js` + AsyncStorage; `expo-auth-session` for Google native |
| SSE | `react-native-sse` on native, `fetch` + `ReadableStream` on web |
| Slides | Native renderer (text/bullets); WebView/iframe fallback for v1 ProseMirror HTML |
| Whiteboard | `@shopify/react-native-skia` + Gesture Handler |
| Audio | `expo-audio` (TTS playback + recorder) |
| Charts/canvas | Skia (native), DOM (web) |
| Billing | Stripe Checkout via `WebBrowser`; Razorpay native module on iOS/Android |

## What's _not_ boot-tested in this scaffold

The scaffold is implementation-complete but the team must run:

```bash
pnpm install        # resolve workspace + native modules
pnpm typecheck      # validate types end-to-end
pnpm expo doctor    # check native config
pnpm expo prebuild  # generate ios/ android/ projects
```

Native modules with config plugins (`expo-audio`, `react-native-skia`, etc.)
require a development build (not Expo Go) — `eas build --profile development`.

## Cross-platform test matrix

| Platform | How |
|---|---|
| iOS | iOS Simulator (Xcode) or device via Expo Dev Client |
| Android | Android Emulator (Android Studio) or device |
| macOS | Browser (Chrome/Safari/Firefox) → `pnpm web` |
| Windows | Browser → `pnpm web` (built dist/) |
| Linux | Browser → `pnpm web` (built dist/) |

Native Windows / Linux / macOS desktop apps via Tauri or Electron wrappers
are intentionally not in scope (per architectural decision); the Web build
runs in any browser on those OSes.
