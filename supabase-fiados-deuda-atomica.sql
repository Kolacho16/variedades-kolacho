-- KOLACHO POS · Registro atómico de deuda desde la ficha del cliente
-- Ejecutar una sola vez en Supabase > SQL Editor.
-- Crea la venta, sus artículos, el movimiento de cartera y descuenta inventario
-- dentro de una sola transacción. Si algo falla, no guarda ninguna parte.

create or replace function public.kolacho_register_customer_debt(
  p_customer_id uuid,
  p_movement_date date,
  p_items jsonb
)
returns table(sale_id uuid, receipt_number bigint, sale_total numeric)
language plpgsql
set search_path = public
as $$
declare
  v_owner uuid := auth.uid();
  v_customer public.fiados_customers%rowtype;
  v_sale public.fiados_sales%rowtype;
  v_product public.fiados_products%rowtype;
  v_item jsonb;
  v_ref text;
  v_name text;
  v_qty numeric(12,3);
  v_price numeric(12,2);
  v_total numeric(12,2) := 0;
begin
  if v_owner is null then raise exception 'Debes iniciar sesión.'; end if;

  select * into v_customer from public.fiados_customers
  where id = p_customer_id and owner_id = v_owner for update;
  if not found then raise exception 'El cliente no existe o no pertenece a esta cuenta.'; end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0 then
    raise exception 'Agrega al menos un artículo.';
  end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_ref := nullif(v_item->>'ref','');
    v_name := nullif(trim(v_item->>'name'),'');
    v_qty := (v_item->>'qty')::numeric;
    v_price := (v_item->>'price')::numeric;
    if v_ref is null or v_name is null or v_qty is null or v_price is null or v_qty <= 0 or v_price <= 0 then
      raise exception 'Hay un artículo con datos no válidos.';
    end if;
    if v_qty > 100000 then raise exception 'La cantidad supera el límite permitido.'; end if;
    v_total := v_total + (v_qty * v_price);
  end loop;

  if v_total <= 0 then raise exception 'El total de la deuda debe ser mayor que cero.'; end if;

  insert into public.fiados_sales
    (owner_id, customer_id, sale_type, payment_method, total, notes, created_by)
  values
    (v_owner, p_customer_id, 'fiado', null, v_total,
     'Compra fiada desde ficha del cliente · ' || coalesce(p_movement_date,current_date), v_owner)
  returning * into v_sale;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_ref := nullif(v_item->>'ref','');
    v_name := nullif(trim(v_item->>'name'),'');
    v_qty := (v_item->>'qty')::numeric;
    v_price := (v_item->>'price')::numeric;

    insert into public.fiados_sale_items
      (owner_id, sale_id, product_ref, product_name, quantity, unit_price, line_total)
    values
      (v_owner, v_sale.id, v_ref, v_name, v_qty, v_price, v_qty * v_price);

    select * into v_product from public.fiados_products
    where owner_id = v_owner and product_ref = v_ref for update;
    if not found then
      raise exception 'No hay inventario registrado para %. Registra sus existencias antes de fiarlo.', v_name;
    end if;
    if found then
      if v_product.stock < v_qty then
        raise exception 'Existencias insuficientes para %. Disponibles: %.', v_product.name, v_product.stock;
      end if;
      update public.fiados_products set stock = stock - v_qty, updated_at = now()
      where id = v_product.id and owner_id = v_owner;
    end if;
  end loop;

  insert into public.fiados_movements
    (owner_id, customer_id, kind, description, amount, movement_date)
  values
    (v_owner, p_customer_id, 'fiado', 'Venta #' || v_sale.receipt_number,
     v_total, coalesce(p_movement_date,current_date));

  return query select v_sale.id, v_sale.receipt_number, v_total;
end;
$$;

revoke all on function public.kolacho_register_customer_debt(uuid,date,jsonb) from public, anon;
grant execute on function public.kolacho_register_customer_debt(uuid,date,jsonb) to authenticated;
