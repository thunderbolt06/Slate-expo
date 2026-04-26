import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

export default function NotFound() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text className="font-display-bold text-3xl text-foreground">404</Text>
        <Text className="mt-2 text-foreground/70">This screen doesn’t exist.</Text>
        <Link href="/" className="mt-6 rounded-2xl border-2 border-foreground bg-primary px-5 py-3">
          <Text className="font-display-bold text-primary-foreground">Go home</Text>
        </Link>
      </View>
    </>
  );
}
