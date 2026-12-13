import { cva, type VariantProps } from 'class-variance-authority';
import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';
import { TextClassContext } from './text';

const badgeVariants = cva('flex-row items-center self-start rounded-full px-2.5 py-1', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      outline: 'border border-border bg-background',
    },
  },
  defaultVariants: { variant: 'default' },
});

const badgeText = cva('text-xs font-semibold', {
  variants: {
    variant: { default: 'text-primary-foreground', secondary: 'text-secondary-foreground', outline: 'text-foreground' },
  },
  defaultVariants: { variant: 'default' },
});

type Props = ViewProps & VariantProps<typeof badgeVariants> & { className?: string };

export function Badge({ className, variant, ...props }: Props) {
  return (
    <TextClassContext.Provider value={badgeText({ variant })}>
      <View className={cn(badgeVariants({ variant }), className)} {...props} />
    </TextClassContext.Provider>
  );
}
