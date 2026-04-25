import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RepoItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const efficiencyColor = {
  Excellent: 'text-accent',
  Balanced: 'text-gold',
  Heavy: 'text-danger'
};

export function RelatedRepos({ repos }: { repos: RepoItem[] }) {
  if (repos.length === 0) {
    return <p className="text-sm text-muted">No related repos listed.</p>;
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {repos.map((repo) => (
        <Link
          key={repo.id}
          href={`/repos/${repo.slug}`}
          className="group flex flex-col gap-2 rounded-xl border border-border/60 bg-panel/60 p-4 transition-all hover:border-primary/20 hover:bg-panel"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium text-slate-100">{repo.name}</p>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted opacity-0 transition group-hover:opacity-100" />
          </div>
          <p className="text-xs leading-relaxed text-muted line-clamp-2">{repo.summary}</p>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">{repo.category}</Badge>
            <span className={cn('font-mono text-[10px] uppercase tracking-wide', efficiencyColor[repo.tokenImpact.efficiency])}>
              {repo.tokenImpact.efficiency} tokens
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
