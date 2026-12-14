-- KOLACHO POS: tickets abiertos persistentes
create table if not exists public.fiados_open_tickets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid,
  ticket_name text not null default 'Ticket nuevo',
  items jsonb not null default '[]'::jsonb,
  notes text,
  status text not null default 'open' check (status in ('open','closed')),
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  foreign key (customer_id, owner_id)
    references public.fiados_customers(id, owner_id)
);
create index if not exists fiados_open_tickets_owner_status_idx
  on public.fiados_open_tickets(owner_id,status,updated_at desc);
alter table public.fiados_open_tickets enable row level security;
drop policy if exists fiados_open_tickets_private on public.fiados_open_tickets;
create policy fiados_open_tickets_private on public.fiados_open_tickets
for all to authenticated
using (owner_id = (select auth.uid()))
with check (
  owner_id = (select auth.uid()) and
  (customer_id is null or exists (
    select 1 from public.fiados_customers c
    where c.id = customer_id and c.owner_id = (select auth.uid())
  ))
);
grant select,insert,update,delete on public.fiados_open_tickets to authenticated;
