-- KOBROS: esquema inicial seguro para Supabase
-- Ejecutar en SQL Editor del proyecto KOBROS, nunca en Variedades KOLACHO.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  document_number text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.loans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  client_id uuid not null,
  principal_cop bigint not null check (principal_cop > 0),
  interest_rate numeric(8,4) not null default 0 check (interest_rate >= 0),
  installment_count integer not null check (installment_count > 0),
  frequency text not null check (frequency in ('daily','weekly','biweekly','monthly')),
  start_date date not null,
  status text not null default 'active' check (status in ('active','paid','cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (client_id, user_id) references public.clients(id, user_id) on delete restrict
);

create table if not exists public.installments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  loan_id uuid not null,
  installment_number integer not null check (installment_number > 0),
  due_date date not null,
  amount_due_cop bigint not null check (amount_due_cop >= 0),
  principal_due_cop bigint not null default 0 check (principal_due_cop >= 0),
  interest_due_cop bigint not null default 0 check (interest_due_cop >= 0),
  paid_cop bigint not null default 0 check (paid_cop >= 0),
  status text not null default 'pending' check (status in ('pending','partial','paid')),
  created_at timestamptz not null default now(),
  unique (id, user_id),
  unique (loan_id, installment_number),
  foreign key (loan_id, user_id) references public.loans(id, user_id) on delete cascade
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  loan_id uuid not null,
  installment_id uuid,
  amount_cop bigint not null check (amount_cop > 0),
  paid_at timestamptz not null default now(),
  note text,
  created_at timestamptz not null default now(),
  foreign key (loan_id, user_id) references public.loans(id, user_id) on delete cascade,
  foreign key (installment_id, user_id) references public.installments(id, user_id) on delete restrict
);

create index if not exists clients_user_idx on public.clients(user_id);
create index if not exists loans_user_idx on public.loans(user_id);
create index if not exists installments_user_due_idx on public.installments(user_id, due_date);
create index if not exists payments_user_paid_idx on public.payments(user_id, paid_at);

alter table public.profiles enable row level security;
alter table public.clients enable row level security;
alter table public.loans enable row level security;
alter table public.installments enable row level security;
alter table public.payments enable row level security;

drop policy if exists "profile_select_own" on public.profiles;
create policy "profile_select_own" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "profile_insert_own" on public.profiles;
create policy "profile_insert_own" on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists "profile_update_own" on public.profiles;
create policy "profile_update_own" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "clients_select_own" on public.clients;
create policy "clients_select_own" on public.clients for select to authenticated using (user_id = auth.uid());
drop policy if exists "clients_insert_own" on public.clients;
create policy "clients_insert_own" on public.clients for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "clients_update_own" on public.clients;
create policy "clients_update_own" on public.clients for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "clients_delete_own" on public.clients;
create policy "clients_delete_own" on public.clients for delete to authenticated using (user_id = auth.uid());

drop policy if exists "loans_select_own" on public.loans;
create policy "loans_select_own" on public.loans for select to authenticated using (user_id = auth.uid());
drop policy if exists "loans_insert_own" on public.loans;
create policy "loans_insert_own" on public.loans for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "loans_update_own" on public.loans;
create policy "loans_update_own" on public.loans for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "loans_delete_own" on public.loans;
create policy "loans_delete_own" on public.loans for delete to authenticated using (user_id = auth.uid());

drop policy if exists "installments_select_own" on public.installments;
create policy "installments_select_own" on public.installments for select to authenticated using (user_id = auth.uid());
drop policy if exists "installments_insert_own" on public.installments;
create policy "installments_insert_own" on public.installments for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "installments_update_own" on public.installments;
create policy "installments_update_own" on public.installments for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "installments_delete_own" on public.installments;
create policy "installments_delete_own" on public.installments for delete to authenticated using (user_id = auth.uid());

drop policy if exists "payments_select_own" on public.payments;
create policy "payments_select_own" on public.payments for select to authenticated using (user_id = auth.uid());
drop policy if exists "payments_insert_own" on public.payments;
create policy "payments_insert_own" on public.payments for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "payments_update_own" on public.payments;
create policy "payments_update_own" on public.payments for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "payments_delete_own" on public.payments;
create policy "payments_delete_own" on public.payments for delete to authenticated using (user_id = auth.uid());

-- Crear perfil automáticamente al registrarse por correo.
create or replace function public.kobros_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists kobros_on_auth_user_created on auth.users;
create trigger kobros_on_auth_user_created
after insert on auth.users
for each row execute procedure public.kobros_handle_new_user();
