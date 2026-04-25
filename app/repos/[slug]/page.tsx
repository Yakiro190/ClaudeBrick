import Link from 'next/link';
import { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { AlertTriangle, ArrowRight, BarChart3, CheckCircle2, GitBranch, Lightbulb, Zap } from 'lucide-react';
import { getRepoBySlug, repos } from '@/data/repos';
import { categoryLookup } from '@/data/categories';
import { PageShell } from '@/components/layout/page-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CompatibilityStrip } from '@/components/common/compatibility-strip';
import { RepoHeaderActions } from '@/components/repo/repo-header-actions';
import { RelatedRepos } from '@/components/repo/related-repos';
import { cn } from '@/lib/utils';

export default function RepoDetailPage({ params }: { params: { slug: string } }) {
  const repo = getRepoBySlug(params.slug);
  if (!repo) notFound();

  const category = categoryLookup.get(repo.category);
  const related = repo.relatedRepoSlugs
    .map((slug) => getRepoBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const efficiencyPct =
    repo.tokenImpact.efficiency === 'Excellent' ? 90 : repo.tokenImpact.efficiency === 'Balanced' ? 52 : 18;
  const efficiencyColor =
    repo.tokenImpact.efficiency === 'Excellent'
      ? 'bg-accent'
      : repo.tokenImpact.efficiency === 'Balanced'
        ? 'bg-gold'
        : 'bg-danger';

  return (
    <PageShell className="space-y-6 py-10">
      {/* ── Repo header ── */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-card md:p-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{category?.icon} {category?.name}</Badge>
          <Badge variant="outline">{repo.lastUpdated}</Badge>
          <Badge variant={repo.status === 'Verified' ? 'accent' : 'default'}>{repo.status}</Badge>
          <Badge variant="outline">{repo.installComplexity} install</Badge>
        </div>

        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-50 lg:text-4xl">{repo.name}</h1>
            <p className="text-sm leading-relaxed text-slate-300 lg:text-[15px]">{repo.description}</p>

            {/* Meta chips inline */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={repo.tokenImpact.efficiency === 'Excellent' ? 'accent' : repo.tokenImpact.efficiency === 'Balanced' ? 'warning' : 'danger'}>
                <Zap className="h-3 w-3" />
                {repo.tokenImpact.efficiency} tokens
              </Badge>
              <Badge variant="outline">{repo.complexity}</Badge>
              <Badge variant="default">{repo.maintenance}</Badge>
            </div>

            <CompatibilityStrip profile={repo.compatibility} />
          </div>

          <RepoHeaderActions repo={repo} />
        </div>

        {/* Token efficiency bar */}
        <div className="mt-5 rounded-xl border border-border/50 bg-panel/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Token efficiency</span>
            <span className="font-mono text-[10px] text-slate-300">{repo.tokenImpact.estimatedExtraTokens}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background">
            <div className={cn('h-full rounded-full transition-all', efficiencyColor)} style={{ width: `${efficiencyPct}%` }} />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">{repo.tokenImpact.summary}</p>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-4">
          {/* Problem it solves */}
          <PanelBlock
            icon={<Lightbulb className="h-4 w-4 text-primary" />}
            title="What problem it solves"
          >
            <p className="text-sm leading-relaxed text-muted">{repo.solves}</p>
          </PanelBlock>

          {/* When to use / avoid */}
          <div className="grid gap-4 md:grid-cols-2">
            <PanelBlock
              icon={<CheckCircle2 className="h-4 w-4 text-accent" />}
              title="When to use"
            >
              <ul className="space-y-2">
                {repo.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-lg border border-accent/15 bg-accent/5 px-3 py-2 text-xs text-slate-300">
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </PanelBlock>

            <PanelBlock
              icon={<AlertTriangle className="h-4 w-4 text-gold" />}
              title="When to avoid"
            >
              <ul className="space-y-2">
                {repo.avoidIf.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-lg border border-gold/15 bg-gold/5 px-3 py-2 text-xs text-slate-300">
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </PanelBlock>
          </div>

          {/* Use cases */}
          <PanelBlock
            icon={<GitBranch className="h-4 w-4 text-primary" />}
            title="Use cases"
          >
            <div className="space-y-3">
              {repo.useCases.map((uc) => (
                <div key={uc.title} className="rounded-xl border border-border/60 bg-panel/60 p-4">
                  <p className="text-sm font-medium text-slate-100">{uc.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{uc.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {uc.signals.map((sig) => (
                      <span key={sig} className="rounded-md border border-border/60 bg-panel px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-muted">
                        {sig}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </PanelBlock>

          {/* Workflow example */}
          <PanelBlock
            icon={<ArrowRight className="h-4 w-4 text-primary" />}
            title="Example workflow"
          >
            <ol className="space-y-2">
              {repo.workflowExample.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-muted">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[9px] border border-border/60 text-muted">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </PanelBlock>
        </div>

        {/* ── Sidebar ── */}
        <aside className="space-y-4">
          {/* Install steps */}
          <PanelBlock title="Install methods">
            <div className="space-y-3">
              {repo.installMethods.map((method) => (
                <div key={method.id} className="rounded-xl border border-border/60 bg-panel/60 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-100">{method.name}</p>
                    <Badge variant="outline">{method.duration}</Badge>
                  </div>
                  <ol className="mt-2 space-y-1.5">
                    {method.steps.map((step, i) => (
                      <li key={step} className="flex items-start gap-2 text-[11px] text-muted">
                        <span className="mt-0.5 font-mono text-[9px]">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-wide text-muted">
                    {method.requiresRestart ? '⚠ Requires restart' : '✓ No restart needed'}
                  </p>
                </div>
              ))}
            </div>
          </PanelBlock>

          {/* Stats */}
          <PanelBlock
            icon={<BarChart3 className="h-4 w-4 text-primary" />}
            title="Stats"
          >
            <div className="space-y-2">
              <StatRow label="Token impact" value={repo.tokenImpact.overhead} />
              <StatRow label="Est. overhead" value={repo.tokenImpact.estimatedExtraTokens} />
              <StatRow label="Popularity" value={`${repo.popularity}/100`} />
              <StatRow label="Saves" value={repo.saves.toLocaleString()} />
              <StatRow label="Confidence" value={`${repo.compatibility.confidence}%`} />
            </div>
          </PanelBlock>

          {/* Alternatives CTA */}
          <div className="rounded-2xl border border-border/60 bg-surface p-4 text-center">
            <p className="text-xs font-medium text-slate-200">Need to compare alternatives?</p>
            <p className="mt-1 text-xs text-muted">Side-by-side comparison before you install.</p>
            <Button className="mt-3 w-full" variant="secondary" size="sm" asChild>
              <Link href="/compare">
                Open Compare
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          {/* More in category */}
          <div className="rounded-2xl border border-border/60 bg-surface p-4">
            <p className="text-xs font-medium text-slate-200">More in {category?.name}</p>
            <div className="mt-2.5 space-y-1.5">
              {repos
                .filter((item) => item.category === repo.category && item.id !== repo.id)
                .slice(0, 4)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={`/repos/${item.slug}`}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-panel/60 px-3 py-2 text-xs text-slate-300 transition hover:border-border-bright hover:text-slate-100"
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="h-3 w-3 text-muted" />
                  </Link>
                ))}
            </div>
          </div>
        </aside>
      </section>

      {/* ── Related repos ── */}
      {related.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-card">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Related</p>
          <h2 className="mt-1 text-lg font-semibold text-slate-100">Similar repos</h2>
          <div className="mt-4">
            <RelatedRepos repos={related} />
          </div>
        </section>
      )}
    </PageShell>
  );
}

function PanelBlock({
  title,
  icon,
  children
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border/50 bg-panel/60 px-3 py-1.5">
      <span className="font-mono text-[10px] uppercase tracking-wide text-muted">{label}</span>
      <span className="text-xs font-medium text-slate-200">{value}</span>
    </div>
  );
}
