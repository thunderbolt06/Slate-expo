import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Stage } from '@/components/stage/stage';
import { ROUTES } from '@slate/shared/api/routes';
import { apiFetch } from '@/lib/api/client';

type CourseDetail = {
  course: { id: string; name: string };
  stage: unknown;
  scenes: Array<{
    id: string;
    type: 'slide' | 'quiz' | 'interactive' | 'pbl';
    title?: string;
    payload: unknown;
  }>;
};

export default function ClassroomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [data, setData] = useState<CourseDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    void apiFetch<CourseDetail>(ROUTES.courseContent(id))
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message ?? 'Load failed'));
    return () => {
      cancelled = true;
    };
  }, [id]);

  const sceneList = useMemo(() => data?.scenes ?? [], [data]);

  if (error)
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-destructive">{error}</Text>
      </View>
    );
  if (!data)
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
      </View>
    );

  return <Stage courseId={id!} title={data.course.name} scenes={sceneList} />;
}
