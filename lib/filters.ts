import { RepoItem, CategoryKey, ComplexityLevel, TokenEfficiencyLabel, VerificationStatus } from '@/lib/types';

export interface DiscoverFilters {
  category: CategoryKey | 'all';
  complexity: ComplexityLevel | 'all';
  tokenEfficiency: TokenEfficiencyLabel | 'all';
  status: VerificationStatus | 'all';
  onlyClaudeCodeReady: boolean;
}

export const defaultDiscoverFilters: DiscoverFilters = {
  category: 'all',
  complexity: 'all',
  tokenEfficiency: 'all',
  status: 'all',
  onlyClaudeCodeReady: false
};

export function searchAndFilterRepos(
  allRepos: RepoItem[],
  query: string,
  filters: DiscoverFilters
): RepoItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return allRepos.filter((repo) => {
    const haystack = [
      repo.name,
      repo.summary,
      repo.description,
      repo.solves,
      repo.category,
      repo.tags.map((tag) => tag.label).join(' '),
      repo.idealFor.join(' '),
      repo.useCases.map((useCase) => `${useCase.title} ${useCase.description}`).join(' ')
    ]
      .join(' ')
      .toLowerCase();

    const queryMatches = normalizedQuery.length === 0 || haystack.includes(normalizedQuery);

    const categoryMatches = filters.category === 'all' || repo.category === filters.category;
    const complexityMatches = filters.complexity === 'all' || repo.complexity === filters.complexity;
    const tokenMatches = filters.tokenEfficiency === 'all' || repo.tokenImpact.efficiency === filters.tokenEfficiency;
    const statusMatches = filters.status === 'all' || repo.status === filters.status;
    const claudeCodeMatches = !filters.onlyClaudeCodeReady || repo.compatibility.claudeCode;

    return queryMatches && categoryMatches && complexityMatches && tokenMatches && statusMatches && claudeCodeMatches;
  });
}

export type SortMode = 'popular' | 'recent' | 'token-efficient' | 'simple';

export function sortRepos(repos: RepoItem[], mode: SortMode): RepoItem[] {
  const list = [...repos];

  switch (mode) {
    case 'recent':
      return list.sort((a, b) => scoreRecency(a.lastUpdated) - scoreRecency(b.lastUpdated));
    case 'token-efficient':
      return list.sort((a, b) => tokenRank(a.tokenImpact.efficiency) - tokenRank(b.tokenImpact.efficiency));
    case 'simple':
      return list.sort((a, b) => complexityRank(a.complexity) - complexityRank(b.complexity));
    case 'popular':
    default:
      return list.sort((a, b) => b.popularity - a.popularity);
  }
}

function complexityRank(value: RepoItem['complexity']) {
  const order: Record<RepoItem['complexity'], number> = {
    Beginner: 0,
    Intermediate: 1,
    Advanced: 2
  };
  return order[value];
}

function tokenRank(value: TokenEfficiencyLabel) {
  const order: Record<TokenEfficiencyLabel, number> = {
    Excellent: 0,
    Balanced: 1,
    Heavy: 2
  };
  return order[value];
}

function scoreRecency(lastUpdated: string): number {
  if (lastUpdated.toLowerCase().includes('yesterday')) return 0;
  if (lastUpdated.toLowerCase().includes('days')) return 1;
  if (lastUpdated.toLowerCase().includes('week')) return 2;
  if (lastUpdated.toLowerCase().includes('month')) return 3;
  return 4;
}
