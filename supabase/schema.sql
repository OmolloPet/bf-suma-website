-- ============================================================
-- BF Suma Supplements — Supabase Database Schema
-- Run via: supabase db push, or paste into the SQL editor
-- ============================================================

create extension if not exists "uuid-ossp";

-- ----------------------------------------------------------------
-- Products
-- ----------------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  short_description text,
  price_usd decimal(10,2) not null,
  category text,
  images text[],
  stock_count int default 0,
  is_featured boolean default false,
  rating decimal(3,2) default 0,
  review_count int default 0,
  ingredients text,
  created_at timestamptz default now()
);

create index if not exists idx_products_slug on products(slug);
create index if not exists idx_products_category on products(category);
create index if not exists idx_products_featured on products(is_featured) where is_featured = true;

-- ----------------------------------------------------------------
-- Orders
-- ----------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  email text not null,
  full_name text not null,
  phone text,
  shipping_address jsonb not null,
  items jsonb not null,
  subtotal_usd decimal(10,2),
  shipping_usd decimal(10,2),
  total_usd decimal(10,2) not null,
  currency text default 'USD',
  total_in_currency decimal(12,2),
  payment_method text, -- 'stripe' | 'paypal' | 'mpesa'
  payment_status text default 'pending', -- 'pending' | 'paid' | 'failed'
  payment_reference text,
  fulfillment_status text default 'pending', -- 'pending' | 'processing' | 'shipped' | 'delivered'
  tracking_number text,
  created_at timestamptz default now()
);

create index if not exists idx_orders_user on orders(user_id);
create index if not exists idx_orders_payment_reference on orders(payment_reference);
create index if not exists idx_orders_created_at on orders(created_at desc);

-- ----------------------------------------------------------------
-- Distributor Applications
-- ----------------------------------------------------------------
create table if not exists distributor_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  country text not null,
  city text,
  occupation text,
  reason text,
  referral_code text,
  id_document_url text,
  status text default 'pending', -- 'pending' | 'approved' | 'rejected'
  created_at timestamptz default now()
);

create index if not exists idx_distributor_apps_status on distributor_applications(status);

-- ----------------------------------------------------------------
-- Reviews
-- ----------------------------------------------------------------
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  user_id uuid references auth.users,
  rating int check (rating between 1 and 5),
  title text,
  body text,
  created_at timestamptz default now()
);

create index if not exists idx_reviews_product on reviews(product_id);

-- ----------------------------------------------------------------
-- Currency cache (used by /lib/currency.ts to avoid rate-limiting
-- the free exchangerate-api.com tier)
-- ----------------------------------------------------------------
create table if not exists currency_cache (
  key text primary key,
  payload jsonb not null,
  fetched_at timestamptz not null
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table products enable row level security;
alter table orders enable row level security;
alter table distributor_applications enable row level security;
alter table reviews enable row level security;
alter table currency_cache enable row level security;

-- Products: publicly readable, writable only by service role (admin)
create policy "Products are publicly readable"
  on products for select
  using (true);

-- Orders: users can only see their own orders
create policy "Users can view their own orders"
  on orders for select
  using (auth.uid() = user_id);

create policy "Users can insert their own orders"
  on orders for insert
  with check (auth.uid() = user_id or user_id is null);

-- Reviews: publicly readable, only authenticated users can write their own
create policy "Reviews are publicly readable"
  on reviews for select
  using (true);

create policy "Authenticated users can write their own reviews"
  on reviews for insert
  with check (auth.uid() = user_id);

-- Distributor applications: no public read access (admin-only via service role)
-- Anonymous insert is allowed so the public registration form works
create policy "Anyone can submit a distributor application"
  on distributor_applications for insert
  with check (true);

-- Currency cache: service-role only (no public policies — locked down by default)

-- ============================================================
-- Seed data — 6 starter products
-- ============================================================

insert into products (slug, name, description, short_description, price_usd, category, is_featured, rating, review_count, ingredients)
values
  ('immune-booster', 'BF Suma Immune Booster', 'A comprehensive immune support formula combining 12 powerful antioxidants and essential vitamins.', 'Fortify your immune system with 12 powerful antioxidants.', 45.00, 'Immune Support', true, 4.8, 128, 'Vitamin C, Zinc, Echinacea, Elderberry, Vitamin D3, Selenium'),
  ('slimming-capsules', 'BF Suma Slimming Capsules', 'Support healthy, sustainable weight management with a natural metabolism-boosting blend.', 'Natural metabolism booster for healthy weight control.', 55.00, 'Weight Management', true, 4.6, 94, 'Green Tea Extract, Garcinia Cambogia, L-Carnitine, Chromium'),
  ('energy-vitality', 'BF Suma Energy & Vitality', 'All-day natural energy without the crash, powered by adaptogens and B-vitamins.', 'All-day natural energy without the crash.', 40.00, 'Energy', false, 4.4, 67, 'Ginseng, B-Complex Vitamins, Rhodiola Rosea, CoQ10'),
  ('collagen-plus', 'BF Suma Collagen Plus', 'Radiant skin, strong nails, and joint support from within.', 'Radiant skin, strong nails, and joint support.', 60.00, 'Beauty', false, 4.9, 215, 'Hydrolyzed Collagen Peptides, Vitamin C, Biotin, Hyaluronic Acid'),
  ('liver-detox', 'BF Suma Liver Detox', 'Cleanse and protect your liver naturally with a powerful herbal blend.', 'Cleanse and protect your liver naturally.', 38.00, 'Detox', false, 4.3, 83, 'Milk Thistle, Dandelion Root, Artichoke Extract, Turmeric'),
  ('mens-vitality', 'BF Suma Men''s Vitality', 'Peak performance formula designed specifically for men''s health.', 'Peak performance formula for men''s health.', 65.00, 'Men''s Health', true, 4.7, 152, 'Tribulus Terrestris, Zinc, Maca Root, L-Arginine, Tongkat Ali')
on conflict (slug) do nothing;
