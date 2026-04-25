'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { GitCompareArrows, Plus } from 'lucide-react';
import { repos } from '@/data/repos';
import { PageShell } from '@/components/layout/page-shell';
import { useStack } from '@/components/providers/stack-provider';
import { CompareTable } from '@/components/compare/compare-table';
import { EmptyState } from '@/components/common/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function ComparePage() {
  const { compareRepoIds, clearCompare, addToCompare } = useStack();

  const selectedRepos = useMemo(
    () =>
      compareRepoIds
        .map((id) => repos.find((repo) => repo.id === id))
        .filter((repo): repo is (typeof repos)[number] => Boolean(repo)),
    [compareRepoIds]
  );

  const suggestions = repos
    .filter((repo) => !compareRepoIds.includes(repo.id))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6);

  return (
    <PageShell className="space-y-6 py-10">
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="primary">
            <GitCompareArrows className="h-3 w-3" />
            Compare
          </Badge>
          {selectedRepos.length > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {selectedRepos.length} / 3 selected
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Compare repos side by side</h1>
        <p className="max-w-2xl text-sm text-muted">
          Compare up to 3 repos by complexity, maintenance, token efficiency, and Claude fit.
        </p>
      </section>

      {selectedRepos.length === 0 ? (
        <EmptyState
          title="No repos selected for comparison"
          description="Add repos from the catalog using the compare icon. Then return here to make a faster decision."
          ctaLabel="Open Discover"
          ctaHref="/discover"
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {selectedRepos.map((repo) => (
                <Badge key={repo.id} variant="default">{repo.name}</Badge>
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={clearCompare}>
              Clear all
            </Button>
          </div>
          <CompareTable items={selectedRepos} />
        </>
      )}

      {/* Suggestions */}
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">Suggested to compare</h2>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
              Click to add to comparison (if full, oldest card gets replaced)
            </p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/discover">Browse all</Link>
          </Button>
        </div>
        <div className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {suggestions.map((repo) => (
            <button
              key={repo.id}
              className="group flex items-start gap-3 rounded-xl border border-border/60 bg-panel/60 p-3 text-left transition hover:border-primary/20 hover:bg-panel"
              onClick={() => addToCompare(repo.id)}
            >
              <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition group-hover:text-primary" />
              <div>
                <p className="text-xs font-medium text-slate-200">{repo.name}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted line-clamp-2">{repo.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
