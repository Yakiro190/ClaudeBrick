import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/lib/types';

export function CategoryCard({ category, count }: { category: Category; count: number }) {
  return (
    <Link
      href={`/categories/${category.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-panel text-xl">
          {category.icon}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wide text-muted">
          {count} repos
        </span>
      </div>

      <div>
        <h3 className="text-sm font-semibold tracking-tight text-slate-100">{category.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{category.description}</p>
      </div>

      <div className="mt-auto flex items-center gap-1 text-xs font-medium text-primary transition-transform group-hover:translate-x-1">
        Browse
        <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </Link>
  );
}
