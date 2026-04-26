import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCourses, useUserPlan } from '@/lib/api/queries';

export default function Home() {
  const courses = useCourses();
  const plan = useUserPlan();

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 20 }}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="font-display-bold text-3xl text-foreground">Welcome back</Text>
          <Text className="text-foreground/70">
            {plan.data ? `${plan.data.creditsRemaining} credits · ${plan.data.planId}` : '—'}
          </Text>
        </View>
        <Link href="/generation-preview" asChild>
          <Button>New classroom</Button>
        </Link>
      </View>

      <Card>
        <CardTitle>Your classrooms</CardTitle>
        <CardSubtitle>Tap any to open the playback view.</CardSubtitle>

        <View className="mt-3">
          {courses.isLoading ? (
            <ActivityIndicator />
          ) : courses.error ? (
            <Text className="text-destructive">Failed to load: {String(courses.error)}</Text>
          ) : !courses.data?.courses.length ? (
            <Text className="text-foreground/60">No classrooms yet — create your first one.</Text>
          ) : (
            <View className="gap-2">
              {courses.data.courses.map((c) => (
                <Link key={c.id} href={`/classroom/${c.id}`} asChild>
                  <View className="rounded-2xl border-2 border-foreground bg-background p-3">
                    <Text className="font-display-bold text-foreground">{c.name}</Text>
                    {c.description ? (
                      <Text numberOfLines={2} className="text-foreground/70">
                        {c.description}
                      </Text>
                    ) : null}
                  </View>
                </Link>
              ))}
            </View>
          )}
        </View>
      </Card>
    </ScrollView>
  );
}
