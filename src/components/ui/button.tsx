import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type Size = 'sm' | 'md' | 'lg';

const VARIANT: Record<Variant, string> = {
  primary: 'bg-primary border-2 border-foreground',
  secondary: 'bg-secondary border-2 border-foreground',
  outline: 'bg-card border-2 border-foreground',
  ghost: 'bg-transparent',
  destructive: 'bg-destructive border-2 border-foreground',
};

const TEXT: Record<Variant, string> = {
  primary: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  outline: 'text-foreground',
  ghost: 'text-foreground',
  destructive: 'text-primary-foreground',
};

const SIZE: Record<Size, string> = {
  sm: 'px-3 py-2 rounded-xl',
  md: 'px-4 py-2.5 rounded-2xl',
  lg: 'px-5 py-3 rounded-2xl',
};

export type ButtonProps = PressableProps & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children?: React.ReactNode;
  textClassName?: string;
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  children,
  className,
  textClassName,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      className={cn(
        'flex-row items-center justify-center',
        VARIANT[variant],
        SIZE[size],
        isDisabled && 'opacity-60',
        typeof className === 'string' ? className : '',
      )}
    >
      {loading ? (
        <ActivityIndicator size="small" />
      ) : typeof children === 'string' ? (
        <Text className={cn('font-display-bold', TEXT[variant], textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
