# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js 14 storefront using the App Router. Route entry points and global styles live in `app/` (for example, `app/products/page.tsx` and `app/globals.css`). Feature page implementations live under `src/pages/<feature>/`, with each feature exporting from `index.ts`. Reusable UI and utilities are in `src/shared/`; `src/shared/ui/` contains shadcn/Radix primitives. Static images belong in `public/images/`.

Use the `@/*` alias for modules under `src/`, e.g. `@/shared/ui/button`. Keep route files thin and place feature-specific UI in its matching `src/pages` directory.

## Learning & FSD Context

This is a learning project based on John Smilga's React course, while the contributor is independently applying Feature-Sliced Design (FSD). When proposing structure changes, explain the FSD layer, the reason for the placement, and viable alternatives. Prefer incremental refactors that preserve the course functionality; do not assume the course's original structure is the FSD target architecture.

## Build, Test, and Development Commands

- `npm run dev` — start the local Next.js development server.
- `npm run lint` — run the Next.js ESLint configuration (`next/core-web-vitals`).
- `npm run build` — generate the Prisma client, then create a production build.
- `npm run start` — serve an existing production build.

Run `npm run lint` before submitting changes. Run `npm run build` for changes that affect routes, types, or Prisma integration. Prisma configuration is referenced by the build script; ensure required environment variables are available before database-related work.

## Coding Style & Naming Conventions

Write TypeScript with strict typing; avoid `any` unless a boundary makes it unavoidable. Use two-space indentation, single quotes, semicolons, and trailing commas where the surrounding file uses them. Name React components in PascalCase and component files in lowercase/kebab-case as established in `src/shared/ui/`; use lowercase route names such as `app/cart/page.tsx`.

Prefer functional components, Tailwind utility classes, and shared UI primitives over duplicating controls. Add `'use client'` only when hooks, browser APIs, or client event handlers require it.

## Testing Guidelines

No test runner or coverage target is currently configured. Validate changes with `npm run lint`, then exercise the affected route with `npm run dev`. If introducing tests, colocate them with the feature and use descriptive names such as `products.test.tsx`.

## Commit & Pull Request Guidelines

History uses short, imperative summaries such as `feat: create pages` and `add 17-store-starter`; follow that style. Keep commits scoped to one concern. Pull requests should state the user-facing change, list validation performed, link relevant issues, and include screenshots for visual UI changes. Do not commit `.env` files or API keys.
