import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="starter-heading" className="space-y-4">
        <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em]">
          Minimal starter
        </p>
        <h1
          id="starter-heading"
          className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Start from a clean, production-ready Next.js baseline.
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg text-pretty">
          This starter keeps the initial surface area small while preserving the
          essentials for future projects: App Router, TypeScript, Tailwind CSS
          v4, shadcn/ui, Prisma, and Jest.
        </p>
      </section>

      <section
        aria-labelledby="starter-overview"
        className="grid gap-6 md:grid-cols-3"
      >
        <h2 id="starter-overview" className="sr-only">
          Starter overview
        </h2>
        <Card>
          <CardHeader>
            <CardTitle>Included by default</CardTitle>
            <CardDescription>
              Core pieces that are useful in most greenfield projects.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Next.js App Router with React 19.</p>
            <p>Tailwind CSS v4 with shadcn/ui primitives.</p>
            <p>Prisma with a SQLite example schema.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quality guardrails</CardTitle>
            <CardDescription>
              Tooling set up for repeatable local checks before shipping.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>ESLint CLI for linting.</p>
            <p>TypeScript strict mode and path aliases.</p>
            <p>Jest with React Testing Library for smoke tests.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>First steps</CardTitle>
            <CardDescription>
              Replace the placeholder content and shape the app to your product.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Update metadata, routes, and domain copy.</p>
            <p>Expand the Prisma schema for your application.</p>
            <p>Add features and tests as the product surface grows.</p>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="starter-commands" className="space-y-4">
        <h2 id="starter-commands" className="text-2xl font-semibold tracking-tight">
          Useful commands
        </h2>
        <Card>
          <CardContent className="grid gap-3 pt-6 text-sm">
            <code className="bg-muted text-muted-foreground overflow-x-auto rounded-md px-3 py-2">
              npm run dev
            </code>
            <code className="bg-muted text-muted-foreground overflow-x-auto rounded-md px-3 py-2">
              npm run check
            </code>
            <code className="bg-muted text-muted-foreground overflow-x-auto rounded-md px-3 py-2">
              npx prisma migrate dev --name init
            </code>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
