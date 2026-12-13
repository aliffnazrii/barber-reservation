import type { ComponentProps } from 'react';
import { TextInput } from 'react-native';

import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof TextInput> & { className?: string; invalid?: boolean };

// React 19: `ref` is a regular prop, no forwardRef needed.
export function Input({ className, invalid, ...props }: Props) {
  return (
    <TextInput
      placeholderTextColor="#717171"
      className={cn(
        'h-14 rounded-lg border border-input bg-background px-4 text-base text-foreground',
        'focus:border-2 focus:border-foreground',
        invalid && 'border-destructive',
        props.editable === false && 'opacity-50',
        className,
      )}
      {...props}
    />
  );
}
