-- Cover remaining support-table foreign keys without removing any existing index.
create index account_capabilities_user_lookup on canvas_private.account_capabilities(user_id);
create index cart_fulfillment_address_lookup on canvas_private.cart_fulfillment(address_id);
create index cart_fulfillment_store_lookup on canvas_private.cart_fulfillment(store_id);
create index email_challenges_session_lookup on canvas_private.email_challenges(session_id);
create index inventory_movements_product_lookup on canvas_private.inventory_movements(product_id);
create index registration_attempts_owner_lookup on canvas_private.registration_attempts(claimed_by);
create index specification_values_supplier_lookup on canvas_private.specification_values(supplier_id);
