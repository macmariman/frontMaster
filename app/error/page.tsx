'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function Error() {
  return (
    <section className="mx-auto flex max-w-xl flex-col gap-6 rounded-2xl border bg-card p-8 shadow-sm">
      <div className="space-y-3">
        <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em]">
          Error state
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Something went wrong.
        </h1>
        <p className="text-muted-foreground text-pretty">
          Try again in a moment. If the issue continues, review the logs and
          confirm the application configuration.
        </p>
      </div>
      <div>
        <Button asChild>
          <Link href="/">Back to the starter</Link>
        </Button>
      </div>
    </section>
  );
}
