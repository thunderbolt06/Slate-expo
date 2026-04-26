import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { formatDistanceToNow } from 'date-fns';
import { useMarkNotificationRead, useNotifications } from '@/lib/api/queries';

export default function NotificationsScreen() {
  const list = useNotifications();
  const markRead = useMarkNotificationRead();

  return (
    <View className="flex-1 p-6">
      <Text className="font-display-bold text-2xl text-foreground">Notifications</Text>

      {list.isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlashList
          data={list.data?.notifications ?? []}
          keyExtractor={(n) => n.id}
          estimatedItemSize={88}
          ItemSeparatorComponent={() => <View className="h-px bg-foreground/10" />}
          renderItem={({ item }) => {
            const unread = !item.readAt;
            return (
              <Pressable
                onPress={() => unread && markRead.mutate(item.id)}
                className={`p-3 ${unread ? 'bg-primary/10' : ''}`}
              >
                <View className="flex-row items-center gap-2">
                  {unread ? <View className="h-2 w-2 rounded-full bg-primary" /> : null}
                  <Text className="font-display-bold text-foreground">{item.title}</Text>
                </View>
                <Text className="mt-1 text-foreground/80">{item.body}</Text>
                <Text className="mt-1 text-xs text-foreground/50">
                  {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                </Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
}
