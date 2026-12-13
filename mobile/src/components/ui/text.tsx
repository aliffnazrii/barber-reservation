import { Slot } from '@rn-primitives/slot';
import { createContext, useContext } from 'react';
import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '@/lib/utils';

/** Lets a parent (e.g. Button) set the default text classes for its children. */
export const TextClassContext = createContext<string | undefined>(undefined);

type Props = TextProps & { className?: string; asChild?: boolean };

export function Text({ className, asChild = false, ...props }: Props) {
  const textClass = useContext(TextClassContext);
  const Component = asChild ? Slot : RNText;
  return <Component className={cn('text-base text-foreground', textClass, className)} {...props} />;
}

export function H1({ className, ...props }: Props) {
  return <Text role="heading" aria-level={1} className={cn('text-3xl font-bold tracking-tight', className)} {...props} />;
}

export function H2({ className, ...props }: Props) {
  return <Text role="heading" aria-level={2} className={cn('text-2xl font-semibold tracking-tight', className)} {...props} />;
}

export function H3({ className, ...props }: Props) {
  return <Text role="heading" aria-level={3} className={cn('text-lg font-semibold', className)} {...props} />;
}

export function Muted({ className, ...props }: Props) {
  return <Text className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
