import { RepoItem, StackItem } from '@/lib/types';
import { calculateStackStats } from '@/lib/utils';
import { cn } from '@/lib/utils';

const healthColor = {
  Low: { label: 'text-accent', bar: 'bg-accent', bg: 'bg-accent/10 border-accent/20' },
  Medium: { label: 'text-gold', bar: 'bg-gold', bg: 'bg-gold/8 border-gold/20' },
  High: { label: 'text-danger', bar: 'bg-danger', bg: 'bg-danger/8 border-danger/20' }
};

const tokenColor = {
  'Low overhead': { label: 'text-accent', bar: 'bg-accent' },
  'Moderate overhead': { label: 'text-gold', bar: 'bg-gold' },
  'High overhead': { label: 'text-danger', bar: 'bg-danger' }
};

export function StackSummary({ repos, stackItems }: { repos: RepoItem[]; stackItems: StackItem[] }) {
  const stats = calculateStackStats(repos, stackItems);
  const installed = stackItems.filter((i) => i.installStatus === 'Installed').length;
  const installPct = stats.totalTools > 0 ? Math.round((installed / stats.totalTools) * 100) : 0;

  const complexityKey = stats.complexityLabel as keyof typeof healthColor;
  const tokenKey = stats.tokenLabel as keyof typeof tokenColor;
  const complexityStyle = healthColor[complexityKey] ?? healthColor.Medium;
  const tokenStyle = tokenColor[tokenKey] ?? tokenColor['Moderate overhead'];

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Stack Health</h2>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
            {stats.totalTools} tools · {installed} installed · {stats.totalTools - installed} queued
          </p>
        </div>
        <div className="flex h-10 w-10 flex-col items-center justify-center rounded-xl border border-border-bright bg-panel">
          <span className="font-mono text-sm font-semibold text-slate-100">{installPct}%</span>
        </div>
      </div>

      {/* Install progress */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Install progress</span>
          <span className="font-mono text-[10px] text-slate-300">{installed}/{stats.totalTools}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-panel">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: `${installPct}%` }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        <StatCell label="Tools" value={String(stats.totalTools)} />
        <StatCell label="Installed" value={String(installed)} highlight={installed > 0 ? 'accent' : undefined} />
        <StatCell
          label="Complexity"
          value={stats.complexityLabel}
          highlight={complexityKey === 'Low' ? 'accent' : complexityKey === 'High' ? 'danger' : 'gold'}
        />
        <StatCell
          label="Token load"
          value={stats.tokenLabel.replace(' overhead', '')}
          highlight={tokenKey === 'Low overhead' ? 'accent' : tokenKey === 'High overhead' ? 'danger' : 'gold'}
        />
      </div>

      {/* Avg scores */}
      <div className="mt-3 flex flex-wrap gap-2 border-t border-border/40 pt-3">
        <span className="font-mono text-[10px] text-muted">
          Avg complexity score: <span className={cn('font-medium', complexityStyle.label)}>{stats.complexityAverage.toFixed(1)}/3</span>
        </span>
        <span className="font-mono text-[10px] text-muted">·</span>
        <span className="font-mono text-[10px] text-muted">
          Avg token score: <span className={cn('font-medium', tokenStyle.label)}>{stats.tokenAverage.toFixed(1)}/3</span>
        </span>
      </div>
    </div>
  );
}

function StatCell({
  label,
  value,
  highlight
}: {
  label: string;
  value: string;
  highlight?: 'accent' | 'gold' | 'danger';
}) {
  const color = highlight === 'accent' ? 'text-accent' : highlight === 'gold' ? 'text-gold' : highlight === 'danger' ? 'text-danger' : 'text-slate-100';
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border/60 bg-panel/60 px-3 py-2.5">
      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className={cn('text-sm font-semibold', color)}>{value}</p>
    </div>
  );
}
