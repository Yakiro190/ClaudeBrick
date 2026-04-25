import Link from 'next/link';
import { Search } from 'lucide-react';
import { categories } from '@/data/categories';
import { repos } from '@/data/repos';
import { PageShell } from '@/components/layout/page-shell';
import { CategoryCard } from '@/components/catalog/category-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function CategoriesPage() {
  const counts = new Map(
    categories.map((category) => [
      category.id,
      repos.filter((repo) => repo.category === category.id).length
    ])
  );

  return (
    <PageShell className="space-y-6 py-10">
      <section className="space-y-2">
        <Badge variant="primary">Categories</Badge>
        <h1 className="text-3xl font-bold tracking-tight">Browse by workflow category</h1>
        <p className="max-w-2xl text-sm text-muted">
          Start with your main job-to-be-done, then narrow to the best repo fit for Claude.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} count={counts.get(category.id) ?? 0} />
        ))}
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-surface/60 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Need faster discovery?</h2>
          <p className="mt-0.5 text-xs text-muted">
            Use query + filters to find exact repo matches by complexity and token impact.
          </p>
        </div>
        <Button size="sm" asChild>
          <Link href="/discover">
            <Search className="mr-1.5 h-3.5 w-3.5" />
            Open Discover
          </Link>
        </Button>
      </section>
    </PageShell>
  );
}
