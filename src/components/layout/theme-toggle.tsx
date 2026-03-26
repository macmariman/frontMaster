'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={mounted ? `Switch to ${nextTheme} theme` : 'Toggle theme'}
      title={mounted ? `Switch to ${nextTheme} theme` : 'Toggle theme'}
      disabled={!mounted}
      onClick={() => setTheme(nextTheme)}
    >
      <Sun
        aria-hidden="true"
        className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-[transform,opacity] duration-200 motion-reduce:transition-none dark:-rotate-90 dark:scale-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-[transform,opacity] duration-200 motion-reduce:transition-none dark:rotate-0 dark:scale-100"
      />
    </Button>
  );
}
