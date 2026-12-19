@AGENTS.md

# My App — Next.js online store (course project)

Product catalog + basket on top of the DummyJSON API (`dummyjson.com/products`, `/carts`). UI text and code comments are in **Azerbaijani**.

## Stack

Next.js 16.5 (App Router, Turbopack) · React 19 · TypeScript 5 (strict) · Zustand 5 · Tailwind CSS 4 + CSS Modules

No Axios, no form library, no i18n: plain `fetch` and controlled inputs.

## Commands

```bash
npm run dev     # dev server
npm run build   # production build
npm run lint    # eslint
```

## Architecture

No `src/` folder. Path alias `@/*` → project root.

```
app/        # routes only: page/layout/loading/error/not-found, (auth) group, api/ route handlers
features/   # per domain (auth, basket, landing, products) → components/ services/ types/
shared/     # cross-feature: components/ hooks/ services/ store/ helpers/ config/ styles/
public/     # static assets, robots.txt, sitemap.xml, llms.txt
```

## Rules

**Next.js 16** — this version differs from training data; check `node_modules/next/dist/docs/` before using an API. `cacheComponents` and `partialPrefetching` are on in `next.config.ts`.

**Pages stay thin** — `app/**/page.tsx` sets `metadata` and composes feature/shared components; no fetching logic or layout styling inline.

**Components** — one folder each: `Name/Name.tsx`, `Name/Name.module.css`, `Name/index.tsx` (`export { default } from "./Name"`). Import by folder (`@/shared/components/Button`). No barrel files.

**shared vs features** — anything used by more than one page, another feature, or a global component (Header, root layout) goes in `shared/`. `shared/` never imports from `features/`; give it its own minimal types.

**Data fetching**

- Server: async functions in `features/<f>/services/` with `'use cache'` + `cacheLife(...)`; return `null` for 404 so the page calls `notFound()`, throw on other errors (caught by `error.tsx`).
- Client: `getRequest<T>()` from `shared/services/handler.ts` (never throws, returns `ApiResponse<T>`), consumed with `useGetData()` from `shared/hooks/`.
- Remote images only from `cdn.dummyjson.com` (`images.remotePatterns`).

**State** — Zustand stores in `shared/store/`. Derived values as exported `select*` functions. Reading 2+ values → one call with `useShallow`; a single value → plain selector. The basket store uses `persist` with `skipHydration`; it is rehydrated in the browser by `<BasketHydration />` in the root layout, so check `hydrated` before rendering basket counts.

**SEO** — site-wide defaults in `shared/config/seo.ts`. Each page exports `metadata` with its own `alternates.canonical`, and writes `openGraph: { ...baseOpenGraph, ... }` (Next merges metadata shallowly, so omitting the spread drops logo/siteName).

**Helpers** — reuse `shared/helpers/` (e.g. `DateHelper`), `shared/hooks/` and `shared/components/` (Button, Input, Container, Section, PageHeader, Loading, StatusMessage…) before writing new ones.

**Types** — no `any`; domain types in `features/<f>/types/index.ts`.

**Env** — `NEXT_PUBLIC_SITE_URL` (falls back to `http://localhost:3000`). Never read `.env` files.
