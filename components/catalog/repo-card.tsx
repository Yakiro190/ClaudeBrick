'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Bookmark, GitCompareArrows, Layers3, Sparkles, Zap } from 'lucide-react';
import { RepoItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CompatibilityStrip } from '@/components/common/compatibility-strip';
import { useStack } from '@/components/providers/stack-provider';
import { InstallModal } from '@/components/repo/install-modal';
import { cn } from '@/lib/utils';

interface RepoCardProps {
  repo: RepoItem;
  compact?: boolean;
}

const efficiencyWidth = { Excellent: '92%', Balanced: '55%', Heavy: '25%' };
const efficiencyColor = {
  Excellent: 'bg-accent',
  Balanced: 'bg-gold',
  Heavy: 'bg-danger'
};

export function RepoCard({ repo, compact = false }: RepoCardProps) {
  const {
    addToStack,
    isInStack,
    toggleSaved,
    isSaved,
    addToCompare,
    removeFromCompare,
    compareRepoIds,
    markInstalled
  } = useStack();
  const [isInstallOpen, setInstallOpen] = useState(false);

  const alreadyInStack = isInStack(repo.id);
  const saved = isSaved(repo.id);
  const isInCompare = compareRepoIds.includes(repo.id);

  return (
    <>
      <div
        className={cn(
          'group relative flex h-full flex-col rounded-2xl border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-card-hover',
          repo.featured && 'border-primary/15'
        )}
      >
        {repo.featured && (
          <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        )}

        {/* Efficiency bar at top */}
        <div className="relative h-0.5 w-full overflow-hidden rounded-t-2xl bg-border/50">
          <div
            className={cn('h-full rounded-full transition-all duration-500', efficiencyColor[repo.tokenImpact.efficiency])}
            style={{ width: efficiencyWidth[repo.tokenImpact.efficiency] }}
          />
        </div>

        <div className="flex flex-col gap-0 flex-1 p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-sm font-semibold tracking-tight text-slate-50">
                  {repo.name}
                </h3>
                {repo.featured && <Sparkles className="h-3 w-3 shrink-0 text-accent" />}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted line-clamp-2">{repo.summary}</p>
            </div>
            <Badge variant="outline" className="shrink-0 text-[9px]">
              {repo.lastUpdated.replace('Updated ', '')}
            </Badge>
          </div>

          {/* Meta chips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <Badge variant={repo.status === 'Verified' ? 'accent' : 'default'}>
              {repo.status === 'Verified' ? '✓ Verified' : repo.status}
            </Badge>
            <Badge
              variant={
                repo.tokenImpact.efficiency === 'Excellent'
                  ? 'accent'
                  : repo.tokenImpact.efficiency === 'Balanced'
                    ? 'warning'
                    : 'danger'
              }
            >
              <Zap className="h-2.5 w-2.5" />
              {repo.tokenImpact.efficiency}
            </Badge>
            <Badge variant="outline">{repo.complexity}</Badge>
            <Badge variant="outline">{repo.installComplexity}</Badge>
          </div>

          {/* Ideal for */}
          <div className="mt-3 rounded-lg border border-border/50 bg-panel/60 px-3 py-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted">Works best for</p>
            <p className="mt-1 text-xs text-slate-300 line-clamp-1">{repo.idealFor[0]}</p>
          </div>

          {/* Compatibility */}
          <div className="mt-3">
            <CompatibilityStrip profile={repo.compatibility} />
          </div>

          {/* Tags (non-compact) */}
          {!compact && repo.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {repo.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag.id}
                  className="rounded-md border border-border/40 bg-panel/40 px-2 py-0.5 font-mono text-[9px] tracking-wide text-muted uppercase"
                >
                  {tag.label}
                </span>
              ))}
            </div>
          )}

          <div className="flex-1" />

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/40 pt-3">
            <div className="flex items-center gap-1.5">
              <Button variant="secondary" size="sm" asChild>
                <Link href={`/repos/${repo.slug}`}>Details</Link>
              </Button>
              {alreadyInStack ? (
                <Button variant="ghost" size="sm" asChild className="text-accent">
                  <Link href="/stack">
                    <Layers3 className="mr-1 h-3 w-3" />
                    Open Stack
                  </Link>
                </Button>
              ) : (
                <Button variant="default" size="sm" onClick={() => addToStack(repo.id)}>
                  <Layers3 className="mr-1 h-3 w-3" />
                  Add
                </Button>
              )}
            </div>

            <div className="flex items-center gap-0.5">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => toggleSaved(repo.id)}
                title={saved ? 'Remove bookmark' : 'Save'}
                className="h-7 w-7"
              >
                <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current text-gold')} />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                title={isInCompare ? 'Remove from compare' : 'Compare'}
                onClick={() => (isInCompare ? removeFromCompare(repo.id) : addToCompare(repo.id))}
                className={cn('h-7 w-7', isInCompare && 'text-accent')}
              >
                <GitCompareArrows className="h-3.5 w-3.5" />
              </Button>
              <Button size="icon" variant="ghost" asChild className="h-7 w-7">
                <a href={repo.githubUrl} target="_blank" rel="noreferrer" title="GitHub">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setInstallOpen(true)}
                className="ml-1 text-[11px]"
              >
                Install
              </Button>
            </div>
          </div>
        </div>
      </div>

      <InstallModal
        repo={repo}
        open={isInstallOpen}
        onOpenChange={setInstallOpen}
        onInstalled={() => {
          addToStack(repo.id);
          markInstalled(repo.id);
        }}
      />
    </>
  );
}
