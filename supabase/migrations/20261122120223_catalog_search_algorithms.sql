-- SEA-01/02. Derived, server-only search records. Original product data is retained.
create table canvas_private.product_search_documents (
  product_id uuid primary key references public.product(product_id) on delete cascade,
  search_text text not null,
  document tsvector generated always as (to_tsvector('simple'::regconfig, search_text)) stored
);
create index product_search_document_gin on canvas_private.product_search_documents using gin(document);
create index product_search_text_trigram on canvas_private.product_search_documents using gin(search_text extensions.gin_trgm_ops);

create table canvas_private.product_search_terms (
  product_id uuid not null references public.product(product_id) on delete cascade,
  term text not null check(length(term) between 1 and 100),
  primary key(term, product_id)
);
create index product_search_terms_trigram on canvas_private.product_search_terms using gin(term extensions.gin_trgm_ops);
create index product_search_terms_product on canvas_private.product_search_terms(product_id);
create index product_search_category_price on public.product(category, price_per_pack, product_id);
create index product_search_price on public.product(price_per_pack, product_id);
create index product_search_name_lower_trigram on public.product using gin(lower(name) extensions.gin_trgm_ops);

alter table canvas_private.product_search_documents enable row level security;
alter table canvas_private.product_search_terms enable row level security;
revoke all on canvas_private.product_search_documents, canvas_private.product_search_terms from public, anon, authenticated;

create function canvas_private.refresh_product_search(target_id uuid)
returns void language plpgsql security invoker set search_path = pg_catalog, public, canvas_private as $$
declare content text;
begin
  select lower(normalize(
    p.name || ' ' || p.brand || ' ' || p.category || ' ' || p.description || ' ' ||
    p.specifications::text || ' ' || s.store_name, NFKC))
  into content from public.product p join public.store s using(store_id)
  where p.product_id=target_id;
  if content is null then return; end if;
  insert into canvas_private.product_search_documents(product_id, search_text)
    values(target_id, content)
    on conflict(product_id) do update set search_text=excluded.search_text;
  delete from canvas_private.product_search_terms where product_id=target_id;
  insert into canvas_private.product_search_terms(product_id, term)
    select target_id, word from (
      select distinct regexp_split_to_table(content, '[^[:alnum:]]+') as word
    ) vocabulary where length(word) between 1 and 100;
end;
$$;

create function canvas_private.product_search_changed()
returns trigger language plpgsql security invoker set search_path = pg_catalog, public, canvas_private as $$
begin
  -- Serialize derived records with store renames.
  perform pg_advisory_xact_lock(hashtextextended('catalog-search:' || new.store_id::text, 0));
  perform canvas_private.refresh_product_search(new.product_id);
  return new;
end;
$$;
create trigger product_search_changed after insert or update of
  name, brand, category, description, specifications, store_id on public.product
  for each row execute function canvas_private.product_search_changed();

create function canvas_private.store_search_changed()
returns trigger language plpgsql security invoker set search_path = pg_catalog, public, canvas_private as $$
declare target_id uuid;
begin
  perform pg_advisory_xact_lock(hashtextextended('catalog-search:' || new.store_id::text, 0));
  for target_id in select product_id from public.product where store_id=new.store_id loop
    perform canvas_private.refresh_product_search(target_id);
  end loop;
  return new;
end;
$$;
create trigger store_search_changed after update of store_name on public.store
  for each row when(old.store_name is distinct from new.store_name)
  execute function canvas_private.store_search_changed();

revoke all on function canvas_private.refresh_product_search(uuid),
  canvas_private.product_search_changed(), canvas_private.store_search_changed()
  from public, anon, authenticated;

do $$ declare target_id uuid; begin
  for target_id in select product_id from public.product loop
    perform canvas_private.refresh_product_search(target_id);
  end loop;
end $$;

analyze canvas_private.product_search_documents;
analyze canvas_private.product_search_terms;
analyze public.product;
