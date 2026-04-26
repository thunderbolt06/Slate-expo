import { ActivityIndicator, View } from 'react-native';
import { Redirect, Slot } from 'expo-router';
import { useAuth } from '@/hooks/use-auth';
import { Shell } from '@/components/layout/shell';

export default function AuthedLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator />
      </View>
    );
  }

  if (!session) return <Redirect href="/auth/login" />;

  return (
    <Shell>
      <Slot />
    </Shell>
  );
}
