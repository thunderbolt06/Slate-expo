import { ActivityIndicator, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useLeaderboard } from '@/lib/api/queries';

export default function LeaderboardScreen() {
  const lb = useLeaderboard();

  return (
    <View className="flex-1 p-6">
      <Text className="font-display-bold text-2xl text-foreground">Leaderboard</Text>
      {lb.isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlashList
          data={lb.data?.users ?? []}
          keyExtractor={(u) => u.userId}
          estimatedItemSize={64}
          renderItem={({ item }) => (
            <View className="flex-row items-center justify-between border-b-2 border-foreground/10 py-3">
              <View className="flex-row items-center gap-3">
                <Text className="w-8 font-display-bold text-foreground">#{item.rank}</Text>
                <Text className="font-display text-foreground">{item.displayName}</Text>
              </View>
              <Text className="font-display-bold text-primary">{item.points} pts</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
