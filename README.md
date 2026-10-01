# NextJS Store - Study Case Project

![Status](https://img.shields.io/badge/Status-Production%20Ready-green?)
![Next.js](https://img.shields.io/badge/Next.js-%230070F3?logo=nextdotjs&logoColor=white&logoSize=auto)
![React](https://img.shields.io/badge/React-%2361DAFB?logo=react&logoColor=black)
![Feature-Sliced Design](https://img.shields.io/badge/Feature--Sliced%20Design-%2329A2E0?)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-%23000000?logo=shadcnui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2306B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-%232D3748?logo=prisma&logoColor=white)

Next Store is E-commerce website, build for study case Next.js, React, Feature Sliced Design of building apps, Tailwind CSS, Shadcn UI library, Authorization with Clerk, supabase with prisma, etc.

---

## Features

- **E-Commerce Website** - Mini model of e-commerce website, where you can further add more features. And its possible, because it using Feature Sliced Design
- **Authentication** - Secure user login and registration powered by Clerk service
- **Database** - Supabese, for storing products, image assets and all product related data (carts, favorites, relations)
- **UI Solution** - Responsive UI built with TypeScript, React and Shadcn components
- **Deployment** - Easily deploy on Vercel with Supabase integration
- **Stripe** - Integrated Stripe for payments

---

## Tech Stack

- Language: TypeScript.
- Framework: Next JS.
- Database: Supabase with Prisma.
- Auth: Clerk.
- Hosting: Vercel

---

## Quick Start

### Prerequisites

- Node.js 16+
- Supabase project (for Database and Storage)
- Clerk project (for Authentication)
- Stripe account (for keeping payment model (currently free))

### Installations

**Clone the repository**

**Install Dependencies**

```bash
npm install
```

**Environment setup**

```bash
cp  .env.example .env
```

**Update .env with your configuration:**

- Database (Supabase) - `DATABASE_URL, DIRECT_URL`
- Image Storage (Supabase) - `SUPABASE_URL, SUPABASE_KEY`
- Payments (Stripe) - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY`
- Auth (Clerk) - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY`
- Site URL - `NEXT_PUBLIC_WEBSITE_URL`

**Development**

```bash
npm run dev
```

**Production BUILD**

```bash
npm run build
npm start
```

Visit:

```bash
http://localhost:3000
```

## Repository Structure

```bash
|-- README.md
|-- app/
|   |-- about/
|   |-- admin/
|   |-- api/
|   |-- cart/
|   |-- checkout/
|   |-- favicon.ico
|   |-- favorites/
|   |-- layout.tsx
|   |-- orders/
|   |-- page.tsx
|   |-- products/
|   `-- reviews/
|-- components.json
|-- middleware.ts
|-- next-env.d.ts
|-- next.config.mjs
|-- package-lock.json
|-- package.json
|-- pages/
|   `-- README.md
|-- postcss.config.mjs
|-- prisma/
|   |-- products.json
|   |-- schema.prisma
|   `-- seed.js
|-- public/
|   |-- next.svg
|   `-- vercel.svg
|-- src/
|   |-- app/
|   |-- entities/
|   |-- features/
|   |-- pages/
|   |-- shared/
|   `-- widgets/
|-- tailwind.config.ts
|-- tsconfig.json
|-- tsconfig.tsbuildinfo
`-- types/
`-- globals.d.ts

```

## Contributing

I welcome contributions from developers who want to improve Next Store!

Please note several reasons I would appreciate contributions:

1. As this is study case project and I focused several tools / concepts there,
there can be to improve as existing subject of my focus, also new tools / concepts to master.
2. As the goal is to master things, I would appreciate every Pull Request to have explanatory character. 
3. So this way the app may become the study subject for other interested people, who aims the same stack.
4. I would gladly accept contributions as from experienced person, as well from anyone like me who seeks getting better and do beautiful work.

Please follow these steps, with above in mind, to contribute effectively:

1. **Fork the Repository**.
2. **Create a Feature Branch**.
3. **Set Up the Environment:** Follow setup instructions in the README.
4. **Follow Code Style:**.
5. **Use Clear Commit Messages:**
   - `feat:` – new feature
   - `fix:` – bug fix
   - `docs:` – documentation update
   - `refactor:` – code restructuring
6. **Submit a Pull Request (PR):**
   Include:
   - Description of changes
   - Issue references (e.g., Closes #12)
   - Screenshots or examples if applicable
7. **Participate in Code Review**.