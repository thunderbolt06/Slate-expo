import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api/client';
import { ROUTES } from '@slate/shared/api/routes';

const STEPS = [
  { key: 'name', title: 'What should we call you?', placeholder: 'Your name' },
  { key: 'role', title: 'What do you do?', placeholder: 'Student, teacher, lifelong learner…' },
  { key: 'goals', title: 'What do you want to learn?', placeholder: 'Topics, subjects, goals' },
] as const;

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const current = STEPS[step]!;

  const next = async () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    try {
      await apiFetch(ROUTES.userOnboarding, { method: 'POST', json: { answers } });
      router.replace('/');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: 'center' }}>
      <View className="mx-auto w-full max-w-md">
        <Text className="text-sm text-foreground/60">
          Step {step + 1} of {STEPS.length}
        </Text>
        <Card>
          <CardTitle>{current.title}</CardTitle>
          <CardSubtitle>This helps us tailor recommendations.</CardSubtitle>
          <View className="mt-3">
            <Input
              value={answers[current.key] ?? ''}
              onChangeText={(v) => setAnswers((a) => ({ ...a, [current.key]: v }))}
              placeholder={current.placeholder}
              autoFocus
            />
          </View>
          <View className="mt-4 flex-row justify-between">
            <Button variant="ghost" onPress={() => router.back()} disabled={step === 0 || busy}>
              Back
            </Button>
            <Button onPress={next} disabled={busy} loading={busy}>
              {step < STEPS.length - 1 ? 'Continue' : 'Done'}
            </Button>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}
