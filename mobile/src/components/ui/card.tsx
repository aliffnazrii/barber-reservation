import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';
import { Text } from './text';

type Props = ViewProps & { className?: string };

export function Card({ className, ...props }: Props) {
  return <View className={cn('rounded-xl border border-border bg-card shadow-sm shadow-black/5', className)} {...props} />;
}

export function CardHeader({ className, ...props }: Props) {
  return <View className={cn('gap-1.5 p-5', className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.ComponentProps<typeof Text>) {
  return <Text className={cn('text-lg font-semibold', className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.ComponentProps<typeof Text>) {
  return <Text className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export function CardContent({ className, ...props }: Props) {
  return <View className={cn('px-5 pb-5', className)} {...props} />;
}

export function CardFooter({ className, ...props }: Props) {
  return <View className={cn('flex-row items-center px-5 pb-5', className)} {...props} />;
}
