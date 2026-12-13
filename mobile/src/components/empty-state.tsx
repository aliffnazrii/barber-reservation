import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { H3, Muted } from '@/components/ui/text';

export function EmptyState({ icon: Icon, title, description, children }: {
  icon: LucideIcon;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <View className="items-center px-8 py-16">
      <Icon size={40} color="#222" strokeWidth={1.5} />
      <H3 className="mt-4 text-center">{title}</H3>
      {description ? <Muted className="mt-2 text-center text-base">{description}</Muted> : null}
      {children ? <View className="mt-6 w-full">{children}</View> : null}
    </View>
  );
}
