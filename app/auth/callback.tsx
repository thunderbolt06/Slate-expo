import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { supabase } from '@/lib/supabase/client';

export default function AuthCallback() {
  const params = useLocalSearchParams<{ code?: string; next?: string }>();

  useEffect(() => {
    const handle = async () => {
      // On web, supabase-js processes the URL automatically (detectSessionInUrl).
      // On native, deep-link returns through expo-auth-session — typically the
      // session is already attached by signInWithIdToken before we land here.
      // If we received a PKCE `code`, exchange it explicitly.
      if (params.code) {
        await supabase.auth.exchangeCodeForSession(params.code);
      }
      router.replace((params.next as `/${string}`) ?? '/');
    };
    void handle();
  }, [params]);

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <ActivityIndicator />
      <Text className="mt-3 text-foreground/70">Signing you in…</Text>
    </View>
  );
}
