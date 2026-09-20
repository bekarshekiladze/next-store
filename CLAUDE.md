# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the local Next.js dev server.
- `npm run lint` — run ESLint (`next/core-web-vitals` + `import/order`). Run before submitting changes.
- `npm run build` — runs `npx prisma generate` then `next build`. Run this for changes touching routes, types, or Prisma. Requires `DATABASE_URL`/`DIRECT_URL` env vars to be set.
- `npm run start` — serve a production build.
- No test runner is configured. Validate changes via `npm run lint` and by exercising the route with `npm run dev`.

## Architecture

Next.js 14 App Router project with a **Feature-Sliced Design (FSD)** layer structure. This is a learning project (John Smilga's React/Next store course) onto which FSD is being applied independently — course functionality should be preserved when restructuring, and the course's original layout is not the FSD target to replicate.

- `app/` — Next.js route entry points and global styles only (e.g. `app/products/page.tsx`, `app/globals.css`). Route files should stay thin: they re-export the corresponding FSD `pages` slice, e.g. `export { Products as default } from "@/pages/products";`. Route API handlers live under `app/api/*` (e.g. Stripe payment/confirm routes).
- `src/pages/<feature>/` — page-level FSD slice, one directory per route, each exporting from `index.ts` (e.g. `src/pages/products`, `src/pages/admin-edit-product`). This is distinct from the legacy root `pages/` directory, which is just an FSD placeholder note, not the Next.js Pages Router.
- `src/widgets/` — composed UI sections assembled from entities/features (e.g. `navbar`, `admin-sidebar`, `product-details`, `products`).
- `src/features/` — one user action per slice, typically `<slice>/api/<name>-action.ts` (a Next.js server action) plus optional `ui/` (e.g. `create-product`, `update-cart-item`, `favorite-toggle`, `confirm-order-payment`).
- `src/entities/` — domain models (`product`, `cart`, `order`, `review`, `favorite`, `user`), each with `api/` (data fetching), `model/` (Zod schemas), and `ui/` (presentational components) as applicable.
- `src/shared/` — cross-cutting code: `shared/ui/` (shadcn/Radix primitives), `shared/components/` (reusable form/UI components), `shared/utils/` (validation, formatters, error helpers), `shared/utils/server/` (server-only: `db.ts` Prisma singleton, `auth.ts` Clerk helpers, `supabase.ts` image upload).
- Import alias `@/*` maps to `src/*` (see `tsconfig.json`).

### Server actions pattern

Mutations are Next.js server actions in `src/features/<slice>/api/*.ts` (`"use server"`), following this shape (see `src/features/create-product/api/create-product-action.ts`):
1. Authorize via `getAdminUser()`/`getAuthUser()` from `@/shared/utils/server`.
2. Parse `FormData`, validate with `validateWithZodSchema` against a Zod schema from the relevant entity's `model/`.
3. Perform the mutation via the shared `db` (Prisma) singleton.
4. Call `revalidatePath(...)` for affected routes.
5. Return a `{ message, fieldErrors?, formErrors? }` shape (see `FormAction` type in `src/shared/components/form-container/model`); errors are caught and converted via `getErrorMessage`.

### Auth & authorization

Clerk (`@clerk/nextjs`) handles auth. `middleware.ts` protects all non-public routes and additionally gates `/admin(.*)` on `sessionClaims.metadata.role === "admin"`. Public routes: `/`, `/products(.*)`, `/about`. Server-side admin checks should also use `getAdminUser()` (not just middleware) since server actions can be invoked directly.

### Data layer

- Postgres via Prisma (`prisma/schema.prisma`): `Product`, `Favorite`, `Review`, `Cart`/`CartItem`, `Order` — all user-owned rows are scoped by Clerk's `clerkId`, not a local `User` table.
- Product images are uploaded to Supabase storage via `shared/utils/server/supabase.ts`.
- Payments go through Stripe; route handlers under `app/api/payment` and `app/api/confirm`.

## Coding conventions

- TypeScript with strict typing; avoid `any` unless crossing an external boundary.
- Two-space indentation, single quotes, semicolons, trailing commas matching surrounding file style.
- React components in PascalCase; component files lowercase/kebab-case (see `src/shared/ui/`); route folders lowercase (e.g. `app/cart/page.tsx`).
- Add `'use client'` only when hooks, browser APIs, or client event handlers require it.
- Prefer shared primitives from `src/shared/ui` / `src/shared/components` over duplicating controls.

## Commit conventions

Short, imperative, conventional-commit-style summaries (`feat: ...`, `fix: ...`, `docs: ...`, `wip: ...`), one concern per commit. Never commit `.env` files or API keys.
