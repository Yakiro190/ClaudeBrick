'use client';

import Link from 'next/link';
import { ArrowDown, ArrowUp, CheckCircle2, ExternalLink, Trash2 } from 'lucide-react';
import { RepoItem, StackItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CompatibilityStrip } from '@/components/common/compatibility-strip';
import { useStack } from '@/components/providers/stack-provider';
import { cn } from '@/lib/utils';

interface StackItemCardProps {
  repo: RepoItem;
  item: StackItem;
  index: number;
  max: number;
}

const complexityColor = {
  Beginner: 'text-accent border-accent/20 bg-accent/6',
  Intermediate: 'text-gold border-gold/20 bg-gold/6',
  Advanced: 'text-danger border-danger/20 bg-danger/6'
};

export function StackItemCard({ repo, item, index, max }: StackItemCardProps) {
  const { moveInStack, removeFromStack, markInstalled } = useStack();
  const installed = item.installStatus === 'Installed';

  return (
    <div
      className={cn(
        'brick-connector group relative flex gap-4 rounded-2xl border bg-surface p-4 transition-all duration-200',
        installed
          ? 'border-accent/20 bg-accent/3 hover:border-accent/30'
          : 'border-border hover:border-primary/20 hover:shadow-card-hover'
      )}
    >
      {/* Brick number */}
      <div className="flex shrink-0 flex-col items-center gap-2">
        <div
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-xl border font-mono text-sm font-semibold',
            installed
              ? 'border-accent/30 bg-accent/10 text-accent'
              : 'border-border-bright bg-panel text-muted'
          )}
        >
          {index + 1}
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => moveInStack(repo.id, 'up')}
            className="rounded p-0.5 text-muted transition hover:bg-primary/10 hover:text-slate-200"
            title={index === 0 ? 'Move to bottom' : 'Move up'}
          >
            <ArrowUp className="h-3 w-3" />
          </button>
          <button
            onClick={() => moveInStack(repo.id, 'down')}
            className="rounded p-0.5 text-muted transition hover:bg-primary/10 hover:text-slate-200"
            title={index === max - 1 ? 'Move to top' : 'Move down'}
          >
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-slate-100">{repo.name}</h3>
              {installed && (
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted line-clamp-1">{repo.summary}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <Badge variant={installed ? 'accent' : 'warning'}>
              {item.installStatus}
            </Badge>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <CompatibilityStrip profile={repo.compatibility} />
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className={cn('rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide', complexityColor[repo.complexity])}>
            {repo.complexity}
          </span>
          <span className="rounded-md border border-border/60 bg-panel px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
            {repo.tokenImpact.overhead} token overhead
          </span>
          <span className="rounded-md border border-border/60 bg-panel px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
            {repo.installComplexity}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {!installed && (
              <Button size="sm" variant="secondary" onClick={() => markInstalled(repo.id)}>
                <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                Mark installed
              </Button>
            )}
            <Button size="sm" variant="ghost" asChild>
              <Link href={`/repos/${repo.slug}`}>
                <ExternalLink className="mr-1 h-3.5 w-3.5" />
                View
              </Link>
            </Button>
          </div>
          <button
            onClick={() => removeFromStack(repo.id)}
            className="flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] text-muted transition hover:bg-danger/10 hover:text-danger"
          >
            <Trash2 className="h-3 w-3" />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
