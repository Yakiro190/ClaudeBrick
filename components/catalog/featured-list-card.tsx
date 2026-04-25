import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FeaturedList, RepoItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const efficiencyVariant = {
  Excellent: 'accent' as const,
  Balanced: 'warning' as const,
  Heavy: 'danger' as const
};

export function FeaturedListCard({ list, items }: { list: FeaturedList; items: RepoItem[] }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface shadow-card transition-all duration-200 hover:border-primary/20 hover:shadow-card-hover">
      <div className="flex flex-col gap-1 p-5 pb-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Preset</p>
        <h3 className="text-sm font-semibold tracking-tight text-slate-100">{list.title}</h3>
        <p className="text-xs leading-relaxed text-muted">{list.description}</p>
      </div>

      <div className="flex flex-col gap-1.5 px-4 pb-4">
        {items.map((item, i) => (
          <Link
            key={item.id}
            href={`/repos/${item.slug}`}
            className="group/item flex items-center justify-between rounded-lg border border-border/50 bg-panel/60 px-3 py-2 transition hover:border-border-bright hover:bg-panel"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[9px] font-medium text-muted border border-border/60">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-200">{item.name}</p>
                <p className={cn('font-mono text-[9px] uppercase tracking-wide', {
                  'text-accent': item.tokenImpact.efficiency === 'Excellent',
                  'text-gold': item.tokenImpact.efficiency === 'Balanced',
                  'text-danger': item.tokenImpact.efficiency === 'Heavy',
                })}>
                  {item.tokenImpact.efficiency} tokens
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-muted opacity-0 transition group-hover/item:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}
