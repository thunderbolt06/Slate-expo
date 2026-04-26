import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { X } from 'lucide-react-native';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme/theme-provider';
import { streamSSE, type SseHandle } from '@/lib/api/sse-client';
import { ROUTES } from '@slate/shared/api/routes';
import type { ChatStreamEvent } from '@slate/shared/api/contracts';

type Msg = { role: 'user' | 'assistant'; content: string; agentName?: string };

export function ChatPanel({
  courseId,
  sceneId,
  onClose,
}: {
  courseId: string;
  sceneId: string;
  onClose: () => void;
}) {
  const { tokens } = useTheme();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const sseRef = useRef<SseHandle | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => () => sseRef.current?.close(), []);
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [msgs]);

  const send = async () => {
    if (!draft.trim() || busy) return;
    const u: Msg = { role: 'user', content: draft };
    const placeholder: Msg = { role: 'assistant', content: '' };
    setMsgs((m) => [...m, u, placeholder]);
    setDraft('');
    setBusy(true);

    sseRef.current?.close();
    sseRef.current = await streamSSE<ChatStreamEvent>(
      ROUTES.chat,
      {
        courseId,
        sceneId,
        messages: [...msgs.map(({ role, content }) => ({ role, content })), { role: 'user', content: u.content }],
      },
      {
        onEvent: (e) => {
          if (e.type === 'delta') {
            setMsgs((cur) => {
              const copy = [...cur];
              const last = copy[copy.length - 1];
              if (last) last.content += e.content;
              return copy;
            });
          } else if (e.type === 'agent') {
            setMsgs((cur) => {
              const copy = [...cur];
              const last = copy[copy.length - 1];
              if (last) last.agentName = e.name;
              return copy;
            });
          }
        },
        onClose: () => setBusy(false),
        onError: () => setBusy(false),
      },
    );
  };

  return (
    <View className="flex-1">
      <View className="flex-row items-center justify-between border-b-2 border-foreground/10 p-3">
        <Text className="font-display-bold text-foreground">Discussion</Text>
        <Pressable onPress={onClose} className="rounded-lg p-1">
          <X size={18} color={tokens.foreground} />
        </Pressable>
      </View>

      <ScrollView ref={scrollRef} className="flex-1 p-3" contentContainerStyle={{ gap: 8 }}>
        {msgs.length === 0 ? (
          <Text className="text-center text-sm text-foreground/50">
            Ask the AI agents a question about this scene.
          </Text>
        ) : null}
        {msgs.map((m, i) => (
          <View
            key={i}
            className={`max-w-[88%] rounded-2xl p-3 ${
              m.role === 'user' ? 'self-end bg-primary/15' : 'self-start bg-muted'
            }`}
          >
            {m.agentName ? (
              <Text className="text-xs font-semibold text-accent">{m.agentName}</Text>
            ) : null}
            <Text className="text-foreground">{m.content || '…'}</Text>
          </View>
        ))}
      </ScrollView>

      <View className="flex-row items-end gap-2 border-t-2 border-foreground/10 p-3">
        <View className="flex-1">
          <Input
            value={draft}
            onChangeText={setDraft}
            placeholder="Ask anything…"
            multiline
            onSubmitEditing={send}
            blurOnSubmit={false}
          />
        </View>
        <Button onPress={send} disabled={!draft.trim() || busy} loading={busy}>
          Send
        </Button>
      </View>
    </View>
  );
}
