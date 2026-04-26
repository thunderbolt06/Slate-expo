import { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Link } from 'expo-router';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCatalog } from '@/lib/api/queries';

export default function CatalogScreen() {
  const [q, setQ] = useState('');
  const catalog = useCatalog(q);

  return (
    <View className="flex-1 p-6">
      <Text className="font-display-bold text-2xl text-foreground">Catalog</Text>
      <Text className="text-foreground/70">Browse community classrooms</Text>

      <View className="mt-3">
        <Input value={q} onChangeText={setQ} placeholder="Search topics, subjects…" />
      </View>

      <View className="mt-3 flex-1">
        {catalog.isLoading ? (
          <ActivityIndicator />
        ) : (
          <FlashList
            data={catalog.data?.courses ?? []}
            keyExtractor={(item) => item.id}
            estimatedItemSize={120}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <Link href={`/classroom/${item.id}`} asChild>
                <Card className="flex-row gap-3">
                  <View className="flex-1">
                    <CardTitle>{item.name}</CardTitle>
                    {item.description ? (
                      <CardSubtitle className="mt-1">{item.description}</CardSubtitle>
                    ) : null}
                    <Text className="mt-2 text-xs text-foreground/60">
                      {item.authorName ?? 'Anonymous'}
                      {item.rating != null ? `  ·  ${item.rating.toFixed(1)} ★` : ''}
                    </Text>
                  </View>
                </Card>
              </Link>
            )}
          />
        )}
      </View>
    </View>
  );
}
