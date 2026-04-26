import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Canvas, Path, Skia } from '@shopify/react-native-skia';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import { Eraser, Undo2 } from 'lucide-react-native';
import { useTheme } from '@/theme/theme-provider';

type Stroke = { d: string; color: string; width: number };

const COLORS = ['#073b4c', '#ef476f', '#ffd166', '#118ab2', '#06d6a0'];

export function Whiteboard() {
  const { tokens } = useTheme();
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState<string>('#073b4c');
  const [width, setWidth] = useState<number>(4);
  const [active, setActive] = useState<Stroke | null>(null);

  const start = (x: number, y: number) => setActive({ d: `M ${x} ${y}`, color, width });
  const move = (x: number, y: number) =>
    setActive((cur) => (cur ? { ...cur, d: `${cur.d} L ${x} ${y}` } : cur));
  const end = () =>
    setActive((cur) => {
      if (cur) setStrokes((arr) => [...arr, cur]);
      return null;
    });

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => runOnJS(start)(e.x, e.y))
    .onUpdate((e) => runOnJS(move)(e.x, e.y))
    .onEnd(() => runOnJS(end)());

  const undo = () => setStrokes((s) => s.slice(0, -1));
  const clear = () => setStrokes([]);

  return (
    <View className="flex-1 bg-card">
      <View className="flex-row items-center gap-2 border-b-2 border-foreground/10 p-2">
        {COLORS.map((c) => (
          <Pressable
            key={c}
            onPress={() => setColor(c)}
            className={`h-7 w-7 rounded-full border-2 ${color === c ? 'border-foreground' : 'border-transparent'}`}
            style={{ backgroundColor: c }}
            accessibilityLabel={`Color ${c}`}
          />
        ))}
        <View className="flex-1" />
        <Pressable onPress={undo} className="rounded-lg border-2 border-foreground p-2">
          <Undo2 size={16} color={tokens.foreground} />
        </Pressable>
        <Pressable onPress={clear} className="rounded-lg border-2 border-foreground p-2">
          <Eraser size={16} color={tokens.foreground} />
        </Pressable>
      </View>

      <GestureDetector gesture={pan}>
        <Canvas style={{ flex: 1 }}>
          {strokes.map((s, i) => (
            <Path
              key={i}
              path={Skia.Path.MakeFromSVGString(s.d) ?? Skia.Path.Make()}
              color={s.color}
              style="stroke"
              strokeWidth={s.width}
              strokeCap="round"
              strokeJoin="round"
            />
          ))}
          {active ? (
            <Path
              path={Skia.Path.MakeFromSVGString(active.d) ?? Skia.Path.Make()}
              color={active.color}
              style="stroke"
              strokeWidth={active.width}
              strokeCap="round"
              strokeJoin="round"
            />
          ) : null}
        </Canvas>
      </GestureDetector>
    </View>
  );
}
