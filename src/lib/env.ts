import Constants from 'expo-constants';

type Extra = {
  apiBaseUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  googleClientIdIos: string;
  googleClientIdAndroid: string;
  googleClientIdWeb: string;
  posthogKey: string;
  posthogHost: string;
  sentryDsn: string;
  appVariant: 'development' | 'preview' | 'production';
};

const extra = (Constants.expoConfig?.extra ?? {}) as Partial<Extra>;

export const env: Extra = {
  apiBaseUrl: extra.apiBaseUrl || 'https://slateup.ai',
  supabaseUrl: extra.supabaseUrl ?? '',
  supabaseAnonKey: extra.supabaseAnonKey ?? '',
  googleClientIdIos: extra.googleClientIdIos ?? '',
  googleClientIdAndroid: extra.googleClientIdAndroid ?? '',
  googleClientIdWeb: extra.googleClientIdWeb ?? '',
  posthogKey: extra.posthogKey ?? '',
  posthogHost: extra.posthogHost || 'https://us.i.posthog.com',
  sentryDsn: extra.sentryDsn ?? '',
  appVariant: (extra.appVariant as Extra['appVariant']) ?? 'production',
};

export const isDev = env.appVariant === 'development';
