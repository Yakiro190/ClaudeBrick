import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-background/60 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="grid grid-cols-2 gap-[2px]">
                <div className="h-2 w-2 rounded-[2px] bg-primary/70" />
                <div className="h-2 w-2 rounded-[2px] bg-primary/40" />
                <div className="h-2 w-2 rounded-[2px] bg-primary/40" />
                <div className="h-2 w-2 rounded-[2px] bg-accent/60" />
              </div>
              <span className="text-sm font-semibold text-slate-200">ClaudeBrick</span>
            </div>
            <p className="max-w-xs font-mono text-[10px] leading-relaxed tracking-wide text-muted uppercase">
              Curated discovery for Claude-compatible repos, skills, and add-ons.
            </p>
          </div>

          <div className="flex flex-wrap gap-8">
            <nav className="space-y-2">
              <p className="font-mono text-[9px] tracking-[0.15em] text-muted uppercase">Catalog</p>
              <div className="space-y-1.5">
                <Link className="block text-sm text-slate-400 transition hover:text-slate-100" href="/discover">Discover</Link>
                <Link className="block text-sm text-slate-400 transition hover:text-slate-100" href="/categories">Categories</Link>
                <Link className="block text-sm text-slate-400 transition hover:text-slate-100" href="/compare">Compare</Link>
              </div>
            </nav>
            <nav className="space-y-2">
              <p className="font-mono text-[9px] tracking-[0.15em] text-muted uppercase">Build</p>
              <div className="space-y-1.5">
                <Link className="block text-sm text-slate-400 transition hover:text-slate-100" href="/stack">My Stack</Link>
                <a className="block text-sm text-slate-400 transition hover:text-slate-100" href="https://x.com/ClaudeBricks" target="_blank" rel="noreferrer">@ClaudeBricks on X</a>
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-border/40 pt-5">
          <p className="font-mono text-[10px] text-muted">Built for real Claude workflows</p>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[10px] text-muted">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
