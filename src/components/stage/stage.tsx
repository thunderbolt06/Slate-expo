import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react-native';
import { useTheme } from '@/theme/theme-provider';
import { useBreakpoint } from '@/lib/responsive/breakpoints';
import { Button } from '@/components/ui/button';
import { SceneRenderer, type Scene } from './scene-renderer';
import { ChatPanel } from '@/components/chat/chat-panel';

export function Stage({
  courseId,
  title,
  scenes,
}: {
  courseId: string;
  title: string;
  scenes: Scene[];
}) {
  const { tokens } = useTheme();
  const { isDesktop } = useBreakpoint();
  const [index, setIndex] = useState(0);
  const [chatOpen, setChatOpen] = useState(isDesktop);

  const scene = scenes[index];

  return (
    <View className="flex-1 flex-row">
      {/* Scene list */}
      {isDesktop ? (
        <ScrollView className="w-56 border-r-2 border-foreground/10 bg-card">
          {scenes.map((s, i) => (
            <Pressable
              key={s.id}
              onPress={() => setIndex(i)}
              className={`border-b border-foreground/10 p-3 ${i === index ? 'bg-primary/10' : ''}`}
            >
              <Text className="text-xs text-foreground/60">Scene {i + 1}</Text>
              <Text numberOfLines={2} className="font-display text-foreground">
                {s.title ?? s.type}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      <View className="flex-1">
        <View className="flex-row items-center justify-between border-b-2 border-foreground/10 bg-card p-3">
          <View className="flex-1">
            <Text numberOfLines={1} className="font-display-bold text-foreground">
              {title}
            </Text>
            <Text className="text-xs text-foreground/60">
              Scene {index + 1} of {scenes.length}
            </Text>
          </View>
          <Pressable
            onPress={() => setChatOpen((v) => !v)}
            className="rounded-xl border-2 border-foreground p-2"
          >
            <MessageSquare size={18} color={tokens.foreground} />
          </Pressable>
        </View>

        <View className="flex-1">
          {scene ? (
            <SceneRenderer scene={scene} courseId={courseId} />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text className="text-foreground/60">No scenes</Text>
            </View>
          )}
        </View>

        <View className="flex-row items-center justify-between border-t-2 border-foreground/10 bg-card p-3">
          <Button
            variant="outline"
            onPress={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            <ChevronLeft size={16} color={tokens.foreground} /> Back
          </Button>
          <Button
            onPress={() => setIndex((i) => Math.min(scenes.length - 1, i + 1))}
            disabled={index >= scenes.length - 1}
          >
            Next <ChevronRight size={16} color={tokens.primaryForeground} />
          </Button>
        </View>
      </View>

      {chatOpen ? (
        <View
          className={
            isDesktop
              ? 'w-80 border-l-2 border-foreground/10 bg-card'
              : 'absolute inset-0 bg-card'
          }
        >
          <ChatPanel courseId={courseId} sceneId={scene?.id ?? ''} onClose={() => setChatOpen(false)} />
        </View>
      ) : null}
    </View>
  );
}
