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


-- Cobro atomico: venta, detalle, cartera, abono, inventario y cierre del ticket
-- Si una operacion falla, PostgreSQL revierte todo el cobro.
create or replace function public.kolacho_checkout_ticket(
  p_ticket_id uuid,
  p_sale_type text,
  p_payment_method text,
  p_paid numeric
)
returns table(sale_id uuid, receipt_number bigint, sale_total numeric)
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid := auth.uid();
  v_ticket public.fiados_open_tickets%rowtype;
  v_sale public.fiados_sales%rowtype;
  v_total numeric(12,2);
  v_paid numeric(12,2);
  v_item jsonb;
  v_qty numeric(12,3);
  v_price numeric(12,2);
  v_ref text;
  v_name text;
begin
  if v_owner is null then
    raise exception 'Debes iniciar sesión.';
  end if;
  if p_sale_type not in ('contado','fiado') then
    raise exception 'Tipo de venta no válido.';
  end if;

  select * into v_ticket
  from public.fiados_open_tickets
  where id = p_ticket_id and owner_id = v_owner and status = 'open'
  for update;

  if not found then
    raise exception 'El ticket ya no existe o fue cerrado.';
  end if;
  if jsonb_typeof(v_ticket.items) <> 'array' or jsonb_array_length(v_ticket.items) = 0 then
    raise exception 'El ticket está vacío.';
  end if;
  if p_sale_type = 'fiado' and v_ticket.customer_id is null then
    raise exception 'Selecciona un cliente para registrar la venta fiada.';
  end if;

  select coalesce(sum(
    (greatest(0, (value->>'qty')::numeric) * greatest(0, (value->>'price')::numeric))
  ),0)::numeric(12,2)
  into v_total
  from jsonb_array_elements(v_ticket.items) as e(value);

  if v_total <= 0 then
    raise exception 'El total del ticket debe ser mayor que cero.';
  end if;
  v_paid := coalesce(p_paid,0)::numeric(12,2);
  if v_paid < 0 or v_paid > v_total then
    raise exception 'El valor recibido no es válido.';
  end if;
  if p_sale_type = 'contado' and v_paid <> v_total then
    raise exception 'La venta de contado debe pagarse completa.';
  end if;

  insert into public.fiados_sales
    (owner_id, customer_id, sale_type, payment_method, total, notes, created_by)
  values
    (v_owner, v_ticket.customer_id, p_sale_type,
     case when p_sale_type = 'contado' then coalesce(p_payment_method,'Efectivo') else null end,
     v_total, v_ticket.notes, v_owner)
  returning * into v_sale;

  for v_item in select value from jsonb_array_elements(v_ticket.items)
  loop
    v_qty := (v_item->>'qty')::numeric;
    v_price := (v_item->>'price')::numeric;
    v_ref := nullif(v_item->>'ref','');
    v_name := coalesce(nullif(v_item->>'name',''),'Artículo');
    if v_qty <= 0 or v_price < 0 then
      raise exception 'Hay un artículo con cantidad o precio no válido.';
    end if;

    insert into public.fiados_sale_items
      (owner_id, sale_id, product_ref, product_name, quantity, unit_price, line_total)
    values
      (v_owner, v_sale.id, v_ref, v_name, v_qty, v_price, v_qty * v_price);

    if v_ref is not null then
      update public.fiados_products
      set stock = greatest(0, stock - v_qty), updated_at = now()
      where owner_id = v_owner and product_ref = v_ref and stock > 0;
    end if;
  end loop;

  if p_sale_type = 'fiado' then
    -- Registrar siempre el valor completo y luego el abono, incluso si queda en cero.
    insert into public.fiados_movements
      (owner_id, customer_id, kind, description, amount, movement_date)
    values
      (v_owner, v_ticket.customer_id, 'fiado',
       'Venta #' || v_sale.receipt_number, v_total, current_date);

    if v_paid > 0 then
      insert into public.fiados_movements
        (owner_id, customer_id, kind, description, amount, movement_date)
      values
        (v_owner, v_ticket.customer_id, 'abono',
         'Abono inicial venta #' || v_sale.receipt_number, v_paid, current_date);
    end if;
  end if;

  update public.fiados_open_tickets
  set status = 'closed', updated_at = now()
  where id = v_ticket.id and owner_id = v_owner;

  return query select v_sale.id, v_sale.receipt_number, v_total;
end;
$$;

revoke all on function public.kolacho_checkout_ticket(uuid,text,text,numeric) from public, anon;
grant execute on function public.kolacho_checkout_ticket(uuid,text,text,numeric) to authenticated;
