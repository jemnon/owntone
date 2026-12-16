-- Waitlist signups from owntone.app.
--
-- Written only by the owntone-site Worker (POST /api/waitlist) using the project's secret key,
-- which bypasses row-level security. RLS is on with no policies and the public API roles have
-- no grants, so the publishable/anon key can neither read nor write this table.

create table public.waitlist (
  id bigint generated always as identity primary key,
  email text not null,
  source text not null default 'owntone.app',
  created_at timestamptz not null default now(),

  constraint waitlist_email_key unique (email),
  -- The Worker trims and lowercases, so one address can only be stored once.
  constraint waitlist_email_normalized check (email = lower(btrim(email))),
  constraint waitlist_email_length check (char_length(email) between 6 and 254),
  constraint waitlist_email_format check (email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$')
);

comment on table public.waitlist is
  'owntone.app launch waitlist. One email when Owntone launches; delete rows on request.';

alter table public.waitlist enable row level security;

revoke all on table public.waitlist from anon, authenticated;
grant select, insert, delete on table public.waitlist to service_role;
