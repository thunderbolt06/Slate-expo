import { Redirect, useLocalSearchParams } from 'expo-router';

/** Short-link alias matching the webapp's /c/[id] route. */
export default function CourseShortlink() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Redirect href={`/classroom/${id}` as `/${string}`} />;
}
