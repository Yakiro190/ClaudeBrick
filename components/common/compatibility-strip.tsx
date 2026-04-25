import { CompatibilityProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

const items = [
  { key: 'claudeDesktop', label: 'Desktop' },
  { key: 'claudeCode', label: 'Code' },
  { key: 'claudeApi', label: 'API' },
  { key: 'mcpReady', label: 'MCP' }
] as const;

export function CompatibilityStrip({
  profile,
  className
}: {
  profile: CompatibilityProfile;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map(({ key, label }) => {
        const enabled = profile[key];
        return (
          <div
            key={key}
            className={cn(
              'flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] tracking-wide',
              enabled
                ? 'border-accent/25 bg-accent/8 text-accent'
                : 'border-border/50 bg-transparent text-muted/50'
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                enabled ? 'bg-accent' : 'bg-muted/30'
              )}
            />
            {label}
          </div>
        );
      })}
    </div>
  );
}
