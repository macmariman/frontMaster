import Link from 'next/link';

import { ThemeToggle } from '@/components/layout/theme-toggle';

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4 md:px-8">
        <div className="min-w-0">
          <Link
            href="/"
            className="focus-visible:ring-ring/50 inline-flex rounded-md text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-foreground/80 focus-visible:ring-[3px]"
          >
            reactemplate
          </Link>
          <p className="text-muted-foreground hidden text-sm sm:block">
            Reusable starter for future Next.js apps.
          </p>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

export { Header };
