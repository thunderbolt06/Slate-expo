import { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { streamSSE, type SseHandle } from '@/lib/api/sse-client';
import { ROUTES } from '@slate/shared/api/routes';

type PblPayload = {
  brief: string;
  milestones: Array<{ id: string; title: string; description?: string }>;
};

type Msg = { role: 'user' | 'assistant'; content: string };

export function PblRenderer({ payload, courseId, sceneId }: { payload: unknown; courseId: string; sceneId: string }) {
  const p = (payload ?? { brief: '', milestones: [] }) as PblPayload;
  const [draft, setDraft] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const sseRef = useRef<SseHandle | null>(null);

  useEffect(() => () => sseRef.current?.close(), []);

  const send = async () => {
    if (!draft.trim()) return;
    const userMsg: Msg = { role: 'user', content: draft };
    setMsgs((m) => [...m, userMsg, { role: 'assistant', content: '' }]);
    setDraft('');
    sseRef.current?.close();
    sseRef.current = await streamSSE<{ type: string; content?: string }>(
      ROUTES.pblChat,
      { courseId, sceneId, messages: [...msgs, userMsg] },
      {
        onEvent: (e) => {
          if (e.type === 'delta' && e.content) {
            setMsgs((cur) => {
              const copy = [...cur];
              const last = copy[copy.length - 1];
              if (last) last.content += e.content!;
              return copy;
            });
          }
        },
      },
    );
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 12 }} className="flex-1">
      <Card>
        <CardTitle>Project</CardTitle>
        <CardSubtitle>{p.brief}</CardSubtitle>
        <View className="mt-3 gap-2">
          {p.milestones.map((m) => (
            <View key={m.id} className="rounded-xl border border-foreground/15 p-3">
              <Text className="font-display-bold text-foreground">{m.title}</Text>
              {m.description ? (
                <Text className="mt-1 text-foreground/70">{m.description}</Text>
              ) : null}
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <CardTitle>Discussion</CardTitle>
        <View className="mt-2 gap-2">
          {msgs.map((m, i) => (
            <View
              key={i}
              className={`rounded-xl p-3 ${
                m.role === 'user' ? 'bg-primary/10 self-end' : 'bg-muted'
              }`}
            >
              <Text className="text-foreground">{m.content || '…'}</Text>
            </View>
          ))}
        </View>
        <View className="mt-3 flex-row gap-2">
          <View className="flex-1">
            <Input value={draft} onChangeText={setDraft} placeholder="Reply" multiline />
          </View>
          <Button onPress={send} disabled={!draft.trim()}>
            Send
          </Button>
        </View>
      </Card>
    </ScrollView>
  );
}
