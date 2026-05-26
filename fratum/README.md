# FRATUM — Clothing Line Website

A minimalist e-commerce website for FRATUM clothing, inspired by Off-White's industrial aesthetic.

## Features

- **Homepage** — Hero, featured products, editorial strip, full collection
- **Shop page** — Filter by category, sort by price, product grid
- **Product pages** — Size selector, add to cart, accordion details, related products
- **Cart drawer** — Slide-in cart with quantity controls
- **Checkout** — 2-step checkout (shipping info → payment → confirmation)

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** (cart state)
- **Vercel** (deployment)

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Vercel auto-detects Next.js — click Deploy

### Option 3: Drag & Drop
1. Go to vercel.com/new
2. Drag and drop this project folder

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Customisation

- **Products**: Edit `lib/products.ts` to add/remove/change products
- **Colors**: Edit `app/globals.css` CSS variables
- **Typography**: Change font-family in globals.css
- **Stripe Integration**: Replace the demo checkout in `app/checkout/page.tsx` with Stripe Elements

## Adding Real Payments (Stripe)

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js stripe
```

Add your Stripe keys to `.env.local`:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...
```

See Stripe docs for Next.js integration guide.
