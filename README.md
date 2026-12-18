# next-structure-project

A ready-to-code Next.js 16 starter: App Router, React 19, TypeScript 6, Tailwind CSS 4 and shadcn/ui, wired with
TanStack Query, an axios API client, react-hook-form + zod, ESLint (neostandard), Playwright, Storybook and Docker.
Clone it, install, and start writing features. No init step.

## Stack

| Area | Package | Version |
| --- | --- | --- |
| Framework | next (App Router, Turbopack, standalone output) | 16.4.6 |
| UI runtime | react / react-dom | 19.2.7 |
| Language | typescript | 6.0.3 |
| Styling | tailwindcss + @tailwindcss/postcss, tw-animate-css | 4.3 / 1.5 |
| Components | shadcn (style `radix-lyra`), radix-ui, lucide-react | 4.24 / 1.9 / 1.94 |
| Server state | @tanstack/react-query (+ devtools) | 5.108 |
| Tables | @tanstack/react-table | 8.21 |
| HTTP | axios, js-cookie | 1.22 / 3.0 |
| Forms | react-hook-form, @hookform/resolvers, zod | 7.93 / 5.9 / 4.6 |
| Client state | zustand | 5.1 |
| URL state | nuqs | 2.10 |
| UI extras | motion, sonner, next-themes | 12.43 / 2.0 / 0.4 |
| Lint | eslint + neostandard + typescript-eslint | 10.14 / 0.14 / 8.76 |
| E2E | @playwright/test (Chromium) | 1.66 |
| Component workshop | storybook + @storybook/nextjs-vite | 10.6 |
| Package manager | pnpm | 10.12 |

## Quick start

```sh
npx degit tiendat2204/next-structure-project my-app && cd my-app && pnpm install && cp .env.example .env.local && pnpm dev
```

Open http://localhost:3000, then http://localhost:3000/examples for the example feature.

## Folder structure

```
.
├── .storybook/                 Storybook config; preview wraps stories in the app providers
├── public/                     Static files served from /
├── src/
│   ├── app/                    Routes only (App Router): layouts, pages, route handlers
│   │   ├── api/                Route handlers (/api/health for Docker, /api/examples mock)
│   │   ├── examples/           The example feature's page
│   │   ├── layout.tsx          Root layout: fonts, metadata, header, providers
│   │   └── providers.tsx       Theme, nuqs, React Query, motion, toaster
│   ├── components/
│   │   ├── ui/                 shadcn primitives (generated, not hand-edited)
│   │   ├── data-table/         Generic TanStack Table wrapper
│   │   ├── layouts/            Header and other page chrome
│   │   └── theme/              Theme switcher
│   ├── config/                 App-wide settings (site name, nav)
│   ├── constants/              Cookie names, page size, API route paths
│   ├── features/               One folder per feature: api, query, components, schemas
│   │   └── examples/           Example feature to copy
│   ├── hooks/                  Generic React hooks
│   ├── lib/                    Framework-agnostic helpers
│   │   ├── api/                axios client, interceptors, ApiError, token storage
│   │   ├── query-client.ts     QueryClient factory (server per request, browser singleton)
│   │   └── query-keys.ts       Query key factory per resource
│   ├── stores/                 zustand stores for client-only UI state
│   └── types/                  Shared types (Paginated, ProblemDetails)
├── tests/
│   ├── e2e/                    Playwright specs
│   └── unit/                   node:test unit tests (run through tsx)
├── Dockerfile                  Multi-stage build, standalone output, non-root runner, healthcheck
└── docker-compose.yml          Local run of the production image
```

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server with Turbopack on port 3000 |
| `pnpm build` | ESLint, then `next build` (a lint error fails the build) |
| `pnpm start` | Serve the production build |
| `pnpm lint` / `pnpm lint:fix` | ESLint over the repo / with autofix |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Unit tests in `tests/unit` |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Playwright (starts its own dev server on port 3101) / UI mode |
| `pnpm storybook` / `pnpm build-storybook` | Storybook on port 6006 / static build |

First E2E run: `pnpm exec playwright install chromium`.

Docker: `docker compose up --build`, then http://localhost:3000. `NEXT_PUBLIC_*` values are baked in at build time, so
pass them as build args (compose reads them from `.env`).

## The example feature

`/examples` lists items with search and paging kept in the URL (nuqs), and adds items through a validated form.

- `src/features/examples/schemas.ts`: zod schemas, shared by the form and the route handler.
- `src/features/examples/api/examples.api.ts`: service, one typed function per endpoint.
- `src/features/examples/query/use-examples.ts`: `useExamples` (query) and `useCreateExample` (mutation that
  invalidates the list).
- `src/features/examples/components/`: `ExampleList` (DataTable, star toggle in a persisted zustand store) and
  `ExampleForm` (react-hook-form + zodResolver + shadcn Field, server field errors mapped back onto the form).
- `src/app/api/examples/route.ts` + `server/mock-store.ts`: in-memory mock API. Delete both once the feature talks to
  a real backend.

## Conventions

**Code style.** neostandard: 2 spaces, single quotes, no semicolons, a space before function parentheses, no trailing
commas, 120 columns. Raw `<input>`, `<select>`, `<textarea>` and `<button>` are lint errors in `src/`: use the
components in `@/components/ui`. Import with the `@/` alias.

**Where code goes.**

- `src/app` holds routing only. A page imports from a feature and renders it.
- A new feature gets `src/features/<name>/` with `api/`, `query/`, `components/` and `schemas.ts`. Copy `examples`.
- Code used by two or more features moves up to `src/components`, `src/hooks` or `src/lib`.
- Server data lives in TanStack Query. zustand is for client-only UI state; nuqs for state that belongs in the URL.
- Add shadcn primitives with `pnpm dlx shadcn add <name>`. They land in `src/components/ui`, which lint ignores.

**API client.** `src/lib/api/client.ts` exports `apiClient` (base URL from `NEXT_PUBLIC_API_BASE_URL`) and
`createHttpClient(baseURL, { auth })` for other backends. The interceptors:

- add `Authorization: Bearer <token>` from the access-token cookie;
- on a 401, call `POST /auth/refresh` once with the refresh token (concurrent requests share one refresh), store the
  new tokens and replay the request;
- reject with an `ApiError` (`kind`, `status`, `problem`, `fieldErrors`) for every failure.

```ts
import { apiClient } from '@/lib/api'
import { API_ROUTES } from '@/constants'
import type { Paginated } from '@/types'

export const ordersApi = {
  async list (params: { page?: number }) {
    const { data } = await apiClient.get<Paginated<Order>>(API_ROUTES.orders, { params })

    return data
  }
}
```

Keep every endpoint path in `API_ROUTES` (`src/constants/index.ts`), and adjust the refresh route and response shape in
`client.ts` to match your backend.

**Environment.** `.env.example` lists every variable with placeholder values. Copy it to `.env.local`, which git
ignores. Never commit real values.

## License

MIT
