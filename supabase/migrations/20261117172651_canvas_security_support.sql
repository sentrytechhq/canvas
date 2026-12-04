-- Server-only support records. No user data is removed.
create table canvas_private.verified_sessions (
 session_id uuid primary key, user_id uuid not null references auth.users(id),
 verified_at timestamptz, revoked_at timestamptz, created_at timestamptz not null default clock_timestamp(),
 last_activity_at timestamptz not null default clock_timestamp(), absolute_expires_at timestamptz not null
);
create index verified_sessions_user on canvas_private.verified_sessions(user_id);
create table canvas_private.email_challenges (
 challenge_id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id),
 session_id uuid references canvas_private.verified_sessions(session_id),purpose text not null check(purpose in ('registration','login','recovery','email_change','password_change')),
 digest text not null, expires_at timestamptz not null, issued_at timestamptz not null default clock_timestamp(),
 attempts integer not null default 0 check(attempts between 0 and 5), consumed_at timestamptz, invalidated_at timestamptz,
 cooldown_until timestamptz, delivered_at timestamptz
);
create index email_challenges_budget on canvas_private.email_challenges(user_id,issued_at);
create table canvas_private.rate_limits (
 bucket_key text primary key, count integer not null check(count>=0), resets_at timestamptz not null
);
create table canvas_private.request_idempotency (
 user_id uuid not null references auth.users(id), operation text not null,key text not null,
 payload_hash text not null, result jsonb, created_at timestamptz not null default clock_timestamp(),
 primary key(user_id,operation,key)
);
create table canvas_private.inventory_movements (
 movement_id uuid primary key default gen_random_uuid(), product_id uuid not null references public.product(product_id),
 order_id uuid references public.orders(order_id), quantity integer not null check(quantity<>0),
 kind text not null check(kind in ('deduct','restore','adjust')), created_at timestamptz not null default clock_timestamp()
);
create unique index inventory_once on canvas_private.inventory_movements(order_id,product_id,kind) where kind in ('deduct','restore');
create table canvas_private.audit_head (id boolean primary key default true check(id), sequence bigint not null default 0,hash text not null);
insert into canvas_private.audit_head(id,hash) values(true,repeat('0',64));
create table canvas_private.audit_events (
 sequence bigint primary key,previous_hash text not null,hash text not null,payload text not null,
 created_at timestamptz not null default clock_timestamp()
);
create table canvas_private.delivery_outbox (
 outbox_id uuid primary key default gen_random_uuid(),event_key text not null unique,
 kind text not null, payload jsonb not null, attempts integer not null default 0,
 available_at timestamptz not null default clock_timestamp(),delivered_at timestamptz
);
-- Challenge digests are persistent; raw codes are never stored in the outbox.
create function canvas_private.same_report_order() returns trigger language plpgsql set search_path='' as $$
begin
 if not exists(select 1 from public.problem_report r join public.order_item i on i.order_id=r.order_id where r.report_id=new.report_id and i.order_item_id=new.order_item_id) then
 raise exception 'Report item belongs to a different order' using errcode='23514'; end if; return new;
end $$;
create trigger report_item_same_order before insert or update on public.problem_report_item for each row execute function canvas_private.same_report_order();
create function canvas_private.validate_payment() returns trigger language plpgsql set search_path='' as $$
declare o public.orders;
begin select * into strict o from public.orders where order_id=new.order_id;
 if new.amount_due<>o.total_amount or new.payment_method<>(case when o.fulfillment_method='delivery' then 'cash_on_delivery' else 'cash_on_pickup' end) then
 raise exception 'Payment differs from placed order' using errcode='23514'; end if;return new;end $$;
create trigger payment_order_contract before insert or update on public.payment for each row execute function canvas_private.validate_payment();
create function canvas_private.validate_cash() returns trigger language plpgsql set search_path='' as $$
begin if not exists(select 1 from public.payment p where p.order_id=new.order_id and new.cash_received-new.change_given=p.amount_due) then
 raise exception 'Cash does not match amount due' using errcode='23514';end if;return new;end $$;
create trigger cash_order_contract before insert on public.cash_collection for each row execute function canvas_private.validate_cash();
do $$ declare t record;begin for t in select tablename from pg_tables where schemaname='canvas_private' loop
 execute format('alter table canvas_private.%I enable row level security',t.tablename);
 execute format('revoke all on canvas_private.%I from public,anon,authenticated',t.tablename);
end loop;end $$;
revoke all on all functions in schema canvas_private from public,anon,authenticated;
