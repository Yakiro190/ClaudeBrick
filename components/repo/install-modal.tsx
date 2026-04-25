'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, Layers3, ShieldCheck, X } from 'lucide-react';
import { RepoItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CompatibilityStrip } from '@/components/common/compatibility-strip';
import { cn } from '@/lib/utils';

type InstallStep = 'review' | 'confirm' | 'installing' | 'success';

interface InstallModalProps {
  repo: RepoItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInstalled?: () => void;
}

const terminalLines = [
  '$ validating compatibility profile...',
  '✓ Claude Desktop: compatible',
  '✓ Claude Code: compatible',
  '$ resolving dependencies...',
  '✓ No conflicts detected',
  '$ loading prompt templates...',
  '✓ Templates loaded (3 files)',
  '$ registering in stack...',
  '✓ Stack entry created',
  '$ install complete'
];

export function InstallModal({ repo, open, onOpenChange, onInstalled }: InstallModalProps) {
  const [step, setStep] = useState<InstallStep>('review');
  const [selectedMethodId, setSelectedMethodId] = useState(repo.installMethods[0]?.id ?? '');
  const [progress, setProgress] = useState(0);
  const [terminalIndex, setTerminalIndex] = useState(0);

  const selectedMethod = useMemo(
    () => repo.installMethods.find((m) => m.id === selectedMethodId) ?? repo.installMethods[0],
    [repo.installMethods, selectedMethodId]
  );

  useEffect(() => {
    if (!open) return;
    setStep('review');
    setProgress(0);
    setTerminalIndex(0);
    setSelectedMethodId(repo.installMethods[0]?.id ?? '');
  }, [open, repo.installMethods]);

  useEffect(() => {
    if (step !== 'installing') return;

    const progressInterval = window.setInterval(() => {
      setProgress((cur) => {
        const next = cur + Math.floor(Math.random() * 18 + 8);
        if (next >= 100) {
          window.clearInterval(progressInterval);
          setStep('success');
          onInstalled?.();
          return 100;
        }
        return next;
      });
    }, 420);

    const terminalInterval = window.setInterval(() => {
      setTerminalIndex((cur) => Math.min(cur + 1, terminalLines.length - 1));
    }, 350);

    return () => {
      window.clearInterval(progressInterval);
      window.clearInterval(terminalInterval);
    };
  }, [onInstalled, step]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onOpenChange(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg rounded-2xl border border-border bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.7)] shadow-inset-top"
        >
          {/* Modal header */}
          <div className="flex items-start justify-between gap-4 border-b border-border/50 px-5 py-4">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-primary">Install Flow</p>
              <h3 className="mt-0.5 text-sm font-semibold text-slate-100">{repo.name}</h3>
              <p className="mt-1 text-xs text-muted line-clamp-1">{repo.summary}</p>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-lg p-1.5 text-muted transition hover:bg-primary/10 hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 border-b border-border/40 px-5 py-2.5">
            {(['review', 'confirm', 'installing', 'success'] as InstallStep[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-medium transition-colors',
                    step === s
                      ? 'bg-primary text-white'
                      : i < (['review', 'confirm', 'installing', 'success'] as InstallStep[]).indexOf(step)
                        ? 'bg-accent/20 text-accent'
                        : 'bg-panel text-muted'
                  )}
                >
                  {i + 1}
                </div>
                {i < 3 && <div className="h-px w-6 bg-border/60" />}
              </div>
            ))}
            <span className="ml-auto font-mono text-[9px] uppercase tracking-wide text-muted capitalize">{step}</span>
          </div>

          <div className="p-5">
            {/* Review step */}
            {step === 'review' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-border/60 bg-panel/80 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-100">Compatibility check</p>
                    <Badge variant="accent">
                      <ShieldCheck className="h-3 w-3" />
                      {repo.compatibility.confidence}% match
                    </Badge>
                  </div>
                  <CompatibilityStrip profile={repo.compatibility} />
                  <p className="mt-2.5 text-[11px] leading-relaxed text-muted">{repo.compatibility.notes}</p>
                </div>

                <div className="rounded-xl border border-border/60 bg-panel/80 p-4">
                  <p className="text-xs font-medium text-slate-100">Choose install method</p>
                  <div className="mt-2.5 space-y-2">
                    {repo.installMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethodId(method.id)}
                        className={cn(
                          'w-full rounded-lg border px-3 py-2.5 text-left text-xs transition-all',
                          selectedMethodId === method.id
                            ? 'border-primary/40 bg-primary/10 text-slate-100 shadow-glow-sm'
                            : 'border-border/60 bg-surface/50 text-slate-300 hover:border-border-bright'
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium">{method.name}</span>
                          <Badge variant="outline">{method.duration}</Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full" onClick={() => setStep('confirm')}>
                  Continue to confirm
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Confirm step */}
            {step === 'confirm' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-border/60 bg-panel/80 p-4">
                  <p className="text-xs font-medium text-slate-100">
                    Install via <span className="text-primary">{selectedMethod?.name}</span>
                  </p>
                  <ol className="mt-3 space-y-2">
                    {selectedMethod?.steps.map((s, i) => (
                      <li key={s} className="flex items-start gap-2.5 text-xs text-muted">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded font-mono text-[9px] border border-border/60 text-muted">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-border/40 pt-3">
                    <Badge variant="outline">{repo.installComplexity}</Badge>
                    {selectedMethod?.requiresRestart ? (
                      <Badge variant="warning">Requires restart</Badge>
                    ) : (
                      <Badge variant="accent">No restart needed</Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setStep('review')}>
                    Back
                  </Button>
                  <Button className="flex-1" onClick={() => setStep('installing')}>
                    Confirm Install
                  </Button>
                </div>
              </div>
            )}

            {/* Installing step */}
            {step === 'installing' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-border/60 bg-[#080B18] p-4 font-mono">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-danger/70" />
                      <div className="h-2.5 w-2.5 rounded-full bg-gold/70" />
                      <div className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                    </div>
                    <span className="text-[10px] tracking-wide text-muted">claude-brick — install</span>
                  </div>
                  <div className="space-y-1">
                    {terminalLines.slice(0, terminalIndex + 1).map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                          'text-[11px] leading-relaxed',
                          line.startsWith('✓') ? 'text-accent' : 'text-slate-400'
                        )}
                      >
                        {line}
                      </motion.p>
                    ))}
                    {terminalIndex < terminalLines.length - 1 && (
                      <span className="inline-block h-3 w-1.5 animate-pulse bg-primary/70" />
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-muted">Progress</span>
                    <span className="font-mono text-[10px] text-slate-300">{progress}%</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-panel">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Success step */}
            {step === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="rounded-xl border border-accent/25 bg-accent/8 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/15">
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-accent">Install complete</p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {repo.name} was added to your Claude stack queue.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-panel/60 p-3">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Layers3 className="h-3.5 w-3.5 text-primary" />
                    Added to install queue as item #{Math.floor(Math.random() * 5) + 1}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => onOpenChange(false)}>
                    Done
                  </Button>
                  <Button className="flex-1" asChild size="sm">
                    <Link href="/stack" onClick={() => onOpenChange(false)}>
                      <Layers3 className="mr-1.5 h-3.5 w-3.5" />
                      Open My Stack
                    </Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
