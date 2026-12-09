-- Editable packages (prices) and shareable payment links created by the team.
-- Run this in the Supabase SQL editor before deploying the code that uses it.

create table public.payment_packages (
  id uuid primary key default gen_random_uuid(),
  -- renew: the client must pick the webpage they are renewing (same template). new: any template.
  kind text not null check (kind in ('renew', 'new')),
  title text not null,
  name text not null,
  summary text not null default '',
  amount_cents integer not null check (amount_cents between 50 and 99999999),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.payment_packages (kind, title, name, summary, amount_cents, sort_order) values
  ('renew', 'Renew my webpage', 'Renew Personalized Webpage (same template as last year)', 'Keep the same template and update your details.', 3299, 1),
  ('new', 'New webpage', 'New Personalized Webpage (or new template)', 'Start a new webpage, or switch to a new template.', 4699, 2);

-- A payment link opens a one-product checkout page. With a package it always uses that package's
-- current price; without one (custom link) it uses the name and amount stored here.
create table public.payment_links (
  id uuid primary key default gen_random_uuid(),
  package_id uuid references public.payment_packages (id) on delete set null,
  kind text not null check (kind in ('renew', 'new')),
  name text not null,
  amount_cents integer not null check (amount_cents between 50 and 99999999),
  note text,
  email text,
  active boolean not null default true,
  created_by uuid,
  created_at timestamptz not null default now()
);
create index payment_links_created_idx on public.payment_links (created_at desc);

alter table public.payments
  add column product_name text,
  add column link_id uuid references public.payment_links (id) on delete set null;
create index payments_link_idx on public.payments (link_id) where link_id is not null;

create trigger payment_packages_updated_at before update on public.payment_packages
  for each row execute function public.set_updated_at();

alter table public.payment_packages enable row level security;
alter table public.payment_links enable row level security;
revoke all on public.payment_packages, public.payment_links from anon, authenticated;
grant select, insert, update, delete on public.payment_packages, public.payment_links to service_role;

update public.roles
set permissions = (select array_agg(distinct p) from unnest(permissions || array['payments.manage']) as p)
where name = 'Admin' and not is_owner;
