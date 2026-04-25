import Link from 'next/link';
import { ReactNode } from 'react';
import { ArrowRight, BarChart3, Layers3, Search, Shield, Zap } from 'lucide-react';
import { categories, featuredLists, featuredRepos, getRepoBySlug } from '@/data';
import { PageShell } from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FeaturedListCard } from '@/components/catalog/featured-list-card';
import { RepoCard } from '@/components/catalog/repo-card';

export default function LandingPage() {
  return (
    <PageShell className="space-y-16 py-12">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-grid-fade bg-[size:28px_28px] opacity-60" />

        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Copy */}
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-2">
              <Badge variant="primary">ClaudeBrick</Badge>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">live</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight text-slate-50 md:text-5xl">
              Build a cleaner<br />
              <span className="text-primary">Claude stack.</span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300">
              Discover, compare, and install curated GitHub repos, skills, and add-ons that actually improve Claude workflows. Stop wasting tokens on the wrong installs.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/discover">
                  <Search className="mr-2 h-4 w-4" />
                  Search catalog
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/stack">
                  <Layers3 className="mr-2 h-4 w-4" />
                  Build my stack
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <ValuePill icon={<Search className="h-3.5 w-3.5" />} label="Curated" text="Vetted repos, clear fit" />
              <ValuePill icon={<Zap className="h-3.5 w-3.5" />} label="Token-aware" text="Avoid context bloat" />
              <ValuePill icon={<Shield className="h-3.5 w-3.5" />} label="Compatible" text="Claude-native tools" />
            </div>
          </div>

          {/* Right: Visual stack mockup */}
          <div className="relative flex flex-col justify-center gap-2 border-l border-border/60 bg-panel/40 p-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Example stack build</p>

            <MockStackItem n={1} name="Claude UI Canvas" tag="design" eff="Excellent" installed />
            <MockStackItem n={2} name="memory-agent-kit" tag="memory" eff="Excellent" installed />
            <MockStackItem n={3} name="nextjs-claude-starter" tag="frontend" eff="Balanced" />

            <div className="mt-2 rounded-xl border border-border/50 bg-background/60 px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wide text-muted">Stack health</span>
                <span className="font-mono text-[10px] text-accent">Low overhead</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-panel">
                <div className="h-full w-[67%] rounded-full bg-primary" />
              </div>
              <p className="mt-1.5 font-mono text-[9px] text-muted">2 of 3 installed · Beginner complexity</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem strip ── */}
      <section className="rounded-2xl border border-border/60 bg-surface/50 p-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Common friction points</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { signal: '400+', label: 'Claude repos exist with zero curation' },
            { signal: '~60%', label: 'Repos found via search are outdated or unmaintained' },
            { signal: '3–8×', label: 'Token overhead when stacking the wrong tools' },
            { signal: 'Zero', label: 'Clear install paths or stack structure guidance' }
          ].map(({ signal, label }) => (
            <div key={signal} className="rounded-xl border border-border/50 bg-panel/60 p-4">
              <p className="font-mono text-xl font-semibold text-slate-100">{signal}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="space-y-5">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Process</p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight">How ClaudeBrick works</h2>
          <p className="mt-1 text-sm text-muted">From need to install in three steps.</p>
        </div>

        <div className="relative grid gap-0 md:grid-cols-3">
          {/* Connector lines */}
          <div className="pointer-events-none absolute left-[33.3%] top-8 hidden h-px w-[33.3%] border-t border-dashed border-border md:block" />
          <div className="pointer-events-none absolute left-[66.6%] top-8 hidden h-px w-[33.3%] border-t border-dashed border-border md:block" />

          <FlowStep
            n="01"
            title="Search by need"
            body="Start with the task: UI, memory, research, deployment, scraping. Filter by complexity and token efficiency."
            cta={{ label: 'Try Discover', href: '/discover' }}
          />
          <FlowStep
            n="02"
            title="Compare real fit"
            body="See token impact, compatibility, install difficulty, and when NOT to use each repo — before you commit."
            cta={{ label: 'Open Compare', href: '/compare' }}
          />
          <FlowStep
            n="03"
            title="Install into your stack"
            body="Run the install flow, add to your personal stack, and track install progress across tools."
            cta={{ label: 'My Stack', href: '/stack' }}
          />
        </div>
      </section>

      {/* ── Featured repos ── */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Catalog</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">Featured repos</h2>
            <p className="mt-0.5 text-sm text-muted">Popular starters with low token overhead.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/discover">
              View all
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featuredRepos.slice(0, 4).map((repo) => (
            <RepoCard key={repo.id} repo={repo} compact />
          ))}
        </div>
      </section>

      {/* ── Stack presets ── */}
      <section className="space-y-5">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Presets</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">Stack presets</h2>
          <p className="mt-0.5 text-sm text-muted">Curated combinations for common workflows.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredLists.map((list) => {
            const items = list.repoSlugs
              .map((slug) => getRepoBySlug(slug))
              .filter((repo): repo is NonNullable<typeof repo> => Boolean(repo));
            return <FeaturedListCard key={list.id} list={list} items={items} />;
          })}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="rounded-2xl border border-border bg-surface p-6 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">Browse</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight">By category</h2>
          </div>
          <Button variant="secondary" size="sm" asChild>
            <Link href="/categories">All categories</Link>
          </Button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-panel/60 px-3 py-2.5 text-xs font-medium text-slate-200 transition-all hover:border-primary/25 hover:bg-panel hover:text-slate-100"
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Signal bar ── */}
      <section className="grid gap-4 md:grid-cols-3">
        <SignalCard
          icon={<BarChart3 className="h-4 w-4 text-primary" />}
          title="Popularity signal"
          body="Each repo carries a curated popularity score and community-verified status — not just star counts."
        />
        <SignalCard
          icon={<Zap className="h-4 w-4 text-gold" />}
          title="Token efficiency rating"
          body="Know the token overhead before you install — Excellent, Balanced, or Heavy — and why."
        />
        <SignalCard
          icon={<Shield className="h-4 w-4 text-accent" />}
          title="Compatibility matrix"
          body="See which Claude surfaces each repo works with: Desktop, Code CLI, API, or MCP."
        />
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-card md:p-12">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/6 blur-3xl" />
        <div className="relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Ready to build</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-50">
            Stop bloating your Claude setup.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300">
            Discover the right tools, skip the random repos, and build a stack that stays lean.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/discover">
                <Search className="mr-2 h-4 w-4" />
                Start discovering
              </Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/stack">
                <Layers3 className="mr-2 h-4 w-4" />
                Go to My Stack
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function ValuePill({ icon, label, text }: { icon: ReactNode; label: string; text: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-panel/60 p-3">
      <div className="flex items-center gap-1.5 text-primary">{icon}</div>
      <p className="mt-2 text-xs font-semibold text-slate-100">{label}</p>
      <p className="mt-0.5 font-mono text-[10px] leading-relaxed text-muted">{text}</p>
    </div>
  );
}

