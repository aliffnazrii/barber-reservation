import { Text } from './text';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

export function Label({ className, ...props }: ComponentProps<typeof Text>) {
  return <Text className={cn('mb-1.5 text-sm font-medium', className)} {...props} />;
}

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return <Text className="mt-1 text-sm text-destructive">{children}</Text>;
}
