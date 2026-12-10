-- Custom payment links: collect any amount for anything, not only a webpage.
-- A "custom" payment gets a receipt email and no webpage form afterwards.

alter table public.payments drop constraint payments_product_check;
alter table public.payments add constraint payments_product_check
  check (product in ('renew', 'new', 'custom'));

alter table public.payment_links drop constraint payment_links_kind_check;
alter table public.payment_links add constraint payment_links_kind_check
  check (kind in ('renew', 'new', 'custom'));
