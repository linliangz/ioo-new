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
  email_domain text,
  company_key text,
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
      'referral_signup_referrer',
      'referral_signup_new_member',
      'referral_qualified_referrer',
      'referral_qualified_new_member',
      'referral_milestone',
      'referral_reversal',
      'checkout_redemption',
      'catalog_redemption',
      'monthly_special',
      'gift_card'
    )),
  constraint wolab_point_ledger_bucket_reason_chk
    check (
      (reason = 'extra_prepaid' and bucket = 'purchased' and points > 0)
      or (
        reason in (
          'spend',
          'list_price_gap',
          'referral_signup_referrer',
          'referral_signup_new_member',
          'referral_qualified_referrer',
          'referral_qualified_new_member',
          'referral_milestone'
        )
        and bucket = 'earned'
        and points > 0
      )
      or (reason = 'referral_reversal' and bucket = 'earned' and points < 0)
      or (reason = 'gift_card' and bucket = 'earned' and points < 0)
      or (
        reason in ('checkout_redemption', 'catalog_redemption', 'monthly_special')
        and points < 0
      )
    )
);

create index if not exists wolab_point_ledger_customer_idx
  on public.wolab_point_ledger (customer_id, created_at desc);

-- Referral ladder. Not applied.
-- Sign-up points require a verified business email. Free and personal
-- domains, including gmail.com, yahoo.com, and outlook.com, do not qualify.
-- A company_key is the referred company's identity, normally that domain.
-- The first referrer for a company_key is the only one credited.
-- Qualified points wait until a paid first order meets the product-subtotal
-- minimum (30000 cents, excluding tax and shipping) and the return window
-- has ended. A later return or refund is a reversal, points below zero.
-- Milestone rows are the referrer's cumulative qualified count.
-- The yearly referral cap is enforced by the application, not a check here.

create table if not exists public.wolab_referrals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  referrer_id uuid not null references public.wolab_customers (id),
  new_member_id uuid not null unique references public.wolab_customers (id),
  referrer_company_key text,
  referred_company_key text,
  status text not null default 'pending',
  business_email_verified_at timestamptz,
  signup_referrer_points integer,
  signup_new_member_points integer,
  qualifying_subtotal_cents integer,
  qualifying_paid_at timestamptz,
  return_window_ends_at timestamptz,
  qualified_at timestamptz,
  qualified_referrer_points integer,
  qualified_new_member_points integer,
  reversed_at timestamptz,
  constraint wolab_referrals_distinct_chk
    check (referrer_id <> new_member_id),
  constraint wolab_referrals_companies_chk
    check (
      referrer_company_key is null
      or referred_company_key is null
      or referrer_company_key <> referred_company_key
    ),
  constraint wolab_referrals_status_chk
    check (status in ('pending', 'signup', 'qualified', 'reversed', 'withheld')),
  constraint wolab_referrals_signup_chk
    check (
      (
        status = 'pending'
        and business_email_verified_at is null
        and signup_referrer_points is null
        and signup_new_member_points is null
      )
      or (
        status in ('signup', 'qualified', 'reversed')
        and business_email_verified_at is not null
        and referred_company_key is not null
        and signup_referrer_points > 0
        and signup_new_member_points > 0
      )
      or status = 'withheld'
    ),
  constraint wolab_referrals_qualified_chk
    check (
      (
        status in ('pending', 'signup')
        and qualified_at is null
        and qualified_referrer_points is null
        and qualified_new_member_points is null
      )
      or status = 'withheld'
      or (
        status in ('qualified', 'reversed')
        and qualifying_subtotal_cents >= 30000
        and qualifying_paid_at is not null
        and return_window_ends_at is not null
        and qualified_at is not null
        and qualified_at >= return_window_ends_at
        and qualified_referrer_points > 0
        and qualified_new_member_points > 0
        and (
          (status = 'qualified' and reversed_at is null)
          or (status = 'reversed' and reversed_at is not null)
        )
      )
    )
);

create unique index if not exists wolab_referrals_company_key_uidx
  on public.wolab_referrals (referred_company_key)
  where referred_company_key is not null;

create table if not exists public.wolab_referral_milestones (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.wolab_customers (id),
  qualified_count integer not null,
  points integer not null,
  awarded_at timestamptz not null default now(),
  reversed_at timestamptz,
  constraint wolab_referral_milestones_count_chk
    check (qualified_count in (3, 10, 25)),
  constraint wolab_referral_milestones_points_chk
    check (points > 0),
  constraint wolab_referral_milestones_referrer_count_uidx
    unique (referrer_id, qualified_count)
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
alter table public.wolab_referral_milestones enable row level security;
alter table public.wolab_purchase_choices enable row level security;

revoke all on table public.wolab_customers from public, anon, authenticated;
revoke all on table public.wolab_point_ledger from public, anon, authenticated;
revoke all on table public.wolab_referrals from public, anon, authenticated;
revoke all on table public.wolab_referral_milestones from public, anon, authenticated;
revoke all on table public.wolab_purchase_choices from public, anon, authenticated;

grant all on table public.wolab_customers to service_role;
grant all on table public.wolab_point_ledger to service_role;
grant all on table public.wolab_referrals to service_role;
grant all on table public.wolab_referral_milestones to service_role;
grant all on table public.wolab_purchase_choices to service_role;

comment on table public.wolab_customers is
  'Individual WOLAB accounts. Points stay with the person, not a company.';
comment on table public.wolab_point_ledger is
  'Append-only points. Balance is the sum. Bucket separates earned and prepaid.';
comment on table public.wolab_referrals is
  'Sign-up award after a business email is verified. Qualified award after the first paid order and the return window.';
comment on table public.wolab_referral_milestones is
  'Extra referrer points at 3, 10, and 25 qualified referrals that still stand.';
comment on table public.wolab_purchase_choices is
  'discount, list_price, or list_price_plus_extra. Extra is capped at 20 percent of list price and is not a charge.';
