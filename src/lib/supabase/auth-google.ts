import { Platform } from 'react-native';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { supabase } from './client';
import { env } from '@/lib/env';

WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuth() {
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    iosClientId: env.googleClientIdIos || undefined,
    androidClientId: env.googleClientIdAndroid || undefined,
    webClientId: env.googleClientIdWeb || undefined,
    selectAccount: true,
    redirectUri: AuthSession.makeRedirectUri({
      scheme: 'openmaic',
      path: 'auth/callback',
    }),
  });

  const signIn = async () => {
    if (Platform.OS === 'web') {
      // Use Supabase's hosted OAuth on web — faster + handles refresh tokens.
      return supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/auth/callback' },
      });
    }
    const result = await promptAsync();
    if (result?.type !== 'success') return { data: null, error: new Error('cancelled') };
    const idToken = result.params.id_token ?? result.authentication?.idToken;
    if (!idToken) return { data: null, error: new Error('no id_token') };
    return supabase.auth.signInWithIdToken({ provider: 'google', token: idToken });
  };

  return { signIn, request, response };
}
