'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FilterX, Search, Sparkles } from 'lucide-react';
import { repos } from '@/data/repos';
import { PageShell } from '@/components/layout/page-shell';
import { DiscoverControls } from '@/components/catalog/discover-controls';
import { RepoCard } from '@/components/catalog/repo-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/empty-state';
import { LoadingGrid } from '@/components/common/loading-grid';
import { defaultDiscoverFilters, searchAndFilterRepos, sortRepos, SortMode } from '@/lib/filters';

export default function DiscoverPage() {
  return (
    <Suspense
      fallback={
        <PageShell className="space-y-6 py-10">
          <div className="space-y-2">
            <Badge variant="accent">Discover</Badge>
            <h1 className="text-3xl font-bold tracking-tight">Curated GitHub tools for Claude</h1>
          </div>
          <LoadingGrid cards={6} />
        </PageShell>
      }
    >
      <DiscoverPageContent />
    </Suspense>
  );
}

const categoryValues = [
  'design', 'frontend', 'research', 'memory', 'coding',
  'automation', 'content', 'growth', 'productivity', 'deploy', 'data'
] as const;

function DiscoverPageContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(() => ({
    ...defaultDiscoverFilters,
    category:
      initialCategory && categoryValues.includes(initialCategory as (typeof categoryValues)[number])
        ? (initialCategory as typeof defaultDiscoverFilters.category)
        : 'all'
  }));
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [isLoading, setIsLoading] = useState(false);

  const filteredRepos = useMemo(() => {
    const searched = searchAndFilterRepos(repos, query, filters);
    return sortRepos(searched, sortMode);
  }, [filters, query, sortMode]);

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 280);
    return () => window.clearTimeout(timer);
  }, [query, filters, sortMode]);

  const hasActiveFilters =
    query.length > 0 ||
    filters.category !== 'all' ||
    filters.complexity !== 'all' ||
    filters.tokenEfficiency !== 'all' ||
    filters.status !== 'all' ||
    filters.onlyClaudeCodeReady;

  return (
    <PageShell className="space-y-6 py-10">
      {/* Page header */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="primary">Discover</Badge>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{repos.length} repos indexed</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Curated tools for Claude workflows</h1>
        <p className="max-w-2xl text-sm text-muted">
          Search by need, inspect token impact, and install only what improves your setup.
        </p>
      </section>

      <DiscoverControls
        query={query}
        setQuery={setQuery}
        filters={filters}
        setFilters={setFilters}
        sortMode={sortMode}
        setSortMode={setSortMode}
      />

      {/* Results bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="outline">
            <Search className="h-2.5 w-2.5" />
            {filteredRepos.length} results
          </Badge>
          {query && <Badge variant="primary">"{query}"</Badge>}
          {filters.category !== 'all' && <Badge variant="default">{filters.category}</Badge>}
          {filters.onlyClaudeCodeReady && <Badge variant="accent">Claude Code ready</Badge>}
        </div>

        {hasActiveFilters ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery('');
              setFilters(defaultDiscoverFilters);
              setSortMode('popular');
            }}
          >
            <FilterX className="mr-1.5 h-3.5 w-3.5" />
            Reset filters
          </Button>
        ) : (
          <Button variant="ghost" size="sm" asChild>
            <Link href="/categories">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Browse by category
            </Link>
          </Button>
        )}
      </div>

      {isLoading ? (
        <LoadingGrid cards={6} />
      ) : filteredRepos.length === 0 ? (
        <EmptyState
          title="No repos match this search"
          description="Try a broader keyword or remove a filter. Start with popular + excellent token efficiency for a lean stack."
          ctaLabel="Clear filters"
          ctaHref="/discover"
        />
      ) : (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredRepos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </section>
      )}
    </PageShell>
  );
}
