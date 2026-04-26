import { View, Text, type ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

export function Card({ className, ...rest }: ViewProps & { className?: string }) {
  return (
    <View
      {...rest}
      className={cn(
        'rounded-3xl border-3 border-foreground bg-card p-5',
        className,
      )}
    />
  );
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Text className={cn('font-display-bold text-lg text-foreground', className)}>{children}</Text>
  );
}

export function CardSubtitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <Text className={cn('text-sm text-foreground/70', className)}>{children}</Text>;
}
