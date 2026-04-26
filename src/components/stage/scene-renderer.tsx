import { Text, View } from 'react-native';
import { SlideRenderer } from '@/components/scene-renderers/slide';
import { QuizRenderer } from '@/components/scene-renderers/quiz';
import { InteractiveRenderer } from '@/components/scene-renderers/interactive';
import { PblRenderer } from '@/components/scene-renderers/pbl';

export type Scene = {
  id: string;
  type: 'slide' | 'quiz' | 'interactive' | 'pbl';
  title?: string;
  payload: unknown;
};

export function SceneRenderer({ scene, courseId }: { scene: Scene; courseId: string }) {
  switch (scene.type) {
    case 'slide':
      return <SlideRenderer payload={scene.payload} courseId={courseId} sceneId={scene.id} />;
    case 'quiz':
      return <QuizRenderer payload={scene.payload} sceneId={scene.id} />;
    case 'interactive':
      return <InteractiveRenderer payload={scene.payload} courseId={courseId} sceneId={scene.id} />;
    case 'pbl':
      return <PblRenderer payload={scene.payload} courseId={courseId} sceneId={scene.id} />;
    default:
      return (
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground/60">Unknown scene type</Text>
        </View>
      );
  }
}
