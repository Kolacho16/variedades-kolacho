-- KOLACHO · Retiro definitivo del sistema anterior de fiados y tickets
-- ADVERTENCIA: ejecutar solo si se desea borrar permanentemente clientes,
-- deudas, abonos, ventas y tickets guardados por el sistema anterior.
begin;

drop function if exists public.kolacho_register_customer_debt(uuid,date,jsonb);
drop function if exists public.kolacho_checkout_ticket(uuid,text,text,numeric);
drop function if exists public.kolacho_split_ticket(uuid,integer[]);
drop function if exists public.kolacho_merge_tickets(uuid,uuid);
drop function if exists public.kolacho_move_ticket_items(uuid,uuid,integer[]);

drop table if exists
  public.fiados_open_tickets,
  public.fiados_sale_items,
  public.fiados_sales,
  public.fiados_movements,
  public.fiados_products,
  public.fiados_customers
cascade;

commit;
