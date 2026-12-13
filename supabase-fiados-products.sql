-- KOLACHO FIADOS: tabla privada para productos nuevos y cambios al catálogo
create table if not exists public.fiados_products (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  product_ref text not null,
  name text not null,
  category text not null default 'Otros',
  price numeric(12,2) not null check (price >= 0),
  active boolean not null default true,
  updated_at timestamptz not null default now(),
  unique(owner_id, product_ref)
);

alter table public.fiados_products enable row level security;

drop policy if exists "fiados_products_private" on public.fiados_products;
create policy "fiados_products_private"
on public.fiados_products
for all
to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

revoke all on public.fiados_products from anon, public;
grant select, insert, update, delete on public.fiados_products to authenticated;
