import type { Metadata } from 'next';

import './globals.css';
import { Header } from '@/components/layout/Header';
import { ThemeProvider } from '@/components/layout/theme-provider';

export const metadata: Metadata = {
  title: 'reactemplate',
  description:
    'A reusable Next.js starter with TypeScript, Tailwind CSS, shadcn/ui, and Prisma.',
  icons: {
    icon: [{ url: '/icon', type: 'image/png' }],
    shortcut: [{ url: '/icon', type: 'image/png' }],
    apple: [{ url: '/apple-icon', type: 'image/png' }]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="bg-background text-foreground focus-visible:ring-ring/50 sr-only fixed top-4 left-4 z-[60] rounded-md border px-4 py-2 shadow-sm focus-visible:not-sr-only focus-visible:ring-[3px]"
          >
            Skip to content
          </a>
          <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
            <Header />
            <main
              id="main-content"
              className="mx-auto flex w-full max-w-5xl flex-col px-4 py-12 md:px-8 md:py-16"
            >
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
