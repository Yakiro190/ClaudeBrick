import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Search } from 'lucide-react';
import { categories } from '@/data/categories';
import { repos } from '@/data/repos';
import { PageShell } from '@/components/layout/page-shell';
import { RepoCard } from '@/components/catalog/repo-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function CategoryDetailPage({ params }: { params: { slug: string } }) {
  const category = categories.find((item) => item.id === params.slug);
  if (!category) notFound();

  const items = repos.filter((repo) => repo.category === category.id);

  return (
    <PageShell className="space-y-6 py-10">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-card md:p-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="flex items-center gap-2">
          <Badge variant="primary">{category.icon} {category.name}</Badge>
          <Badge variant="outline">{items.length} repos</Badge>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-50 md:text-3xl">
          {category.name} repos for Claude workflows
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{category.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" asChild>
            <Link href="/categories">← All categories</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href={`/discover?category=${category.id}`}>
              <Search className="mr-1.5 h-3.5 w-3.5" />
              Search this category
            </Link>
          </Button>
        </div>
      </section>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-surface/30 p-12 text-center">
          <p className="text-sm text-muted">No repos in this category yet.</p>
        </div>
      ) : (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </section>
      )}
    </PageShell>
  );
}
