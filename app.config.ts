import type { ExpoConfig } from 'expo/config';

const APP_VARIANT = process.env.APP_VARIANT ?? 'production';
const isDev = APP_VARIANT === 'development';
const isPreview = APP_VARIANT === 'preview';

const bundleId = isDev
  ? 'ai.slateup.openmaic.dev'
  : isPreview
    ? 'ai.slateup.openmaic.preview'
    : 'ai.slateup.openmaic';

const appName = isDev ? 'OpenMAIC (Dev)' : isPreview ? 'OpenMAIC (Preview)' : 'OpenMAIC';

const config: ExpoConfig = {
  name: appName,
  slug: 'openmaic',
  scheme: 'openmaic',
  version: '0.1.0',
  orientation: 'default',
  icon: './assets/images/icon.png',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  splash: {
    image: './assets/images/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#fdfdfd',
    dark: {
      image: './assets/images/splash.png',
      backgroundColor: '#111111',
    },
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    bundleIdentifier: bundleId,
    supportsTablet: true,
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      NSCameraUsageDescription: 'OpenMAIC needs camera access to attach images to your lessons.',
      NSPhotoLibraryUsageDescription: 'OpenMAIC needs photo access to attach images.',
      NSMicrophoneUsageDescription:
        'OpenMAIC needs microphone access for voice questions to AI agents.',
    },
    config: {
      usesNonExemptEncryption: false,
    },
  },
  android: {
    package: bundleId,
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#fdfdfd',
    },
    permissions: ['CAMERA', 'RECORD_AUDIO', 'READ_MEDIA_IMAGES'],
    edgeToEdgeEnabled: true,
  },
  web: {
    bundler: 'metro',
    favicon: './assets/images/favicon.png',
    output: 'static',
  },
  plugins: [
    'expo-router',
    'expo-font',
    'expo-secure-store',
    'expo-web-browser',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash.png',
        resizeMode: 'contain',
        backgroundColor: '#fdfdfd',
        dark: { backgroundColor: '#111111' },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    tsconfigPaths: true,
  },
  extra: {
    apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://slateup.ai',
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
    googleClientIdIos: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '',
    googleClientIdAndroid: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? '',
    googleClientIdWeb: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
    posthogKey: process.env.EXPO_PUBLIC_POSTHOG_KEY ?? '',
    posthogHost: process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
    sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN ?? '',
    appVariant: APP_VARIANT,
    eas: {
      projectId: process.env.EAS_PROJECT_ID ?? '',
    },
  },
  runtimeVersion: { policy: 'fingerprint' },
  updates: {
    url: process.env.EAS_UPDATE_URL,
  },
};

export default config;
