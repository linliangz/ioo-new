-- WOLAB rewards data model.
-- NOT APPLIED. Do not run this until accounts and checkout are in scope.
-- There is no payment processing in this schema. A purchase choice is a
-- record of which option the customer picked on a quote, not a charge.
--
-- Planned use, once accounts exist:
--   1. wolab_customers is the account. referral_code is what a new member enters.
--   2. wolab_point_ledger is the only balance. Sum points for a customer.
--      idempotency_key stops a double award (one account bonus, one check-in
--      per day, one birthday reward per year).
--   3. wolab_referrals records that both sides earn. Point amounts stay null
--      until the program amounts are set, then a ledger row is written for each.
--   4. wolab_purchase_choices stores discount vs points. The points choice
--      means the customer pays the undiscounted price and earns the bonus.
--      bonus_points stays null until that amount is set.
--
-- Safe to re-run. The Worker would use the service role. No anon policies.

create extension if not exists pgcrypto;

create table if not exists public.wolab_customers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  display_name text not null default '',
  birthday date,
  birthday_info_awarded_at timestamptz,
  subscribed_at timestamptz,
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
  reason text not null,
  idempotency_key text not null unique,
  note text not null default '',
  constraint wolab_point_ledger_points_chk
    check (points <> 0),
  constraint wolab_point_ledger_reason_chk
    check (reason in (
      'create_account',
      'daily_check_in',
      'birthday_info',
      'birthday_reward',
      'subscribe',
      'spend',
      'redeem',
      'referral_referrer',
      'referral_new_member',
      'full_price_bonus'
    ))
);

create index if not exists wolab_point_ledger_customer_idx
  on public.wolab_point_ledger (customer_id, created_at desc);

create table if not exists public.wolab_referrals (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  referrer_id uuid not null references public.wolab_customers (id),
  new_member_id uuid not null unique references public.wolab_customers (id),
  referrer_points integer,
  new_member_points integer,
  constraint wolab_referrals_distinct_chk
    check (referrer_id <> new_member_id),
  constraint wolab_referrals_points_chk
    check (
      (referrer_points is null or referrer_points > 0)
      and (new_member_points is null or new_member_points > 0)
    )
);

create table if not exists public.wolab_purchase_choices (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_id uuid not null references public.wolab_customers (id),
  quote_reference text,
  choice text not null,
  bonus_points integer,
  constraint wolab_purchase_choices_choice_chk
    check (choice in ('discount', 'points')),
  constraint wolab_purchase_choices_bonus_chk
    check (bonus_points is null or bonus_points > 0),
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
  'WOLAB customer accounts for rewards. Not used by the public site yet.';
comment on table public.wolab_point_ledger is
  'Append-only point awards and redemptions. Balance is the sum of points.';
comment on table public.wolab_referrals is
  'One row when a new member joins with a referral code. Both sides earn.';
comment on table public.wolab_purchase_choices is
  'Discount, or pay the undiscounted price and earn extra points. Not a payment.';
