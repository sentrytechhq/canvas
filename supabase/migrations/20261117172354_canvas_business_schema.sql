-- Additive schema transcribed from the preserved 20-table/189-field model.
-- No existing data is deleted. Direct client grants are denied; Express is the gateway.
create schema if not exists canvas_private;
revoke all on schema canvas_private from public,anon,authenticated;
create extension if not exists pg_trgm with schema extensions;
create table public.buyer (
 buyer_id UUID primary key not null references auth.users(id) on delete restrict,
 full_name VARCHAR(100) not null,
 mobile_number VARCHAR(13) not null,
 date_of_birth DATE not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.buyer enable row level security;
revoke all on public.buyer from public,anon,authenticated;
create table public.supplier (
 supplier_id UUID primary key not null references auth.users(id) on delete restrict,
 mobile_number VARCHAR(13) not null,
 date_of_birth DATE not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.supplier enable row level security;
revoke all on public.supplier from public,anon,authenticated;
create table public.business_permit (
 permit_id UUID primary key not null default gen_random_uuid(),
 supplier_id UUID not null references supplier(supplier_id) on delete restrict,
 file_path VARCHAR(255) not null,
 expiry_date DATE not null,
 is_current BOOLEAN not null default true,
 uploaded_at TIMESTAMPTZ not null default now()
);
alter table public.business_permit enable row level security;
revoke all on public.business_permit from public,anon,authenticated;
create table public.terms_acceptance (
 acceptance_id UUID primary key not null default gen_random_uuid(),
 buyer_id UUID references buyer(buyer_id) on delete restrict,
 supplier_id UUID references supplier(supplier_id) on delete restrict,
 document_type VARCHAR(14) not null check (document_type in ('terms','privacy_notice','supplier_terms')),
 version VARCHAR(20) not null,
 accepted_at TIMESTAMPTZ not null default now()
);
alter table public.terms_acceptance enable row level security;
revoke all on public.terms_acceptance from public,anon,authenticated;
create table public.store (
 store_id UUID primary key not null default gen_random_uuid(),
 supplier_id UUID not null references supplier(supplier_id) on delete restrict,
 store_name VARCHAR(80) not null,
 province VARCHAR(100),
 city_municipality VARCHAR(100),
 barangay VARCHAR(100),
 street VARCHAR(255),
 contact_number VARCHAR(13),
 description VARCHAR(500),
 logo_path VARCHAR(255),
 is_published BOOLEAN not null default false,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.store enable row level security;
revoke all on public.store from public,anon,authenticated;
create table public.store_hours (
 hours_id UUID primary key not null default gen_random_uuid(),
 store_id UUID not null references store(store_id) on delete restrict,
 day_of_week VARCHAR(3) not null check (day_of_week in ('mon','tue','wed','thu','fri','sat','sun')),
 is_closed BOOLEAN not null default false,
 opening_time TIME,
 closing_time TIME
);
alter table public.store_hours enable row level security;
revoke all on public.store_hours from public,anon,authenticated;
create table public.delivery_settings (
 settings_id UUID primary key not null default gen_random_uuid(),
 store_id UUID not null references store(store_id) on delete restrict,
 lead_time_days SMALLINT not null,
 offers_delivery BOOLEAN not null,
 offers_pickup BOOLEAN not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.delivery_settings enable row level security;
revoke all on public.delivery_settings from public,anon,authenticated;
create table public.delivery_zone (
 zone_id UUID primary key not null default gen_random_uuid(),
 settings_id UUID not null references delivery_settings(settings_id) on delete restrict,
 zone_name VARCHAR(50) not null,
 service_areas TEXT[] not null,
 delivery_fee NUMERIC(10,2) not null
);
alter table public.delivery_zone enable row level security;
revoke all on public.delivery_zone from public,anon,authenticated;
create table public.product (
 product_id UUID primary key not null default gen_random_uuid(),
 store_id UUID not null references store(store_id) on delete restrict,
 name VARCHAR(150) not null,
 category VARCHAR(50) not null,
 item_type VARCHAR(50) not null,
 specifications JSONB not null,
 sale_unit VARCHAR(30) not null,
 brand VARCHAR(50) not null,
 condition VARCHAR(3) not null default 'new' check (condition in ('new')),
 country_of_origin VARCHAR(56) not null default 'Philippines',
 pieces_per_pack INTEGER not null default 1,
 description VARCHAR(2000) not null,
 image_paths TEXT[] not null,
 price_per_pack NUMERIC(10,2) not null,
 stock INTEGER not null,
 max_deliverable_qty INTEGER not null,
 status VARCHAR(12) not null default 'active' check (status in ('active','inactive','out_of_stock','removed')),
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.product enable row level security;
revoke all on public.product from public,anon,authenticated;
create table public.delivery_address (
 address_id UUID primary key not null default gen_random_uuid(),
 buyer_id UUID not null references buyer(buyer_id) on delete restrict,
 province VARCHAR(100) not null,
 city_municipality VARCHAR(100) not null,
 barangay VARCHAR(100) not null,
 street VARCHAR(255) not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.delivery_address enable row level security;
revoke all on public.delivery_address from public,anon,authenticated;
create table public.cart_item (
 cart_item_id UUID primary key not null default gen_random_uuid(),
 buyer_id UUID not null references buyer(buyer_id) on delete restrict,
 product_id UUID not null references product(product_id) on delete restrict,
 quantity INTEGER not null,
 price_when_added NUMERIC(10,2) not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.cart_item enable row level security;
revoke all on public.cart_item from public,anon,authenticated;
create table public.orders (
 order_id UUID primary key not null default gen_random_uuid(),
 buyer_id UUID not null references buyer(buyer_id) on delete restrict,
 store_id UUID not null references store(store_id) on delete restrict,
 address_id UUID references delivery_address(address_id) on delete restrict,
 checkout_id UUID not null,
 idempotency_key VARCHAR(64) not null,
 order_number VARCHAR(32) not null,
 fulfillment_method VARCHAR(8) not null check (fulfillment_method in ('delivery','pickup')),
 recipient_name VARCHAR(100) not null,
 recipient_mobile VARCHAR(13) not null,
 delivery_address_copy TEXT not null,
 store_name VARCHAR(80) not null,
 lead_time_days SMALLINT not null,
 subtotal NUMERIC(16,2) not null,
 delivery_fee NUMERIC(10,2) not null,
 total_amount NUMERIC(16,2) not null,
 order_status VARCHAR(27) not null default 'awaiting_acceptance' check (order_status in ('awaiting_acceptance','accepted','ready_for_delivery','out_for_delivery','ready_for_pickup','awaiting_buyer_confirmation','completed','cancelled' ,'declined')),
 status_reason VARCHAR(200) not null,
 cancel_reason VARCHAR(18) check (cancel_reason in ('changed_plans','found_cheaper','ordered_by_mistake','other')),
 failure_side VARCHAR(8) not null default 'none' check (failure_side in ('none','supplier','buyer')),
 terms_version VARCHAR(20) not null,
 privacy_notice_version VARCHAR(20) not null,
 placed_at TIMESTAMPTZ not null default now(),
 accepted_at TIMESTAMPTZ,
 declined_at TIMESTAMPTZ,
 cancelled_at TIMESTAMPTZ,
 ready_by_deadline TIMESTAMPTZ,
 ready_at TIMESTAMPTZ,
 out_for_delivery_at TIMESTAMPTZ,
 delivered_at TIMESTAMPTZ,
 completed_at TIMESTAMPTZ,
 completion_type VARCHAR(16) check (completion_type in ('buyer_confirmed','auto_completed')),
 stock_deducted_at TIMESTAMPTZ,
 stock_restored_at TIMESTAMPTZ not null,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.orders enable row level security;
revoke all on public.orders from public,anon,authenticated;
create table public.order_item (
 order_item_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 product_id UUID not null references product(product_id) on delete restrict,
 product_name VARCHAR(150) not null,
 specifications JSONB not null,
 quantity INTEGER not null,
 price_per_pack NUMERIC(10,2) not null,
 line_total NUMERIC(16,2) not null,
 stock_entered INTEGER
);
alter table public.order_item enable row level security;
revoke all on public.order_item from public,anon,authenticated;
create table public.payment (
 payment_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 payment_method VARCHAR(16) not null check (payment_method in ('cash_on_delivery','cash_on_pickup')),
 amount_due NUMERIC(16,2) not null,
 status VARCHAR(6) not null default 'unpaid' check (status in ('unpaid','paid')),
 paid_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ not null default now(),
 updated_at TIMESTAMPTZ not null default now()
);
alter table public.payment enable row level security;
revoke all on public.payment from public,anon,authenticated;
create table public.cash_collection (
 collection_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 cash_received NUMERIC(16,2) not null,
 change_given NUMERIC(16,2) not null,
 collected_at TIMESTAMPTZ not null default now()
);
alter table public.cash_collection enable row level security;
revoke all on public.cash_collection from public,anon,authenticated;
create table public.problem_report (
 report_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 reason VARCHAR(14) not null check (reason in ('wrong_item','missing_item','damaged_item' ,'defective_item','not_received')),
 description TEXT,
 photo_paths TEXT[],
 no_photo_reason VARCHAR(200),
 preferred_remedy VARCHAR(7) check (preferred_remedy in ('replace','refund')),
 status VARCHAR(9) not null default 'submitted' check (status in ('submitted')),
 created_at TIMESTAMPTZ not null default now()
);
alter table public.problem_report enable row level security;
revoke all on public.problem_report from public,anon,authenticated;
create table public.problem_report_item (
 report_item_id UUID primary key not null default gen_random_uuid(),
 report_id UUID not null references problem_report(report_id) on delete restrict,
 order_item_id UUID not null references order_item(order_item_id) on delete restrict
);
alter table public.problem_report_item enable row level security;
revoke all on public.problem_report_item from public,anon,authenticated;
create table public.cancellation_request (
 request_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 reason VARCHAR(18) check (reason in ('changed_plans','found_cheaper','ordered_by_mistake','other')),
 status VARCHAR(13) not null default 'pending' check (status in ('pending','accepted','declined','auto_accepted')),
 requested_at TIMESTAMPTZ not null default now(),
 answered_at TIMESTAMPTZ not null,
 ready_by_remaining INTERVAL not null
);
alter table public.cancellation_request enable row level security;
revoke all on public.cancellation_request from public,anon,authenticated;
create table public.notification (
 notification_id UUID primary key not null default gen_random_uuid(),
 buyer_id UUID references buyer(buyer_id) on delete restrict,
 supplier_id UUID references supplier(supplier_id) on delete restrict,
 order_id UUID references orders(order_id) on delete restrict,
 permit_id UUID references business_permit(permit_id) on delete restrict,
 event_type VARCHAR(32) not null check (event_type in ('order_status','order_note','cancellation_request','cancellation_answer','deadline_reminder','report_submitted','payment_updated','permit_reminder','permit_expired','email_changed')),
 order_status VARCHAR(27),
 message VARCHAR(300) not null,
 event_key VARCHAR(100) not null,
 read_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ not null default now()
);
alter table public.notification enable row level security;
revoke all on public.notification from public,anon,authenticated;
create table public.order_event (
 event_id UUID primary key not null default gen_random_uuid(),
 order_id UUID not null references orders(order_id) on delete restrict,
 event_type VARCHAR(40) not null check (event_type in ('placed','status_changed','delivery_failed','pickup_payment_short','delivery_refused','cash_collected','cancellation_requested','cancellation_answered','stock_restored','problem_reported','order_note','failure_counted')),
 actor_id UUID references auth.users(id) on delete restrict,
 actor_role VARCHAR(8) not null check (actor_role in ('buyer','supplier','system')),
 from_status VARCHAR(27),
 to_status VARCHAR(27),
 attempt_number SMALLINT,
 reason_code VARCHAR(40),
 failure_side VARCHAR(8) not null default 'none',
 details TEXT,
 occurred_at TIMESTAMPTZ not null default now(),
 event_key VARCHAR(100) not null
);
alter table public.order_event enable row level security;
revoke all on public.order_event from public,anon,authenticated;
alter table public.buyer add check (length(full_name) between 2 and 100);
alter table public.buyer add check (mobile_number ~ '^\+639[0-9]{9}$');
alter table public.supplier add check (mobile_number ~ '^\+639[0-9]{9}$');
alter table public.store add unique(supplier_id);
alter table public.store add check(length(store_name) between 3 and 80);
alter table public.store_hours add unique(store_id,day_of_week);
alter table public.store_hours add check(is_closed or (opening_time is not null and closing_time is not null and closing_time > opening_time));
alter table public.delivery_settings add unique(store_id);
alter table public.delivery_settings add check(lead_time_days between 0 and 14);
alter table public.delivery_settings add check(offers_delivery or offers_pickup);
alter table public.delivery_zone add check(cardinality(service_areas)>0);
alter table public.delivery_zone add check(delivery_fee between 0 and 10000);
alter table public.delivery_zone add check(length(zone_name) between 2 and 50);
alter table public.product add check(stock between 0 and 100000);
alter table public.product add check(price_per_pack>0 and price_per_pack<=1000000);
alter table public.product add check(pieces_per_pack between 1 and 10000);
alter table public.product add check(max_deliverable_qty between 0 and 100000);
alter table public.product add check(cardinality(image_paths) between 1 and 9);
alter table public.product add check(length(description) between 10 and 2000);
alter table public.terms_acceptance add check(num_nonnulls(buyer_id,supplier_id)=1);
alter table public.terms_acceptance add check(document_type<>'supplier_terms' or supplier_id is not null);
alter table public.cart_item add unique(buyer_id,product_id);
alter table public.cart_item add check(quantity>=1);
alter table public.cart_item add check(price_when_added>0);
alter table public.orders add unique(order_number);
alter table public.orders add unique(buyer_id,idempotency_key,store_id);
alter table public.orders add check(subtotal>0 and delivery_fee between 0 and 10000 and total_amount=subtotal+delivery_fee);
alter table public.orders add check(fulfillment_method='delivery' or delivery_fee=0);
alter table public.orders add check(fulfillment_method='pickup' or delivery_address_copy is not null);
alter table public.orders add check(lead_time_days between 0 and 14);
alter table public.orders add check(order_status not in ('cancelled','declined') or nullif(trim(status_reason),'') is not null);
alter table public.orders add check(stock_restored_at is null or stock_deducted_at is not null);
alter table public.orders add check(order_status<>'completed' or (completed_at is not null and completion_type is not null));
alter table public.order_item add check(quantity>=1);
alter table public.order_item add check(line_total=quantity*price_per_pack);
alter table public.order_item add check(price_per_pack>0 and price_per_pack<=1000000);
alter table public.order_item add check(stock_entered is null or (stock_entered>=0 and stock_entered<quantity));
alter table public.payment add unique(order_id);
alter table public.payment add check(amount_due>0);
alter table public.payment add check((status='paid')=(paid_at is not null));
alter table public.cash_collection add unique(order_id);
alter table public.cash_collection add check(cash_received>0 and change_given>=0 and change_given<=cash_received);
alter table public.problem_report add check(coalesce(cardinality(photo_paths),0)<=3);
alter table public.problem_report add check(reason not in ('wrong_item','damaged_item','defective_item') or coalesce(cardinality(photo_paths),0)>0 or nullif(trim(no_photo_reason),'') is not null);
alter table public.problem_report add check(description is null or length(description)<=1000);
alter table public.problem_report_item add unique(report_id,order_item_id);
alter table public.cancellation_request add unique(order_id);
alter table public.cancellation_request add check(ready_by_remaining>=interval '0');
alter table public.cancellation_request add check(status='pending' or answered_at is not null);
alter table public.notification add check(num_nonnulls(buyer_id,supplier_id)=1);
alter table public.notification add unique(event_key);
alter table public.order_event add unique(order_id,event_key);
alter table public.order_event add check((actor_role='system' and actor_id is null) or (actor_role in ('buyer','supplier') and actor_id is not null));
alter table public.order_event add check(attempt_number is null or (event_type='delivery_failed' and attempt_number in (1,2)));
create unique index store_name_normalized on public.store(lower(store_name));
create unique index current_permit_per_supplier on public.business_permit(supplier_id) where is_current;
create unique index terms_buyer_version on public.terms_acceptance(buyer_id,document_type,version) where buyer_id is not null;
create unique index terms_supplier_version on public.terms_acceptance(supplier_id,document_type,version) where supplier_id is not null;
create unique index zone_name_normalized on public.delivery_zone(settings_id,lower(zone_name));
create unique index delivery_attempt_once on public.order_event(order_id,attempt_number) where event_type='delivery_failed';
create index product_name_trigram on public.product using gin(name extensions.gin_trgm_ops);
create index order_buyer_status on public.orders(buyer_id,order_status,placed_at);
create index order_store_status on public.orders(store_id,order_status,placed_at);
create index order_deadlines on public.orders(ready_by_deadline) where order_status='accepted';
create index order_events_history on public.order_event(order_id,occurred_at,event_id);
create index notifications_recipient on public.notification(buyer_id,supplier_id,created_at);
create table canvas_private.identity_registry(user_id uuid primary key references auth.users(id), role text not null check(role in ('buyer','supplier')),mobile text not null unique);
create function canvas_private.register_identity() returns trigger language plpgsql set search_path='' as $$ begin
 insert into canvas_private.identity_registry(user_id,role,mobile) values(case when TG_TABLE_NAME='buyer' then new.buyer_id else new.supplier_id end,TG_TABLE_NAME,new.mobile_number);
 return new; end $$;
create trigger buyer_identity before insert on public.buyer for each row execute function canvas_private.register_identity();
create trigger supplier_identity before insert on public.supplier for each row execute function canvas_private.register_identity();
create function canvas_private.update_identity_mobile() returns trigger language plpgsql set search_path='' as $$ begin
 update canvas_private.identity_registry set mobile=new.mobile_number where user_id=case when TG_TABLE_NAME='buyer' then new.buyer_id else new.supplier_id end; return new; end $$;
create trigger buyer_mobile before update of mobile_number on public.buyer for each row execute function canvas_private.update_identity_mobile();
create trigger supplier_mobile before update of mobile_number on public.supplier for each row execute function canvas_private.update_identity_mobile();
create function canvas_private.touch_updated() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=clock_timestamp(); return new; end $$;
create trigger touch_updated before update on public.buyer for each row execute function canvas_private.touch_updated();
create index buyer_buyer_id_lookup on public.buyer(buyer_id);
create trigger touch_updated before update on public.supplier for each row execute function canvas_private.touch_updated();
create index supplier_supplier_id_lookup on public.supplier(supplier_id);
create index business_permit_supplier_id_lookup on public.business_permit(supplier_id);
create index terms_acceptance_buyer_id_lookup on public.terms_acceptance(buyer_id);
create index terms_acceptance_supplier_id_lookup on public.terms_acceptance(supplier_id);
create trigger touch_updated before update on public.store for each row execute function canvas_private.touch_updated();
create index store_supplier_id_lookup on public.store(supplier_id);
create index store_hours_store_id_lookup on public.store_hours(store_id);
create trigger touch_updated before update on public.delivery_settings for each row execute function canvas_private.touch_updated();
create index delivery_settings_store_id_lookup on public.delivery_settings(store_id);
create index delivery_zone_settings_id_lookup on public.delivery_zone(settings_id);
create trigger touch_updated before update on public.product for each row execute function canvas_private.touch_updated();
create index product_store_id_lookup on public.product(store_id);
create trigger touch_updated before update on public.delivery_address for each row execute function canvas_private.touch_updated();
create index delivery_address_buyer_id_lookup on public.delivery_address(buyer_id);
create trigger touch_updated before update on public.cart_item for each row execute function canvas_private.touch_updated();
create index cart_item_buyer_id_lookup on public.cart_item(buyer_id);
create index cart_item_product_id_lookup on public.cart_item(product_id);
create trigger touch_updated before update on public.orders for each row execute function canvas_private.touch_updated();
create index orders_buyer_id_lookup on public.orders(buyer_id);
create index orders_store_id_lookup on public.orders(store_id);
create index orders_address_id_lookup on public.orders(address_id);
create index order_item_order_id_lookup on public.order_item(order_id);
create index order_item_product_id_lookup on public.order_item(product_id);
create trigger touch_updated before update on public.payment for each row execute function canvas_private.touch_updated();
create index payment_order_id_lookup on public.payment(order_id);
create index cash_collection_order_id_lookup on public.cash_collection(order_id);
create index problem_report_order_id_lookup on public.problem_report(order_id);
create index problem_report_item_report_id_lookup on public.problem_report_item(report_id);
create index problem_report_item_order_item_id_lookup on public.problem_report_item(order_item_id);
create index cancellation_request_order_id_lookup on public.cancellation_request(order_id);
create index notification_buyer_id_lookup on public.notification(buyer_id);
create index notification_supplier_id_lookup on public.notification(supplier_id);
create index notification_order_id_lookup on public.notification(order_id);
create index notification_permit_id_lookup on public.notification(permit_id);
create index order_event_order_id_lookup on public.order_event(order_id);
create index order_event_actor_id_lookup on public.order_event(actor_id);
revoke all on all functions in schema canvas_private from public,anon,authenticated;
alter table canvas_private.identity_registry enable row level security;
revoke all on all tables in schema canvas_private from public,anon,authenticated;
