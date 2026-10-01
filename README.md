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