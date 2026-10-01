# Next.js Store - Learning Project

![Status](https://img.shields.io/badge/Status-Learning%20Project-blue)
![Next.js](https://img.shields.io/badge/Next.js-%230070F3?logo=nextdotjs&logoColor=white&logoSize=auto)
![React](https://img.shields.io/badge/React-%2361DAFB?logo=react&logoColor=black)
![Feature-Sliced Design](https://img.shields.io/badge/Feature--Sliced%20Design-%2329A2E0?)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-%23000000?logo=shadcnui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2306B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-%232D3748?logo=prisma&logoColor=white)

Next Store is an e-commerce website built as a learning project. It covers Next.js (App Router), React, Feature-Sliced Design, Tailwind CSS, shadcn/ui, Clerk authentication, Supabase with Prisma, and Stripe payments. Because the code follows Feature-Sliced Design, new features can be added without tangling existing ones.

The app started as the store project from John Smilga's Next.js course. Restructuring it into Feature-Sliced Design is my own work.

---

## Features

- **Product catalog** - Browse products in grid or list view, search the store, and see featured products on the home page
- **Product pages** - Product details, customer reviews with star ratings, and share buttons
- **Favorites** - Save products to a personal favorites list
- **Cart** - Add products, change amounts, and remove items
- **Checkout** - Pay with Stripe and see past orders on the Orders page
- **Reviews** - Rate and review products, and manage your reviews in one place
- **Admin dashboard** - Create, edit and delete products (with image upload) and view all sales
- **Accounts** - Sign up and sign in with Clerk
- **Dark mode** - Switch between light and dark themes

---

## Tech Stack

- Language: TypeScript
- Framework: Next.js 14 (App Router), React 18
- Architecture: Feature-Sliced Design
- UI: Tailwind CSS, shadcn/ui
- Database: PostgreSQL on Supabase, with Prisma
- Image storage: Supabase Storage
- Auth: Clerk
- Payments: Stripe
- Validation: Zod
- Hosting: Vercel

---

## Quick Start

### Prerequisites

- Node.js 18.17+
- Supabase project (for Database and Storage)
- Clerk project (for Authentication)
- Stripe account (test-mode keys are enough)

### Installation

**Clone the repository**

```bash
git clone https://github.com/bekarshekiladze/next-store.git
cd next-store
```

**Install Dependencies**

```bash
npm install
```

**Environment setup**

```bash
cp .env.example .env
```

**Update .env with your configuration:**

- Database (Supabase) - `DATABASE_URL, DIRECT_URL`
- Image Storage (Supabase) - `SUPABASE_URL, SUPABASE_KEY`
- Payments (Stripe) - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY`
- Auth (Clerk) - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY`
- Site URL, used in share links - `NEXT_PUBLIC_WEBSITE_URL` (e.g. `http://localhost:3000`)

**Database setup**

Create the tables from `prisma/schema.prisma`, then fill them with sample products:

```bash
npx prisma db push
node prisma/seed.js
```

**Image storage setup**

In Supabase Storage, create a public bucket named `main-bucket`. Product images uploaded from the admin dashboard are stored there. If `SUPABASE_KEY` is your anon key, also add a storage policy that allows uploads and deletes in that bucket.

**Development**

```bash
npm run dev
```

**Production build**

```bash
npm run build
npm start
```

Either way, the app runs at http://localhost:3000.

### Admin access

The admin dashboard (`/admin`) is only open to users with the `admin` role. After signing up in the app, go to the Clerk dashboard and:

1. On the **Users** page, open your user and set its public metadata to `{"role": "admin"}`.
2. On the **Sessions** page, customize the session token so it includes that metadata:

   ```json
   {
     "metadata": "{{user.public_metadata}}"
   }
   ```

Then sign out and back in so your session picks up the role.

## Repository Structure

Next.js routes live in `app/` and stay thin; the application code lives in `src/`, organized into Feature-Sliced Design layers.

```bash
next-store/
├── app/            # Routes: thin files re-exporting src/pages, plus api/ (Stripe)
├── pages/          # Placeholder so Next.js ignores src/pages (FSD layer)
├── prisma/         # DB schema, seed script and seed data
├── public/         # Static assets
├── src/            # Feature-Sliced Design layers, top to bottom
│   ├── app/        # Providers and global styles
│   ├── pages/      # One slice per route
│   ├── widgets/    # Composed UI sections (navbar, product-details)
│   ├── features/   # One user action per slice (add-to-cart, favorite-toggle, ...)
│   ├── entities/   # Domain models (product, cart, order, review, ...)
│   └── shared/     # UI kit, utils, Prisma/Clerk/Supabase helpers
├── types/          # Global type declarations
├── middleware.ts   # Clerk auth; /admin restricted to admin role
└── package.json
```

## Contributing

I welcome contributions from developers who want to improve Next Store!

Here are a few reasons I'd appreciate contributions:

1. This is a learning project focused on a few specific tools and concepts. There's room to improve how they're used here, and to add new tools and concepts worth mastering.
2. Since the goal is to master things, I'd appreciate every pull request explaining *why* a change is made, not only *what* it changes.
3. That way, the app can become a study resource for other people learning the same stack.
4. I'd gladly accept contributions from experienced developers, and from anyone like me who wants to get better and do beautiful work.

Please follow these steps, with the above in mind, to contribute effectively:

1. **Fork the Repository**.
2. **Create a Feature Branch**.
3. **Set Up the Environment:** Follow the [Quick Start](#quick-start) above.
4. **Follow Code Style:** Run `npm run lint` before opening a PR, and put new code in the matching FSD layer (see [Repository Structure](#repository-structure)).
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
