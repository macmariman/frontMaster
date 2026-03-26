# reactemplate

A minimal Next.js starter focused on cloning cleanly into future projects.

## What this starter includes

- Next.js 15 App Router
- React 19 + TypeScript in strict mode
- Tailwind CSS v4 with CSS-first theming
- shadcn/ui primitives
- Prisma with a SQLite example schema
- Jest + React Testing Library for smoke tests
- ESLint + Prettier
- Docker support for a simple production-like container

## What this starter does not include

- E2E testing
- Background jobs or queues
- Authentication
- Analytics or error tracking providers
- Feature-specific UI demos

The goal is to keep the initial surface area small and predictable.

## Project structure

```text
.
├── app/
│   ├── error/
│   ├── global-error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── prisma/
│   └── schema.prisma
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   └── lib/
│       ├── api/
│       ├── logger.ts
│       ├── prisma.ts
│       └── utils.ts
├── .env.example
├── .nvmrc
├── Dockerfile
├── components.json
├── docker-compose.yml
├── eslint.config.js
├── jest.config.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── prettier.config.mjs
└── tsconfig.json
```

## Requirements

- Node.js 24
- npm 11

The repository includes `.nvmrc` and `packageManager` metadata to keep local environments aligned.

## Getting started

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Rebranding checklist

When turning this starter into a new app, update these first:

- App name in `package.json`
- Root metadata in `app/layout.tsx`
- Header label and product copy
- README title and setup notes
- Docker container name if you use Compose
- Prisma schema once the domain model is clear
- Icons, SEO metadata, and deployment project names

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run type-check
npm test
npm run test:watch
npm run test:coverage
npm run check
npm run format
```

`npm run check` runs the full local validation flow:

```bash
npm run lint
npm run type-check
npm test -- --runInBand
npm run build
```

## Styling and UI baseline

- Tailwind CSS v4 is configured through `app/globals.css`
- `components.json` is aligned with App Router + RSC
- `src/components/ui/` contains shadcn/ui-style primitives
- App Router icon routes provide the default favicon and Apple icon
- The root shell includes:
  - a skip link
  - dark/light mode support
  - accessible error states
  - a minimal starter homepage

## Data layer

`prisma/schema.prisma` contains a small example `User` model so the starter has a concrete Prisma baseline without assuming product-specific domain logic.

Default local database:

```env
DATABASE_URL="file:./dev.db"
```

## Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

The compose setup is intentionally generic:

- one app service
- one persisted SQLite volume
- no reverse proxy labels
- no project-specific domains

## Testing strategy

This starter keeps testing intentionally small:

- Jest is configured and ready
- React Testing Library is installed
- smoke tests cover the baseline shell and starter pages

Add feature-level tests as new product flows are introduced.

## Current refresh decisions

This boilerplate has already been cleaned up to keep the baseline conservative:

- `next lint` was replaced with the ESLint CLI
- the global layout was reduced to a server-first shell
- the old Tailwind config file was removed in favor of the v4 CSS-first setup
- placeholder marketing/demo content was replaced with neutral starter content
- README and Docker files were normalized for reuse

## Deferred major upgrades

The following upgrades are intentionally not part of this refresh:

- Prisma 7
- Zod 4
- Lucide 1
- TypeScript 6

These should be evaluated in a dedicated follow-up once the migration cost is justified.