function FlowStep({
  n,
  title,
  body,
  cta
}: {
  n: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 shadow-card shadow-inset-top">
      <div className="flex items-center gap-2">
        <span className="font-mono text-2xl font-bold text-primary/30">{n}</span>
        <div className="h-px flex-1 bg-border/60" />
      </div>
      <div>
        <h3 className="text-base font-semibold tracking-tight text-slate-100">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
      </div>
      <Button variant="ghost" size="sm" asChild className="mt-auto w-fit">
        <Link href={cta.href}>
          {cta.label} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
        </Link>
      </Button>
    </div>
  );
}

function SignalCard({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-surface/60 p-5">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-panel">
        {icon}
      </div>
      <h3 className="mt-3 text-sm font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">{body}</p>
    </div>
  );
}

function MockStackItem({
  n,
  name,
  tag,
  eff,
  installed
}: {
  n: number;
  name: string;
  tag: string;
  eff: string;
  installed?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-xs transition ${installed ? 'border-accent/20 bg-accent/5' : 'border-border/60 bg-background/60'}`}>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border font-mono text-[10px] font-medium text-muted">
        {n}
      </span>
      <div className="flex-1 min-w-0">
        <p className="truncate font-medium text-slate-200">{name}</p>
        <p className="font-mono text-[9px] uppercase tracking-wide text-muted">{tag}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className={`font-mono text-[9px] uppercase ${eff === 'Excellent' ? 'text-accent' : 'text-gold'}`}>{eff}</span>
        {installed && <div className="h-1.5 w-1.5 rounded-full bg-accent" />}
      </div>
    </div>
  );
}
