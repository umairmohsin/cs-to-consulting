import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-dim)]',
        dark:
          'bg-white/8 border-white/12 text-white/75',
        biz:
          'bg-[var(--biz-soft)] border-[color-mix(in_srgb,var(--biz)_35%,transparent)] text-[var(--biz)]',
        tech:
          'bg-[var(--tech-soft)] border-[color-mix(in_srgb,var(--tech)_35%,transparent)] text-[var(--tech)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
