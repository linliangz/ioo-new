-- IOO Checkout MVP — TEST/STAGING ONLY
-- Run against the IOO Supabase project (test environment).
-- Safe to re-run: uses IF NOT EXISTS guards.

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- orders
-- ------------------------------------------------------------
create table if not exists public.orders (
  id                  uuid primary key default gen_random_uuid(),
  order_number        text not null unique,
  customer_email      text not null,
  customer_name       text not null,
  customer_company    text,
  customer_phone      text,
  shipping_country    text not null,
  currency            text not null default 'USD',
  subtotal_cents      integer not null check (subtotal_cents >= 0),
  discount_cents      integer not null default 0 check (discount_cents >= 0),
  total_cents         integer not null check (total_cents >= 0),
  promo_code          text,
  promo_type          text check (promo_type in ('percent','fixed')),
  promo_value         numeric,
  payment_provider    text check (payment_provider in ('stripe','paypal')),
  payment_intent_id   text,
  provider_order_id   text,
  status              text not null default 'pending'
                       check (status in ('pending','paid','failed','cancelled')),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists orders_status_created_at_idx
  on public.orders (status, created_at desc);
create index if not exists orders_customer_email_idx
  on public.orders (customer_email);

-- ------------------------------------------------------------
-- order_items
-- ------------------------------------------------------------
create table if not exists public.order_items (
  id                   uuid primary key default gen_random_uuid(),
  order_id             uuid not null references public.orders(id) on delete cascade,
  product_id           text not null,
  product_display_name text not null,
  qty                  integer not null check (qty between 1 and 99),
  unit_price_cents     integer not null check (unit_price_cents >= 0),
  line_total_cents     integer not null check (line_total_cents >= 0),
  created_at           timestamptz not null default now()
);

create index if not exists order_items_order_id_idx
  on public.order_items (order_id);

-- ------------------------------------------------------------
-- promo_codes (architecture-ready; MVP uses code-config fallback)
-- ------------------------------------------------------------
create table if not exists public.promo_codes (
  code           text primary key,
  discount_type  text not null check (discount_type in ('percent','fixed')),
  discount_value numeric not null check (discount_value >= 0),
  active         boolean not null default true,
  starts_at      timestamptz,
  ends_at        timestamptz,
  usage_limit    integer,
  notes          text,
  created_at     timestamptz not null default now()
);

-- Seed TEST promo rows (idempotent)
insert into public.promo_codes (code, discount_type, discount_value, active, notes)
values
  ('DEALER10', 'percent', 10, true, 'Dealer tier 10% (TEST)'),
  ('DEALER20', 'percent', 20, true, 'Dealer tier 20% (TEST)'),
  ('VIP30',    'percent', 30, true, 'VIP 30% (TEST)')
on conflict (code) do nothing;

-- ------------------------------------------------------------
-- Grants (Supabase Data API)
-- ------------------------------------------------------------
-- Writes happen ONLY from server fns using SUPABASE_SERVICE_ROLE_KEY.
-- No anon/authenticated grants — orders are not browsable from the client.
grant all on public.orders       to service_role;
grant all on public.order_items  to service_role;
grant all on public.promo_codes  to service_role;

-- RLS on (deny-by-default for client roles).
alter table public.orders       enable row level security;
alter table public.order_items  enable row level security;
alter table public.promo_codes  enable row level security;

-- No policies for anon/authenticated => no client read/write.
-- service_role bypasses RLS automatically.

-- ------------------------------------------------------------
-- updated_at trigger
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();
