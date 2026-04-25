'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bookmark, ExternalLink, GitCompareArrows, Layers3 } from 'lucide-react';
import { RepoItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useStack } from '@/components/providers/stack-provider';
import { InstallModal } from '@/components/repo/install-modal';
import { cn } from '@/lib/utils';

export function RepoHeaderActions({ repo }: { repo: RepoItem }) {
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
  const [installOpen, setInstallOpen] = useState(false);

  const inStack = isInStack(repo.id);
  const saved = isSaved(repo.id);
  const inCompare = compareRepoIds.includes(repo.id);

  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {inStack ? (
          <Button variant="secondary" size="sm" asChild className="text-accent">
            <Link href="/stack">
              <Layers3 className="mr-1.5 h-3.5 w-3.5" />
              Open Stack
            </Link>
          </Button>
        ) : (
          <Button variant="default" size="sm" onClick={() => addToStack(repo.id)}>
            <Layers3 className="mr-1.5 h-3.5 w-3.5" />
            Add to Stack
          </Button>
        )}

        <Button size="sm" onClick={() => setInstallOpen(true)}>
          Install
        </Button>

        <Button
          size="sm"
          variant="secondary"
          onClick={() => toggleSaved(repo.id)}
          className={saved ? 'text-gold' : ''}
        >
          <Bookmark className={cn('mr-1.5 h-3.5 w-3.5', saved && 'fill-current')} />
          {saved ? 'Saved' : 'Save'}
        </Button>

        <Button
          size="sm"
          variant="secondary"
          onClick={() => (inCompare ? removeFromCompare(repo.id) : addToCompare(repo.id))}
          className={inCompare ? 'text-accent' : ''}
        >
          <GitCompareArrows className="mr-1.5 h-3.5 w-3.5" />
          {inCompare ? 'Remove Compare' : 'Compare'}
        </Button>

        <Button size="sm" variant="ghost" asChild>
          <a href={repo.githubUrl} target="_blank" rel="noreferrer">
            <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
            GitHub
          </a>
        </Button>
      </div>

      <InstallModal
        repo={repo}
        open={installOpen}
        onOpenChange={setInstallOpen}
        onInstalled={() => {
          addToStack(repo.id);
          markInstalled(repo.id);
        }}
      />
    </>
  );
}
