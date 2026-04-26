import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useCertificates } from '@/lib/api/queries';

export default function CertificatesScreen() {
  const c = useCertificates();
  return (
    <View className="flex-1 p-6">
      <Text className="font-display-bold text-2xl text-foreground">Certificates</Text>
      {c.isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlashList
          data={c.data?.certificates ?? []}
          keyExtractor={(x) => x.id}
          estimatedItemSize={96}
          ItemSeparatorComponent={() => <View className="h-2" />}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => item.pdfUrl && Linking.openURL(item.pdfUrl)}
              className="rounded-2xl border-2 border-foreground bg-card p-4"
            >
              <Text className="font-display-bold text-foreground">{item.courseName}</Text>
              <Text className="text-foreground/70">
                Issued {new Date(item.issuedAt).toLocaleDateString()}
              </Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
