import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)]',
        amber:
          'bg-[var(--cta-amber)] text-[var(--cta-amber-ink)] border border-[var(--cta-amber)] hover:brightness-105',
        outline:
          'border border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[var(--text-faint)] hover:bg-[var(--surface-2)]',
        ghost:
          'bg-transparent text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]',
        biz:
          'bg-transparent text-[var(--biz)] border border-[color-mix(in_srgb,var(--biz)_45%,transparent)] hover:bg-[var(--biz-soft)]',
        tech:
          'bg-transparent text-[var(--tech)] border border-[color-mix(in_srgb,var(--tech)_45%,transparent)] hover:bg-[var(--tech-soft)]',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
