import { ScrollView, Text, View } from 'react-native';
import { Card, CardSubtitle, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { startStripeCheckout } from '@/lib/billing/stripe';
import { useUserPlan } from '@/lib/api/queries';

const TIERS = [
  { id: 'free', name: 'Free', price: '$0', features: ['3 classrooms / mo', 'Limited models'] },
  { id: 'pro', name: 'Pro', price: '$19/mo', features: ['Unlimited classrooms', 'All models'] },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '$249',
    features: ['One-time payment', 'All future updates'],
  },
];

export default function Pricing() {
  const plan = useUserPlan();
  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <View>
        <Text className="font-display-bold text-3xl text-foreground">Pricing</Text>
        <Text className="text-foreground/70">
          Current plan: {plan.data?.planId ?? '—'} · {plan.data?.creditsRemaining ?? 0} credits
        </Text>
      </View>
      {TIERS.map((tier) => (
        <Card key={tier.id}>
          <View className="flex-row items-center justify-between">
            <View>
              <CardTitle>{tier.name}</CardTitle>
              <CardSubtitle>{tier.price}</CardSubtitle>
            </View>
            <Button
              onPress={() =>
                startStripeCheckout({
                  type: tier.id === 'lifetime' ? 'topup' : 'subscription',
                  priceId: tier.id,
                })
              }
              variant={tier.id === 'pro' ? 'primary' : 'outline'}
            >
              Choose
            </Button>
          </View>
          <View className="mt-3 gap-1">
            {tier.features.map((f) => (
              <Text key={f} className="text-foreground/80">• {f}</Text>
            ))}
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}
