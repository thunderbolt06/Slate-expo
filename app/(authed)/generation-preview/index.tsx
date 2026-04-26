import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { fetchJobStatus, submitGenerateClassroom } from '@/lib/generation/generate';
import { streamSSE, type SseHandle } from '@/lib/api/sse-client';
import { ROUTES } from '@slate/shared/api/routes';
import type { SceneOutlineEvent } from '@slate/shared/api/contracts';
import { pickPdf, type PickedDoc } from '@/components/media/document-picker';
import { uploadDoc } from '@/lib/media/upload';

type Phase = 'idle' | 'streaming' | 'queued' | 'running' | 'completed' | 'failed';

export default function GenerationPreview() {
  const [topic, setTopic] = useState('');
  const [outlines, setOutlines] = useState<unknown[]>([]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pdf, setPdf] = useState<PickedDoc | null>(null);
  const sseRef = useRef<SseHandle | null>(null);

  useEffect(() => () => sseRef.current?.close(), []);

  const start = async () => {
    setError(null);
    setOutlines([]);
    setPhase('streaming');

    sseRef.current?.close();
    sseRef.current = await streamSSE<SceneOutlineEvent>(
      ROUTES.generateSceneOutlinesStream,
      { prompt: topic },
      {
        onEvent: (e) => {
          if (e.type === 'outline') setOutlines((cur) => [...cur, e.outline]);
          if (e.type === 'error') setError(e.message);
        },
        onError: (e) => setError(e.message),
      },
    );

    try {
      let pdfMeta: { storageId: string; pageCount: number } | null = null;
      if (pdf) {
        const uploaded = await uploadDoc<{ data: { metadata: { pageCount: number; storageId?: string } } }>(
          ROUTES.parsePdf,
          pdf,
        );
        pdfMeta = {
          storageId: uploaded.data.metadata.storageId ?? '',
          pageCount: uploaded.data.metadata.pageCount,
        };
      }
      const { jobId } = await submitGenerateClassroom({ prompt: topic, pdf: pdfMeta });
      setPhase('queued');
      void poll(jobId);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Submit failed');
      setPhase('failed');
    }
  };

  const poll = async (jobId: string) => {
    while (true) {
      try {
        const status = await fetchJobStatus(jobId);
        if (status.status === 'queued' || status.status === 'running') {
          setPhase(status.status);
          setProgress(status.progress);
          await new Promise((r) => setTimeout(r, 2000));
          continue;
        }
        if (status.status === 'completed') {
          setPhase('completed');
          router.replace(`/classroom/${status.courseId}` as `/${string}`);
          return;
        }
        if (status.status === 'failed') {
          setPhase('failed');
          setError(status.error);
        }
        return;
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Polling failed');
        setPhase('failed');
        return;
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <View>
        <Text className="font-display-bold text-3xl text-foreground">New classroom</Text>
        <Text className="text-foreground/70">
          Describe a topic — the AI builds the lesson, slides, quizzes and discussion.
        </Text>
      </View>

      <Card>
        <Input
          label="Topic"
          value={topic}
          onChangeText={setTopic}
          placeholder="e.g. The Krebs cycle, for high schoolers"
          multiline
        />

        <View className="mt-3 flex-row items-center gap-2">
          <Button variant="outline" size="sm" onPress={async () => setPdf(await pickPdf())}>
            {pdf ? `${pdf.name} ✓` : 'Attach PDF'}
          </Button>
          {pdf ? (
            <Button variant="ghost" size="sm" onPress={() => setPdf(null)}>
              Remove
            </Button>
          ) : null}
        </View>

        <Button onPress={start} disabled={!topic || phase === 'streaming'} className="mt-4">
          {phase === 'idle' || phase === 'completed' || phase === 'failed'
            ? 'Generate'
            : phase === 'streaming'
              ? 'Streaming outline…'
              : phase === 'queued'
                ? 'Queued…'
                : `Generating (${Math.round(progress * 100)}%)`}
        </Button>

        {phase === 'queued' || phase === 'running' ? (
          <View className="mt-3 flex-row items-center gap-2">
            <ActivityIndicator size="small" />
            <Text className="text-foreground/70">{Math.round(progress * 100)}%</Text>
          </View>
        ) : null}

        {error ? <Text className="mt-3 text-destructive">{error}</Text> : null}
      </Card>

      {outlines.length ? (
        <Card>
          <CardTitle>Outline</CardTitle>
          <CardSubtitle>{outlines.length} scenes streamed</CardSubtitle>
          <View className="mt-2 gap-2">
            {outlines.map((o, i) => (
              <View key={i} className="rounded-xl border border-foreground/15 p-3">
                <Text className="text-foreground" numberOfLines={3}>
                  {typeof o === 'string' ? o : JSON.stringify(o)}
                </Text>
              </View>
            ))}
          </View>
        </Card>
      ) : null}
    </ScrollView>
  );
}
