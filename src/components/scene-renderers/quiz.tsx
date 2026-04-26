import { useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { apiFetch } from '@/lib/api/client';
import { ROUTES } from '@slate/shared/api/routes';
import type { QuizGradeResponse } from '@slate/shared/api/contracts';

type QuizPayload = {
  question: string;
  /** If multiple-choice. */
  options?: string[];
  correctIndex?: number;
  /** If short-answer. */
  expected?: string;
  explanation?: string;
};

export function QuizRenderer({ payload, sceneId }: { payload: unknown; sceneId: string }) {
  const q = (payload ?? {}) as QuizPayload;
  const isMcq = !!q.options?.length;
  const [selected, setSelected] = useState<number | null>(null);
  const [answer, setAnswer] = useState('');
  const [graded, setGraded] = useState<QuizGradeResponse | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      if (isMcq) {
        const correct = selected === q.correctIndex;
        setGraded({
          score: correct ? 1 : 0,
          comment: correct
            ? q.explanation ?? 'Correct.'
            : `Not quite. ${q.explanation ?? ''}`.trim(),
        });
      } else {
        const res = await apiFetch<QuizGradeResponse>(ROUTES.quizGrade, {
          method: 'POST',
          json: { question: q.question, expected: q.expected ?? '', answer },
        });
        setGraded(res);
      }
      void apiFetch(ROUTES.analyticsQuizScore, {
        method: 'POST',
        json: { sceneId, score: graded?.score ?? 0 },
      }).catch(() => undefined);
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 12 }} className="flex-1">
      <Card>
        <CardTitle>Quiz</CardTitle>
        <CardSubtitle>{q.question}</CardSubtitle>

        <View className="mt-4 gap-2">
          {isMcq ? (
            q.options!.map((opt, i) => (
              <Button
                key={i}
                variant={selected === i ? 'primary' : 'outline'}
                onPress={() => setSelected(i)}
                disabled={!!graded}
              >
                {opt}
              </Button>
            ))
          ) : (
            <Input
              value={answer}
              onChangeText={setAnswer}
              placeholder="Your answer"
              multiline
              editable={!graded}
            />
          )}
        </View>

        <Button
          className="mt-4"
          onPress={submit}
          disabled={busy || !!graded || (isMcq ? selected === null : !answer.trim())}
        >
          {busy ? <ActivityIndicator /> : 'Submit'}
        </Button>

        {graded ? (
          <View className="mt-4 rounded-2xl border-2 border-foreground bg-muted p-3">
            <Text className="font-display-bold text-foreground">
              {graded.score >= 0.5 ? '✓ ' : '× '}
              Score: {Math.round(graded.score * 100)}%
            </Text>
            <Text className="mt-1 text-foreground/80">{graded.comment}</Text>
          </View>
        ) : null}
      </Card>
    </ScrollView>
  );
}
