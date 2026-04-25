'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowRight, Layers3, Plus, Zap } from 'lucide-react';
import { repos } from '@/data/repos';
import { PageShell } from '@/components/layout/page-shell';
import { useStack } from '@/components/providers/stack-provider';
import { EmptyState } from '@/components/common/empty-state';
import { StackSummary } from '@/components/stack/stack-summary';
import { StackItemCard } from '@/components/stack/stack-item-card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function StackPage() {
  const { stackItems, purpose, setPurpose, hydrated } = useStack();

  const itemsWithRepo = useMemo(
    () =>
      stackItems
        .map((item) => ({
          item,
          repo: repos.find((repo) => repo.id === item.repoId)
        }))
        .filter(
          (value): value is { item: (typeof stackItems)[number]; repo: (typeof repos)[number] } =>
            Boolean(value.repo)
        ),
    [stackItems]
  );

  const queued = stackItems.filter((i) => i.installStatus === 'Queued').length;
  const installed = stackItems.filter((i) => i.installStatus === 'Installed').length;

  return (
    <PageShell className="space-y-6 py-10">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="primary">
            <Layers3 className="h-3 w-3" />
            My Stack
          </Badge>
          {stackItems.length > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {stackItems.length} tools · {installed} installed · {queued} queued
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Build your Claude stack</h1>
        <p className="max-w-2xl text-sm text-muted">
          Save only what you need, control complexity, and track install progress.
        </p>
      </section>

      {/* Stack purpose */}
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">Stack purpose</h2>
            <p className="mt-0.5 text-xs text-muted">One sentence about what this stack is meant to do.</p>
          </div>
          <div className="flex items-center gap-2">
            {queued > 0 && <Badge variant="warning"><Zap className="h-3 w-3" />{queued} queued</Badge>}
            {installed > 0 && <Badge variant="accent">{installed} installed</Badge>}
          </div>
        </div>
        <Textarea
          className="mt-3 min-h-[64px] border-border/60 bg-panel/60 text-sm placeholder:text-muted/50 focus-visible:border-primary/40 focus-visible:ring-1 focus-visible:ring-primary/20"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Example: Lean stack for product research + frontend shipping with low token overhead"
        />
      </section>

      {/* Loading state */}
      {!hydrated ? (
        <section className="rounded-2xl border border-border bg-surface p-8 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Loading your stack...
          </div>
        </section>
      ) : stackItems.length === 0 ? (
        <EmptyState
          title="Your stack is empty"
          description="Browse the catalog, add useful repos, and return here to track your install progress."
          ctaLabel="Go to Discover"
          ctaHref="/discover"
        />
      ) : (
        <>
          <StackSummary repos={repos} stackItems={stackItems} />

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Install queue</h2>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
                  Use arrows to reorder · mark when done
                </p>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/compare">Need side-by-side decisions?</Link>
              </Button>
            </div>

            {/* Stack items with brick connectors */}
            <div className="space-y-2">
              {itemsWithRepo.map(({ item, repo }, index) => (
                <StackItemCard
                  key={repo.id}
                  repo={repo}
                  item={item}
                  index={index}
                  max={itemsWithRepo.length}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {/* Footer hint */}
      <section className="rounded-2xl border border-border/50 bg-surface/60 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-panel text-primary">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">Keep it lean</h3>
              <p className="mt-0.5 text-xs text-muted">
                If two repos solve the same problem, keep the one with lower complexity and better token efficiency.
              </p>
            </div>
          </div>
          <Button size="sm" asChild>
            <Link href="/discover">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add more tools
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
