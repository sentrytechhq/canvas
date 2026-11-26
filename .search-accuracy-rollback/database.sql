begin;
drop index if exists canvas_private.product_search_terms_prefix;
delete from supabase_migrations.schema_migrations
where version='20261122123958' and name='search_spelling_prefix';
commit;
