-- Clients copied from WordPress: remember which WordPress page they came from (so the dashboard can
-- link to the original on the archive site) and keep the opening hours some pages showed.

alter table public.entries add column wordpress_id integer;
create unique index entries_wordpress_id_key on public.entries (wordpress_id) where wordpress_id is not null;

alter table public.entries add column open_hours text not null default ''
  check (char_length(open_hours) <= 200);
