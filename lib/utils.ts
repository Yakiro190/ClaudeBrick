import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { RepoItem, StackItem, TokenOverheadLabel } from '@/lib/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const complexityScoreMap = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3
} as const;

const tokenOverheadScoreMap: Record<TokenOverheadLabel, number> = {
  Low: 1,
  Moderate: 2,
  High: 3
};

export function getComplexityScore(repo: RepoItem): number {
  return complexityScoreMap[repo.complexity];
}

export function getTokenOverheadScore(repo: RepoItem): number {
  return tokenOverheadScoreMap[repo.tokenImpact.overhead];
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function calculateStackStats(repos: RepoItem[], items: StackItem[]) {
  const selectedRepos = items
    .map((item) => repos.find((repo) => repo.id === item.repoId))
    .filter((repo): repo is RepoItem => Boolean(repo));

  const complexityTotal = selectedRepos.reduce((total, repo) => total + getComplexityScore(repo), 0);
  const tokenOverheadTotal = selectedRepos.reduce((total, repo) => total + getTokenOverheadScore(repo), 0);

  const complexityAverage = selectedRepos.length ? complexityTotal / selectedRepos.length : 0;
  const tokenAverage = selectedRepos.length ? tokenOverheadTotal / selectedRepos.length : 0;

  return {
    selectedRepos,
    totalTools: selectedRepos.length,
    complexityAverage,
    tokenAverage,
    complexityLabel:
      complexityAverage <= 1.3 ? 'Low' : complexityAverage <= 2.2 ? 'Medium' : 'High',
    tokenLabel: tokenAverage <= 1.3 ? 'Low overhead' : tokenAverage <= 2.2 ? 'Moderate overhead' : 'High overhead'
  };
}

export function clampCompareList<T>(list: T[], max = 3): T[] {
  return list.slice(0, max);
}
