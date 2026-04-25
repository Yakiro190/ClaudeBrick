'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { RepoItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStack } from '@/components/providers/stack-provider';

const rowLabels: { key: string; label: string }[] = [
  { key: 'bestFor', label: 'Best for' },
  { key: 'complexity', label: 'Complexity' },
  { key: 'maintenance', label: 'Maintenance' },
  { key: 'token', label: 'Token efficiency' },
  { key: 'fit', label: 'Claude fit' },
  { key: 'avoid', label: 'Avoid if' }
];

export function CompareTable({ items }: { items: RepoItem[] }) {
  const { removeFromCompare, addToStack, isInStack } = useStack();

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-card">
      <table className="min-w-[720px] w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            <th className="w-36 p-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Criteria
            </th>
            {items.map((repo) => (
              <th key={repo.id} className="p-4 align-top">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{repo.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">{repo.summary}</p>
                  </div>
                  <button
                    className="rounded-lg p-1 text-muted transition hover:bg-primary/10 hover:text-slate-200"
                    onClick={() => removeFromCompare(repo.id)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rowLabels.map((row, i) => (
            <tr key={row.key} className="border-b border-border/50 transition hover:bg-panel/20">
              <td className="p-4 font-mono text-[9px] uppercase tracking-[0.13em] text-muted">
                {row.label}
              </td>
              {items.map((repo) => (
                <td key={`${repo.id}-${row.key}`} className="p-4 text-sm text-slate-200">
                  {renderCell(repo, row.key)}
                </td>
              ))}
            </tr>
          ))}

          <tr>
            <td className="p-4 font-mono text-[9px] uppercase tracking-[0.13em] text-muted">Decision</td>
            {items.map((repo) => (
              <td key={`${repo.id}-decision`} className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  {isInStack(repo.id) ? (
                    <Button size="sm" variant="secondary" asChild className="text-accent">
                      <Link href="/stack">Open Stack</Link>
                    </Button>
                  ) : (
                    <Button size="sm" onClick={() => addToStack(repo.id)}>
                      Add to Stack
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/repos/${repo.slug}`}>View Details</Link>
                  </Button>
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function renderCell(repo: RepoItem, key: string) {
  switch (key) {
    case 'bestFor':
      return <span className="text-xs leading-relaxed">{repo.idealFor[0]}</span>;
    case 'complexity':
      return <Badge variant="outline">{repo.complexity}</Badge>;
    case 'maintenance':
      return (
        <Badge variant={repo.maintenance === 'Fresh' ? 'accent' : repo.maintenance === 'Stable' ? 'default' : 'warning'}>
          {repo.maintenance}
        </Badge>
      );
    case 'token':
      return (
        <div className="space-y-1.5">
          <Badge
            variant={
              repo.tokenImpact.efficiency === 'Excellent'
                ? 'accent'
                : repo.tokenImpact.efficiency === 'Balanced'
                  ? 'warning'
                  : 'danger'
            }
          >
            {repo.tokenImpact.efficiency}
          </Badge>
          <p className="font-mono text-[10px] text-muted">{repo.tokenImpact.estimatedExtraTokens}</p>
        </div>
      );
    case 'fit':
      return (
        <span className="font-mono text-xs text-slate-300">{repo.compatibility.confidence}% confidence</span>
      );
    case 'avoid':
      return <span className="text-xs leading-relaxed text-muted">{repo.avoidIf[0]}</span>;
    default:
      return '—';
  }
}
