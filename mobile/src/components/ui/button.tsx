import { cva, type VariantProps } from 'class-variance-authority';
import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { cn } from '@/lib/utils';
import { TextClassContext } from './text';

const buttonVariants = cva('flex-row items-center justify-center gap-2 rounded-lg active:opacity-80', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      outline: 'border border-foreground bg-background',
      ghost: 'bg-transparent active:bg-accent',
      destructive: 'bg-destructive',
      link: 'bg-transparent',
    },
    size: {
      default: 'h-12 px-5',
      sm: 'h-9 px-3',
      lg: 'h-14 px-6',
      icon: 'h-10 w-10 rounded-full',
    },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

const buttonTextVariants = cva('font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      destructive: 'text-destructive-foreground',
      link: 'text-foreground underline',
    },
    size: { default: 'text-base', sm: 'text-sm', lg: 'text-lg', icon: '' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

type ButtonProps = PressableProps &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    loading?: boolean;
  };

export function Button({ className, variant, size, loading, disabled, children, ...props }: ButtonProps) {
  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <Pressable
        role="button"
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), (disabled || loading) && 'opacity-50', className)}
        {...props}>
        {loading ? <ActivityIndicator color={variant === 'default' || !variant ? '#fff' : undefined} /> : children}
      </Pressable>
    </TextClassContext.Provider>
  );
}

export { buttonTextVariants, buttonVariants };
