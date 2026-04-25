import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] uppercase',
  {
    variants: {
      variant: {
        default: 'border-border bg-panel text-slate-200',
        primary: 'border-primary/30 bg-primary/12 text-primary',
        accent: 'border-accent/30 bg-accent/10 text-accent',
        warning: 'border-gold/30 bg-gold/10 text-gold',
        danger: 'border-danger/30 bg-danger/10 text-danger',
        outline: 'border-border/60 bg-transparent text-muted'
      }
    },
    defaultVariants: { variant: 'default' }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
