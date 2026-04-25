'use client';

import { Dispatch, SetStateAction } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DiscoverFilters } from '@/lib/filters';
import { categories } from '@/data/categories';
import { cn } from '@/lib/utils';

const quickSearches = ['design', 'research', 'memory', 'coding', 'automation', 'deploy', 'data'];

interface DiscoverControlsProps {
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  filters: DiscoverFilters;
  setFilters: Dispatch<SetStateAction<DiscoverFilters>>;
  sortMode: 'popular' | 'recent' | 'token-efficient' | 'simple';
  setSortMode: Dispatch<SetStateAction<'popular' | 'recent' | 'token-efficient' | 'simple'>>;
}

export function DiscoverControls({
  query,
  setQuery,
  filters,
  setFilters,
  sortMode,
  setSortMode
}: DiscoverControlsProps) {
  return (
    <section className="rounded-2xl border border-border bg-surface shadow-card">
      {/* Search bar */}
      <div className="p-4">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by task, repo name, tag, or use case..."
            className="h-11 rounded-xl border-border-bright bg-panel pl-10 pr-20 text-sm placeholder:text-muted/60 focus-visible:border-primary/40 focus-visible:ring-1 focus-visible:ring-primary/30"
          />
          <div className="absolute right-3 flex items-center gap-2">
            {query && (
              <button
                onClick={() => setQuery('')}
                className="rounded p-0.5 text-muted transition hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <kbd className="hidden rounded border border-border/60 bg-panel px-1.5 py-0.5 font-mono text-[9px] text-muted sm:block">
              /
            </kbd>
          </div>
        </div>

        {/* Quick searches */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">Try:</span>
          {quickSearches.map((term) => (
            <button
              key={term}
              onClick={() => setQuery(query === term ? '' : term)}
              className={cn(
                'rounded-md border px-2.5 py-1 font-mono text-[10px] transition-all duration-150 uppercase tracking-wide',
                query === term
                  ? 'border-primary/40 bg-primary/10 text-primary'
                  : 'border-border/60 bg-panel/60 text-muted hover:border-border-bright hover:text-slate-200'
              )}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-3 border-t border-border/50 px-4 py-3">
        <div className="flex items-center gap-2 text-muted">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="font-mono text-[9px] uppercase tracking-[0.14em]">Filters</span>
        </div>

        <FilterSelect
          label="Category"
          value={filters.category}
          onChange={(v) => setFilters((p) => ({ ...p, category: v as DiscoverFilters['category'] }))}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </FilterSelect>

        <FilterSelect
          label="Complexity"
          value={filters.complexity}
          onChange={(v) => setFilters((p) => ({ ...p, complexity: v as DiscoverFilters['complexity'] }))}
        >
          <option value="all">Any complexity</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </FilterSelect>

        <FilterSelect
          label="Tokens"
          value={filters.tokenEfficiency}
          onChange={(v) => setFilters((p) => ({ ...p, tokenEfficiency: v as DiscoverFilters['tokenEfficiency'] }))}
        >
          <option value="all">Any efficiency</option>
          <option value="Excellent">Excellent</option>
          <option value="Balanced">Balanced</option>
          <option value="Heavy">Heavy</option>
        </FilterSelect>

        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(v) => setFilters((p) => ({ ...p, status: v as DiscoverFilters['status'] }))}
        >
          <option value="all">Any status</option>
          <option value="Verified">Verified</option>
          <option value="Community Pick">Community Pick</option>
        </FilterSelect>

        <FilterSelect
          label="Sort"
          value={sortMode}
          onChange={(v) => setSortMode(v as typeof sortMode)}
        >
          <option value="popular">Most popular</option>
          <option value="recent">Recently updated</option>
          <option value="token-efficient">Best tokens</option>
          <option value="simple">Lowest complexity</option>
        </FilterSelect>

        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border/60 bg-panel/60 px-2.5 py-1.5 transition hover:border-border-bright">
          <input
            type="checkbox"
            checked={filters.onlyClaudeCodeReady}
            onChange={(e) => setFilters((p) => ({ ...p, onlyClaudeCodeReady: e.target.checked }))}
            className="h-3 w-3 rounded accent-primary"
          />
          <span className="font-mono text-[10px] uppercase tracking-wide text-slate-300">Claude Code only</span>
        </label>
      </div>
    </section>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-[9px] uppercase tracking-wide text-muted">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-7 rounded-md border border-border/60 bg-panel px-2 font-mono text-[10px] uppercase tracking-wide text-slate-200 transition hover:border-border-bright focus:outline-none focus:ring-1 focus:ring-primary/30"
      >
        {children}
      </select>
    </div>
  );
}
