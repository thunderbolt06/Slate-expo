import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/use-auth';
import { useGoogleAuth } from '@/lib/supabase/auth-google';

type Mode = 'signin' | 'signup';

export default function Login() {
  const { signInWithPassword, signUpWithPassword } = useAuth();
  const { signIn: googleSignIn } = useGoogleAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setBusy(true);
    try {
      const fn = mode === 'signin' ? signInWithPassword : signUpWithPassword;
      const { error: e } = await fn(email.trim(), password);
      if (e) {
        setError(e.message);
        return;
      }
      router.replace('/');
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError(null);
    setBusy(true);
    try {
      const { error: e } = await googleSignIn();
      if (e) setError(e.message);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Google sign-in failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mx-auto w-full max-w-md rounded-3xl border-3 border-foreground bg-card p-8 shadow-neu-lg">
          <Text className="font-display-bold text-3xl text-foreground">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </Text>
          <Text className="mt-1 text-foreground/70">
            {mode === 'signin' ? 'Sign in to continue' : 'Start building AI classrooms'}
          </Text>

          <Pressable
            onPress={google}
            disabled={busy}
            className="mt-6 flex-row items-center justify-center rounded-2xl border-2 border-foreground bg-card px-4 py-3"
          >
            <Text className="font-display-bold text-foreground">Continue with Google</Text>
          </Pressable>

          <View className="my-5 flex-row items-center gap-3">
            <View className="h-px flex-1 bg-foreground/20" />
            <Text className="text-xs uppercase text-foreground/50">or</Text>
            <View className="h-px flex-1 bg-foreground/20" />
          </View>

          <Text className="mb-1 text-sm text-foreground/80">Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            placeholder="you@example.com"
            placeholderTextColor="rgba(7,59,76,0.4)"
            className="rounded-xl border-2 border-foreground bg-background px-3 py-3 text-foreground"
          />

          <Text className="mb-1 mt-4 text-sm text-foreground/80">Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            placeholder="••••••••"
            placeholderTextColor="rgba(7,59,76,0.4)"
            className="rounded-xl border-2 border-foreground bg-background px-3 py-3 text-foreground"
          />

          {error ? (
            <Text className="mt-3 text-sm text-destructive">{error}</Text>
          ) : null}

          <Pressable
            onPress={submit}
            disabled={busy || !email || !password}
            className="mt-5 items-center rounded-2xl border-2 border-foreground bg-primary px-4 py-3 disabled:opacity-60"
          >
            {busy ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="font-display-bold text-primary-foreground">
                {mode === 'signin' ? 'Sign in' : 'Sign up'}
              </Text>
            )}
          </Pressable>

          <Pressable onPress={() => setMode(mode === 'signin' ? 'signup' : 'signin')}>
            <Text className="mt-4 text-center text-sm text-accent">
              {mode === 'signin'
                ? 'New here? Create an account'
                : 'Already have an account? Sign in'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
