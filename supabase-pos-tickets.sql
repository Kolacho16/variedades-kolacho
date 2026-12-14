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


-- Operaciones atomicas de tickets: dividir, unir y trasladar lineas.
create or replace function public.kolacho_split_ticket(p_source_ticket_id uuid,p_indexes integer[])
returns uuid language plpgsql set search_path=public as $$
declare v_owner uuid:=auth.uid(); v_source public.fiados_open_tickets%rowtype; v_new_id uuid; v_remaining jsonb; v_moved jsonb; v_count integer;
begin
 if v_owner is null then raise exception 'Debes iniciar sesión.'; end if;
 select * into v_source from public.fiados_open_tickets where id=p_source_ticket_id and owner_id=v_owner and status='open' for update;
 if not found then raise exception 'El ticket original ya no está abierto.'; end if;
 if coalesce(cardinality(p_indexes),0)=0 then raise exception 'Selecciona artículos para dividir.'; end if;
 select count(*) into v_count from jsonb_array_elements(v_source.items);
 if v_count<2 then raise exception 'El ticket debe tener al menos dos líneas.'; end if;
 if (select count(distinct idx) from unnest(p_indexes) as u(idx))<>cardinality(p_indexes) or exists(select 1 from unnest(p_indexes) as u(idx) where idx<0 or idx>=v_count) then raise exception 'La selección de artículos no es válida.'; end if;
 select jsonb_agg(value order by ordinality) filter(where (ordinality-1)=any(p_indexes)),jsonb_agg(value order by ordinality) filter(where not ((ordinality-1)=any(p_indexes))) into v_moved,v_remaining from jsonb_array_elements(v_source.items) with ordinality e(value,ordinality);
 if v_moved is null or v_remaining is null then raise exception 'Debes dejar al menos un artículo en el ticket original.'; end if;
 insert into public.fiados_open_tickets(owner_id,customer_id,ticket_name,items,notes,status) values(v_owner,v_source.customer_id,left(coalesce(v_source.ticket_name,'Ticket')||' · dividido',120),v_moved,v_source.notes,'open') returning id into v_new_id;
 update public.fiados_open_tickets set items=v_remaining,updated_at=now() where id=v_source.id and owner_id=v_owner;
 return v_new_id;
end; $$;

create or replace function public.kolacho_merge_tickets(p_target_ticket_id uuid,p_source_ticket_id uuid)
returns void language plpgsql set search_path=public as $$
declare v_owner uuid:=auth.uid(); v_target public.fiados_open_tickets%rowtype; v_source public.fiados_open_tickets%rowtype;
begin
 if v_owner is null then raise exception 'Debes iniciar sesión.'; end if;
 if p_target_ticket_id=p_source_ticket_id then raise exception 'Selecciona dos tickets distintos.'; end if;
 select * into v_target from public.fiados_open_tickets where id=p_target_ticket_id and owner_id=v_owner and status='open' for update;
 if not found then raise exception 'El ticket que recibe los artículos no está abierto.'; end if;
 select * into v_source from public.fiados_open_tickets where id=p_source_ticket_id and owner_id=v_owner and status='open' for update;
 if not found then raise exception 'El ticket que se va a unir no está abierto.'; end if;
 if v_target.customer_id is distinct from v_source.customer_id then raise exception 'No se pueden unir tickets de clientes diferentes.'; end if;
 update public.fiados_open_tickets set items=v_target.items||v_source.items,updated_at=now() where id=v_target.id and owner_id=v_owner;
 update public.fiados_open_tickets set status='closed',updated_at=now() where id=v_source.id and owner_id=v_owner;
end; $$;

create or replace function public.kolacho_move_ticket_items(p_source_ticket_id uuid,p_target_ticket_id uuid,p_indexes integer[])
returns void language plpgsql set search_path=public as $$
declare v_owner uuid:=auth.uid(); v_source public.fiados_open_tickets%rowtype; v_target public.fiados_open_tickets%rowtype; v_remaining jsonb; v_moved jsonb; v_count integer;
begin
 if v_owner is null then raise exception 'Debes iniciar sesión.'; end if;
 if p_source_ticket_id=p_target_ticket_id then raise exception 'Selecciona un ticket de destino diferente.'; end if;
 select * into v_source from public.fiados_open_tickets where id=p_source_ticket_id and owner_id=v_owner and status='open' for update;
 if not found then raise exception 'El ticket de origen no está abierto.'; end if;
 select * into v_target from public.fiados_open_tickets where id=p_target_ticket_id and owner_id=v_owner and status='open' for update;
 if not found then raise exception 'El ticket de destino no está abierto.'; end if;
 if v_source.customer_id is distinct from v_target.customer_id then raise exception 'Los dos tickets deben pertenecer al mismo cliente.'; end if;
 if coalesce(cardinality(p_indexes),0)=0 then raise exception 'Selecciona artículos para trasladar.'; end if;
 select count(*) into v_count from jsonb_array_elements(v_source.items);
 if (select count(distinct idx) from unnest(p_indexes) as u(idx))<>cardinality(p_indexes) or exists(select 1 from unnest(p_indexes) as u(idx) where idx<0 or idx>=v_count) then raise exception 'La selección de artículos no es válida.'; end if;
 select jsonb_agg(value order by ordinality) filter(where (ordinality-1)=any(p_indexes)),jsonb_agg(value order by ordinality) filter(where not ((ordinality-1)=any(p_indexes))) into v_moved,v_remaining from jsonb_array_elements(v_source.items) with ordinality e(value,ordinality);
 if v_moved is null then raise exception 'No se encontraron los artículos seleccionados.'; end if;
 update public.fiados_open_tickets set items=coalesce(v_remaining,'[]'::jsonb),updated_at=now() where id=v_source.id and owner_id=v_owner;
 update public.fiados_open_tickets set items=v_target.items||v_moved,updated_at=now() where id=v_target.id and owner_id=v_owner;
end; $$;

revoke all on function public.kolacho_split_ticket(uuid,integer[]) from public,anon;
revoke all on function public.kolacho_merge_tickets(uuid,uuid) from public,anon;
revoke all on function public.kolacho_move_ticket_items(uuid,uuid,integer[]) from public,anon;
grant execute on function public.kolacho_split_ticket(uuid,integer[]) to authenticated;
grant execute on function public.kolacho_merge_tickets(uuid,uuid) to authenticated;
grant execute on function public.kolacho_move_ticket_items(uuid,uuid,integer[]) to authenticated;
