-- Each client's own page wording, copied word for word from their WordPress page.
-- Applied by hand on 2026-11-29.
alter table public.entries add column page_copy jsonb;
comment on column public.entries.page_copy is 'Page wording copied word for word from the client''s WordPress page; overrides the template text.';
