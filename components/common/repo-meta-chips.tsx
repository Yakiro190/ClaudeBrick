import { Badge } from '@/components/ui/badge';
import { RepoItem } from '@/lib/types';

const efficiencyVariant = {
  Excellent: 'accent' as const,
  Balanced: 'warning' as const,
  Heavy: 'danger' as const
};

const complexityColor = {
  Beginner: 'text-accent',
  Intermediate: 'text-gold',
  Advanced: 'text-danger'
};

export function RepoMetaChips({ repo }: { repo: RepoItem }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Badge variant={repo.status === 'Verified' ? 'accent' : 'default'}>
        {repo.status === 'Verified' ? '✓ Verified' : repo.status}
      </Badge>
      <Badge variant="outline" className={complexityColor[repo.complexity]}>
        {repo.complexity}
      </Badge>
      <Badge variant={efficiencyVariant[repo.tokenImpact.efficiency]}>
        {repo.tokenImpact.efficiency} tokens
      </Badge>
      <Badge variant="default">{repo.maintenance}</Badge>
    </div>
  );
}
