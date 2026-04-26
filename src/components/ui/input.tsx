import { forwardRef } from 'react';
import { TextInput, type TextInputProps, View, Text } from 'react-native';
import { cn } from '@/lib/utils';

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  className?: string;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, className, ...rest },
  ref,
) {
  return (
    <View>
      {label ? <Text className="mb-1 text-sm text-foreground/80">{label}</Text> : null}
      <TextInput
        ref={ref}
        placeholderTextColor="rgba(7,59,76,0.4)"
        className={cn(
          'rounded-xl border-2 border-foreground bg-background px-3 py-3 text-foreground',
          error && 'border-destructive',
          className,
        )}
        {...rest}
      />
      {error ? <Text className="mt-1 text-xs text-destructive">{error}</Text> : null}
    </View>
  );
});
