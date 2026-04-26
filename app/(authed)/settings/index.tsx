import { ScrollView, Text, View } from 'react-native';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme/theme-provider';
import { useAuth } from '@/hooks/use-auth';
import { openStripePortal } from '@/lib/billing/stripe';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { signOut, user } = useAuth();
  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text className="font-display-bold text-3xl text-foreground">Settings</Text>

      <Card>
        <CardTitle>Account</CardTitle>
        <CardSubtitle>{user?.email}</CardSubtitle>
        <View className="mt-3 flex-row gap-2">
          <Button variant="outline" onPress={() => openStripePortal()}>
            Manage billing
          </Button>
          <Button variant="destructive" onPress={() => signOut()}>
            Sign out
          </Button>
        </View>
      </Card>

      <Card>
        <CardTitle>Theme</CardTitle>
        <View className="mt-3 flex-row gap-2">
          {(['light', 'dark', 'system'] as const).map((t) => (
            <Button
              key={t}
              variant={theme === t ? 'primary' : 'outline'}
              size="sm"
              onPress={() => setTheme(t)}
            >
              {t[0]!.toUpperCase() + t.slice(1)}
            </Button>
          ))}
        </View>
      </Card>
    </ScrollView>
  );
}
