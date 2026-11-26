-- Stop the local API and restore its source before removing the derived search schema.
begin;
drop trigger if exists product_search_changed on public.product;
drop trigger if exists store_search_changed on public.store;
drop function if exists canvas_private.product_search_changed();
drop function if exists canvas_private.store_search_changed();
drop function if exists canvas_private.refresh_product_search(uuid);
drop table if exists canvas_private.product_search_terms;
drop table if exists canvas_private.product_search_documents;
drop index if exists public.product_search_category_price;
drop index if exists public.product_search_price;
drop index if exists public.product_search_name_lower_trigram;
delete from supabase_migrations.schema_migrations
  where version='20261122120223' and name='catalog_search_algorithms';
commit;
