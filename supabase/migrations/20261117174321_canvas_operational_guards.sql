-- Additive support for logical removal, staged permits and single-use account changes.
alter table public.delivery_zone add column is_active boolean not null default true;
create table canvas_private.registration_attempts (
 attempt_id uuid primary key default gen_random_uuid(), capability_hash text not null,
 acceptances jsonb not null, file_path text, mime text, bytes integer, expires_at timestamptz not null,
 claimed_by uuid references auth.users(id), created_at timestamptz not null default now()
);
alter table canvas_private.email_challenges add column context jsonb;
create table canvas_private.account_capabilities (
 capability_hash text primary key, user_id uuid not null references auth.users(id),
 purpose text not null check(purpose in ('recovery','password_change','email_change')),
 context jsonb,expires_at timestamptz not null,claimed_at timestamptz,consumed_at timestamptz
);
do $$ declare t text; begin foreach t in array array['registration_attempts','account_capabilities'] loop
 execute format('alter table canvas_private.%I enable row level security',t);
 execute format('revoke all on canvas_private.%I from public,anon,authenticated',t);
end loop; end $$;
-- Explicit immutable transaction snapshots and append-only histories.
create function canvas_private.immutable_order_line() returns trigger language plpgsql set search_path='' as $$ begin
 if (new.order_id,new.product_id,new.product_name,new.specifications,new.quantity,new.price_per_pack,new.line_total)
 is distinct from (old.order_id,old.product_id,old.product_name,old.specifications,old.quantity,old.price_per_pack,old.line_total) then
 raise exception 'Placed order line is immutable' using errcode='23514'; end if;return new;end $$;
create trigger immutable_order_line before update on public.order_item for each row execute function canvas_private.immutable_order_line();
create function canvas_private.immutable_history() returns trigger language plpgsql set search_path='' as $$ begin
 raise exception 'History is append-only' using errcode='23514';end $$;
create trigger order_event_append_only before update or delete on public.order_event for each row execute function canvas_private.immutable_history();
create trigger acceptance_append_only before update or delete on public.terms_acceptance for each row execute function canvas_private.immutable_history();
create trigger audit_append_only before update or delete on canvas_private.audit_events for each row execute function canvas_private.immutable_history();
revoke all on all functions in schema canvas_private from public,anon,authenticated;
