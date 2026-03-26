'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { logger } from '@/lib/logger';

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error(
      {
        digest: error.digest,
        stack: error.stack
      },
      error.message || 'Unhandled application error'
    );
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4 py-16 md:px-8">
          <section className="flex max-w-xl flex-col gap-6 rounded-2xl border bg-card p-8 shadow-sm">
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em]">
                Application error
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-balance">
                The app hit an unexpected error.
              </h1>
              <p className="text-muted-foreground text-pretty">
                Retry the last action. If the error continues, inspect the logs
                and validate your local environment.
              </p>
            </div>
            <div>
              <Button onClick={reset}>Try again</Button>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
