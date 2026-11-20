-- Correct conditional nullability: prose containing "IS NOT NULL" is not NOT NULL.
-- Existing migration history remains intact; no rows or files are removed.
alter table public.orders alter column delivery_address_copy drop not null;
alter table public.orders alter column status_reason drop not null;
alter table public.orders alter column stock_restored_at drop not null;
alter table public.cancellation_request alter column answered_at drop not null;
revoke execute on function public.rls_auto_enable() from public,anon,authenticated;
alter table public.delivery_address add column archived_at timestamptz;
alter table public.cart_item add column removed_at timestamptz;
create table canvas_private.locations (
 dataset_version text not null, province text not null, city_municipality text not null, barangay text not null,
 primary key(dataset_version,province,city_municipality,barangay)
);
create table canvas_private.catalog_rules (
 dataset_version text not null, category text not null, item_type text not null,
 required_specs text[] not null, allowed_specs text[] not null, sale_units text[] not null,
 primary key(dataset_version,category,item_type), check(required_specs <@ allowed_specs)
);
create table canvas_private.search_synonyms (
 dataset_version text not null, term text not null, synonyms text[] not null, primary key(dataset_version,term)
);
create table canvas_private.uploads (
 upload_id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id),
 kind text not null check(kind in ('permit','report','product','logo')),
 bucket text not null, path text not null unique, mime text not null, bytes integer not null check(bytes>0),
 created_at timestamptz not null default now()
);
do $$ declare t text; begin foreach t in array array['locations','catalog_rules','search_synonyms','uploads'] loop
 execute format('alter table canvas_private.%I enable row level security',t);
 execute format('revoke all on canvas_private.%I from public,anon,authenticated',t);
end loop; end $$;
create index verified_session_user on canvas_private.verified_sessions(user_id);
create index challenges_user_time on canvas_private.email_challenges(user_id,issued_at);
create index uploads_owner on canvas_private.uploads(owner_id,kind);
create index permit_expiry on public.business_permit(expiry_date) where is_current;
