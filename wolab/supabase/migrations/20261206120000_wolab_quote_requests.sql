-- WOLAB quote requests.
-- Run this in the Supabase SQL editor (or via the Supabase CLI) before
-- the first live quote. The Worker inserts with the service role.
-- Safe to re-run.

create extension if not exists pgcrypto;

create table if not exists public.wolab_quote_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text not null,
  country text not null,
  application text not null,
  model text not null,
  quantity text not null,
  timeline text not null,
  message text not null default '',
  constraint wolab_quote_requests_reference_chk
    check (reference ~ '^WQ-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$'),
  constraint wolab_quote_requests_email_chk
    check (position('@' in email) > 1)
);

create index if not exists wolab_quote_requests_created_at_idx
  on public.wolab_quote_requests (created_at desc);

alter table public.wolab_quote_requests enable row level security;

-- No policies. anon and authenticated cannot read or write.
-- The table owner (dashboard) and service_role (the Worker) still can.
-- Do not add an anon insert policy; the public site uses the service role
-- from the Worker only.

revoke all on table public.wolab_quote_requests from public;
revoke all on table public.wolab_quote_requests from anon;
revoke all on table public.wolab_quote_requests from authenticated;
grant all on table public.wolab_quote_requests to service_role;

comment on table public.wolab_quote_requests is
  'WOLAB quote requests. Written by the wolab Worker with the service role.';
