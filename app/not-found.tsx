import Link from 'next/link';
import { PageShell } from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <PageShell className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-lg rounded-2xl border border-border bg-surface p-8 text-center">
        <h1 className="text-2xl font-semibold text-slate-100">Page not found</h1>
        <p className="mt-2 text-sm text-muted">This block does not exist in ClaudeBrick.</p>
        <div className="mt-5 flex justify-center gap-2">
          <Button asChild>
            <Link href="/discover">Go to Discover</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
