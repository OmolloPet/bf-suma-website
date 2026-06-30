# BF Suma Supplements — E-Commerce Website

A full-stack, 3D-animated international e-commerce platform for BF Suma Supplements, built with Next.js 14, Three.js, and integrated multi-currency payments (M-Pesa, Stripe, PayPal).

## Overview

This is a production-ready e-commerce site for a health supplements brand selling via direct/MLM distribution across 30+ countries. It includes a full storefront, checkout with three payment rails, a distributor recruitment funnel with an interactive income calculator, and an admin dashboard.

## Features

- **3D animated hero** — Three.js particle field + rotating product bottle (React Three Fiber + Drei)
- **3D tilt product cards** — mouse-driven CSS perspective transforms with glassmorphism
- **Multi-currency storefront** — KES, USD, EUR, GBP, UGX, TZS, ZAR with live exchange rates, cached hourly in Supabase
- **Triple payment integration** — Safaricom M-Pesa (STK Push), Stripe (international cards), PayPal Smart Buttons
- **Distributor / MLM funnel** — landing page, interactive income calculator, commission tier table, application form
- **Customer accounts** — Supabase Auth (email + Google OAuth), order history dashboard
- **Admin panel** — order, product, and distributor application overview
- **Blog** — Sanity CMS-backed articles
- **Cart persistence** — localStorage-backed, survives page refresh
- **Transactional email** — order confirmations and distributor application receipts via Resend
- **SEO-ready** — per-page metadata, Open Graph tags, robots.txt

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router, TypeScript strict mode) |
| Styling | Tailwind CSS |
| 3D | Three.js + React Three Fiber + Drei |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| CMS | Sanity.io |
| Payments | Stripe, PayPal, M-Pesa Daraja API |
| Email | Resend |
| Hosting | Vercel |

## Project Structure

```
bf-suma-website/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── page.tsx                 # Homepage
│   │   ├── products/                # Catalog + [slug] detail page
│   │   ├── distributors/            # MLM landing + register
│   │   ├── shop/                    # cart, checkout, success
│   │   ├── blog/                    # Sanity-backed articles
│   │   ├── auth/                    # login, register
│   │   ├── dashboard/                # customer order history
│   │   ├── admin/                    # admin overview
│   │   ├── contact/, about/
│   │   └── api/                      # all backend API routes (see below)
│   ├── components/
│   │   ├── 3d/                       # ParticleField, ProductHero, ProductViewer3D
│   │   ├── ui/                       # Button, Logo, StarRating, WhatsAppButton
│   │   ├── layout/                   # Navbar, Footer
│   │   ├── sections/                  # Homepage sections
│   │   ├── product/                   # ProductCard3D
│   │   └── checkout/                  # Mpesa/Stripe/PayPal payment panels
│   ├── context/                      # Cart, Currency, Auth React contexts
│   ├── lib/                          # supabase, stripe, paypal, mpesa, currency, email, sanity, utils
│   └── types/                        # shared TypeScript types
├── supabase/
│   └── schema.sql                    # full DB schema + RLS policies + seed data
└── public/
    └── logo.svg
```

### API Routes

| Route | Method | Purpose |
|---|---|---|
| `/api/stripe/create-payment-intent` | POST | Creates a Stripe PaymentIntent |
| `/api/stripe/webhook` | POST | Handles Stripe webhook events (signature-verified) |
| `/api/paypal/create-order` | POST | Creates a PayPal order |
| `/api/paypal/capture-order` | POST | Captures a PayPal payment |
| `/api/mpesa/stk-push` | POST | Triggers Safaricom Daraja STK Push |
| `/api/mpesa/callback` | POST | Receives final M-Pesa transaction result |
| `/api/mpesa/query` | POST | Polls STK push status (used by the client) |
| `/api/orders/create` | POST | Persists an order, sends confirmation email |
| `/api/orders/[id]` | GET | Fetches a single order |
| `/api/currency/rates` | GET | Returns cached/live exchange rates |
| `/api/distributors/apply` | POST | Submits a distributor application |

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your credentials:

```bash
cp .env.local.example .env.local
```

See `.env.local.example` for the full list of required variables (Supabase, Stripe, PayPal, M-Pesa, Resend, Sanity, exchange rate API).

### 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your project URL and keys into `.env.local`
3. Run the schema migration:

```bash
# Using the Supabase CLI
supabase link --project-ref your-project-ref
supabase db push

# Or paste supabase/schema.sql directly into the Supabase SQL Editor
```

This creates the `products`, `orders`, `distributor_applications`, `reviews`, and `currency_cache` tables with Row Level Security policies, and seeds 6 starter products.

### 4. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Payment Setup Guide

### Stripe

1. Create a [Stripe](https://stripe.com) account, get your test keys from the Dashboard
2. Add `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to `.env.local`
3. For webhooks locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`, copy the printed signing secret into `STRIPE_WEBHOOK_SECRET`
4. Test card: `4242 4242 4242 4242`, any future expiry, any CVC

### PayPal

1. Create an app at [developer.paypal.com](https://developer.paypal.com)
2. Add `NEXT_PUBLIC_PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET` to `.env.local`
3. Keep `PAYPAL_API_BASE=https://api-m.sandbox.paypal.com` until you're ready to go live, then switch to `https://api-m.paypal.com`

### M-Pesa (Safaricom Daraja)

1. Register at [developer.safaricom.co.ke](https://developer.safaricom.co.ke), create a sandbox app
2. Add `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET` to `.env.local`
3. For sandbox testing, `MPESA_SHORTCODE=174379` and the test passkey from the Daraja docs work out of the box
4. `MPESA_CALLBACK_URL` must be a publicly reachable HTTPS URL — use [ngrok](https://ngrok.com) for local testing: `ngrok http 3000`, then set the callback to `https://your-ngrok-url.ngrok.io/api/mpesa/callback`
5. Test phone number: `254708374149` (standard Daraja sandbox test number)
6. Switch `MPESA_ENVIRONMENT=production` and use your production shortcode/passkey when going live

## Deployment Guide (Vercel)

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Add all environment variables from `.env.local` in the Vercel project settings (Environment Variables tab)
4. Update `MPESA_CALLBACK_URL` and `NEXT_PUBLIC_APP_URL` to your production domain
5. Deploy — Vercel auto-detects Next.js and handles the build

For the Stripe webhook in production, register the endpoint `https://yourdomain.com/api/stripe/webhook` in the Stripe Dashboard and copy the new signing secret into your Vercel environment variables.

## Database Migration Instructions

The schema lives in `supabase/schema.sql`. To apply changes:

```bash
# Edit supabase/schema.sql, then:
supabase db push
```

Row Level Security is enabled on all tables. Public read access is granted on `products` and `reviews`; `orders` are scoped to the authenticated user; `distributor_applications` accepts anonymous inserts (for the public registration form) but has no public read policy — read access requires the service role key, used only in API routes.

## Notes on This Scaffold

- Product images currently render as CSS gradient placeholders — swap in real product photography via the `images` array on each product and update `ProductCard3D` / `ProductViewer3D` to render `<Image>` instead of the gradient div.
- The Three.js hero hides the floating bottle on mobile/tablet (`hidden lg:block`) to protect Largest Contentful Paint on smaller devices — the particle field remains active everywhere.
- `formatCurrency` and the currency context default to KES; change the default in `CurrencyContext.tsx` if a different home market makes more sense.
- Replace the WhatsApp number placeholder (`254700000000`) in `WhatsAppButton.tsx` and `contact/page.tsx` with the real business line before launch.

## License

Proprietary — BF Suma Supplements. All rights reserved.
