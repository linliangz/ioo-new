-- WOLAB rewards data model.
-- NOT APPLIED. Do not run this until accounts are in scope.
-- There is no payment processing in this schema. A purchase choice records
-- which option was quoted. It is not a charge.
--
-- Points belong to the person who places the order. There is no company
-- account. invoice_company_name and po_number are only for the document.
--
-- Ledger bucket is earned or purchased. The spend rate is the same for both.
-- The split is here so prepaid amounts cannot be converted to gift cards.
--
-- Safe to re-run. The Worker would use the service role. No anon policies.

create extension if not exists pgcrypto;

create table if not exists public.wolab_customers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  display_name text not null default '',
  email_confirmed_at timestamptz,
  referral_code text not null unique,
  referred_by uuid references public.wolab_customers (id),
  constraint wolab_customers_email_chk
    check (position('@' in email) > 1),
  constraint wolab_customers_referral_code_chk
    check (referral_code ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$'),
  constraint wolab_customers_no_self_referral_chk
    check (referred_by is null or referred_by <> id)
);

create table if not exists public.wolab_point_ledger (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.wolab_customers (id),
  created_at timestamptz not null default now(),
  points integer not null,
  bucket text not null,
  reason text not null,
  idempotency_key text not null unique,
  note text not null default '',
  constraint wolab_point_ledger_points_chk
    check (points <> 0),
  constraint wolab_point_ledger_bucket_chk
    check (bucket in ('earned', 'purchased')),
  constraint wolab_point_ledger_reason_chk
    check (reason in (
      'spend',
      'list_price_gap',
      'extra_prepaid',
      'referral_referrer',
      'referral_new_member',
      'checkout_redemption',
      'catalog_redemption',
      'monthly_special',
      'gift_card'
    )),
  constraint wolab_point_ledger_bucket_reason_chk
    check (
      (reason = 'extra_prepaid' and bucket = 'purchased' and points > 0)
      or (
        reason in ('spend', 'list_price_gap', 'referral_referrer', 'referral_new_member')
        and bucket = 'earned'
        and points > 0
      )
      or (reason = 'gift_card' and bucket = 'earned' and points < 0)
      or (
        reason in ('checkout_redemption', 'catalog_redemption', 'monthly_special')
        and points < 0
      )
    )
);

create index if not exists wolab_point_ledger_customer_idx
  on public.wolab_point_ledger (customer_id, created_at desc);

create table if not exists public.wolab_referrals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  referrer_id uuid not null references public.wolab_customers (id),
  new_member_id uuid not null unique references public.wolab_customers (id),
  status text not null default 'pending',
  confirmed_at timestamptz,
  referrer_points integer,
  new_member_points integer,
  constraint wolab_referrals_distinct_chk
    check (referrer_id <> new_member_id),
  constraint wolab_referrals_status_chk
    check (status in ('pending', 'confirmed')),
  constraint wolab_referrals_confirm_chk
    check (
      (
        status = 'pending'
        and confirmed_at is null
        and referrer_points is null
        and new_member_points is null
      )
      or (
        status = 'confirmed'
        and confirmed_at is not null
        and referrer_points > 0
        and new_member_points > 0
      )
    )
);

create table if not exists public.wolab_purchase_choices (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_id uuid not null references public.wolab_customers (id),
  quote_reference text,
  choice text not null,
  list_price_cents integer,
  discounted_price_cents integer,
  extra_amount_cents integer,
  invoice_company_name text not null default '',
  po_number text not null default '',
  constraint wolab_purchase_choices_choice_chk
    check (choice in ('discount', 'list_price', 'list_price_plus_extra')),
  constraint wolab_purchase_choices_prices_chk
    check (
      (list_price_cents is null or list_price_cents > 0)
      and (discounted_price_cents is null or discounted_price_cents > 0)
      and (
        discounted_price_cents is null
        or list_price_cents is null
        or discounted_price_cents <= list_price_cents
      )
    ),
  constraint wolab_purchase_choices_extra_cap_chk
    check (
      (
        choice in ('discount', 'list_price')
        and extra_amount_cents is null
      )
      or (
        choice = 'list_price_plus_extra'
        and extra_amount_cents > 0
        and list_price_cents is not null
        and extra_amount_cents <= (list_price_cents * 20) / 100
      )
    ),
  constraint wolab_purchase_choices_quote_chk
    check (quote_reference is null or quote_reference ~ '^WQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$')
);

create index if not exists wolab_purchase_choices_customer_idx
  on public.wolab_purchase_choices (customer_id, created_at desc);

alter table public.wolab_customers enable row level security;
alter table public.wolab_point_ledger enable row level security;
alter table public.wolab_referrals enable row level security;
alter table public.wolab_purchase_choices enable row level security;

revoke all on table public.wolab_customers from public, anon, authenticated;
revoke all on table public.wolab_point_ledger from public, anon, authenticated;
revoke all on table public.wolab_referrals from public, anon, authenticated;
revoke all on table public.wolab_purchase_choices from public, anon, authenticated;

grant all on table public.wolab_customers to service_role;
grant all on table public.wolab_point_ledger to service_role;
grant all on table public.wolab_referrals to service_role;
grant all on table public.wolab_purchase_choices to service_role;

comment on table public.wolab_customers is
  'Individual WOLAB accounts. Points stay with the person, not a company.';
comment on table public.wolab_point_ledger is
  'Append-only points. Balance is the sum. Bucket separates earned and prepaid.';
comment on table public.wolab_referrals is
  'Both sides are granted when the new member confirms email. No purchase required.';
comment on table public.wolab_purchase_choices is
  'discount, list_price, or list_price_plus_extra. Extra is capped at 20 percent of list price and is not a charge.';
