create table canvas_private.cart_fulfillment (
 buyer_id uuid not null references public.buyer(buyer_id),store_id uuid not null references public.store(store_id),
 method text not null check(method in ('delivery','pickup')),address_id uuid references public.delivery_address(address_id),
 primary key(buyer_id,store_id)
);
create table canvas_private.specification_values (
 value_id uuid primary key default gen_random_uuid(),supplier_id uuid not null references public.supplier(supplier_id),
 dataset_version text not null,category text not null,item_type text not null,spec_key text not null,value text not null,
 unique(dataset_version,category,item_type,spec_key,value)
);
alter table canvas_private.cart_fulfillment enable row level security;
alter table canvas_private.specification_values enable row level security;
revoke all on canvas_private.cart_fulfillment,canvas_private.specification_values from public,anon,authenticated;
