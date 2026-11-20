-- Trigger records differ by table; extract the matching key without referencing absent fields.
create or replace function canvas_private.register_identity() returns trigger language plpgsql set search_path='' as $$ begin
 insert into canvas_private.identity_registry(user_id,role,mobile)
 values((to_jsonb(new)->>(TG_TABLE_NAME||'_id'))::uuid,TG_TABLE_NAME,new.mobile_number);
 return new; end $$;
create or replace function canvas_private.update_identity_mobile() returns trigger language plpgsql set search_path='' as $$ begin
 update canvas_private.identity_registry set mobile=new.mobile_number
 where user_id=(to_jsonb(new)->>(TG_TABLE_NAME||'_id'))::uuid; return new; end $$;
revoke all on all functions in schema canvas_private from public,anon,authenticated;
