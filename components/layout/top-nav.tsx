'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, ExternalLink, GitCompareArrows, Layers3, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStack } from '@/components/providers/stack-provider';

const navItems = [
  { href: '/discover', label: 'Discover', icon: Search },
  { href: '/categories', label: 'Categories', icon: Box },
  { href: '/compare', label: 'Compare', icon: GitCompareArrows },
  { href: '/stack', label: 'My Stack', icon: Layers3 }
];

export function TopNav() {
  const pathname = usePathname();
  const { stackItems, compareRepoIds } = useStack();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <BrickLogo />
          <div className="leading-none">
            <p className="text-[13px] font-semibold tracking-tight text-slate-100">ClaudeBrick</p>
            <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">Stack builder</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            const count =
              item.href === '/stack'
                ? stackItems.length
                : item.href === '/compare'
                  ? compareRepoIds.length
                  : 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-300 hover:bg-primary/10 hover:text-slate-100'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                {count > 0 && (
                  <span
                    className={cn(
                      'flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 font-mono text-[9px] font-medium',
                      item.href === '/stack'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-accent/15 text-accent'
                    )}
                  >
                    {count}
                  </span>
                )}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-primary/60" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://x.com/ClaudeBricks"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-primary/35 bg-primary/10 px-3 py-1.5 text-[12px] font-semibold text-primary transition hover:bg-primary/15"
          >
            @ClaudeBricks
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="https://x.com/ClaudeBricks"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-1.5 text-[11px] font-semibold text-primary"
            aria-label="ClaudeBrick on X"
          >
            X
          </a>
          <Link
            href="/discover"
            className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-[13px] font-medium text-slate-200"
          >
            <Search className="h-3.5 w-3.5" />
            Catalog
          </Link>
        </div>
      </div>
    </header>
  );
}

function BrickLogo() {
  return (
    <div className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
      <div className="grid grid-cols-2 gap-[3px]">
        <div className="h-2.5 w-2.5 rounded-[3px] bg-primary/80" />
        <div className="h-2.5 w-2.5 rounded-[3px] bg-primary/50" />
        <div className="h-2.5 w-2.5 rounded-[3px] bg-primary/50" />
        <div className="h-2.5 w-2.5 rounded-[3px] bg-accent/70" />
      </div>
    </div>
  );
}
