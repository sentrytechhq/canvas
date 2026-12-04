alter table canvas_private.catalog_rules add column field_rules jsonb not null default '{}';
create function canvas_private.supplier_agreements(id uuid,t text,p text,s text) returns boolean
language sql stable set search_path='' as $$ select t is not null and p is not null and s is not null
 and exists(select 1 from public.terms_acceptance where supplier_id=id and document_type='terms' and version=t)
 and exists(select 1 from public.terms_acceptance where supplier_id=id and document_type='privacy_notice' and version=p)
 and exists(select 1 from public.terms_acceptance where supplier_id=id and document_type='supplier_terms' and version=s) $$;
create function canvas_private.immutable_order_snapshot() returns trigger language plpgsql set search_path='' as $$ begin
 if (new.buyer_id,new.store_id,new.address_id,new.checkout_id,new.idempotency_key,new.order_number,new.fulfillment_method,new.recipient_name,new.recipient_mobile,new.delivery_address_copy,new.store_name,new.lead_time_days,new.subtotal,new.delivery_fee,new.total_amount,new.terms_version,new.privacy_notice_version,new.placed_at)
 is distinct from (old.buyer_id,old.store_id,old.address_id,old.checkout_id,old.idempotency_key,old.order_number,old.fulfillment_method,old.recipient_name,old.recipient_mobile,old.delivery_address_copy,old.store_name,old.lead_time_days,old.subtotal,old.delivery_fee,old.total_amount,old.terms_version,old.privacy_notice_version,old.placed_at) then
 raise exception 'Placed order snapshot is immutable' using errcode='23514';end if;return new;end $$;
create trigger immutable_order_snapshot before update on public.orders for each row execute function canvas_private.immutable_order_snapshot();
create function canvas_private.order_integrity() returns trigger language plpgsql set search_path='' as $$
declare id uuid;o public.orders;p public.payment;subtotal numeric;cash integer;
begin id=new.order_id;select * into strict o from public.orders where order_id=id;
 select * into p from public.payment where order_id=id;select sum(line_total) into subtotal from public.order_item where order_id=id;
 select count(*) into cash from public.cash_collection where order_id=id;
 if p.payment_id is null or subtotal is null or subtotal<>o.subtotal or p.amount_due<>o.total_amount
 or (p.status='paid')<>(cash=1) or (p.status='paid')<>(o.delivered_at is not null)
 or (o.order_status in ('awaiting_buyer_confirmation','completed') and p.status<>'paid') then
 raise exception 'Order, lines, cash and payment are inconsistent' using errcode='23514';end if;return null;
end $$;
create constraint trigger order_integrity after insert or update on public.orders deferrable initially deferred for each row execute function canvas_private.order_integrity();
create constraint trigger line_integrity after insert or update on public.order_item deferrable initially deferred for each row execute function canvas_private.order_integrity();
create constraint trigger payment_integrity after insert or update on public.payment deferrable initially deferred for each row execute function canvas_private.order_integrity();
create constraint trigger cash_integrity after insert on public.cash_collection deferrable initially deferred for each row execute function canvas_private.order_integrity();
create index product_text_search on public.product using gin(to_tsvector('simple',name||' '||brand||' '||category||' '||description));
create index product_specification_search on public.product using gin(specifications);
revoke all on all functions in schema canvas_private from public,anon,authenticated;
