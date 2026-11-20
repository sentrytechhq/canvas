-- Mirrors the migration applied to canvas-dev; existing stores keep no banner.
alter table public.store add column if not exists banner_path varchar(255);
alter table canvas_private.uploads drop constraint uploads_kind_check;
alter table canvas_private.uploads add constraint uploads_kind_check
  check(kind in ('permit','report','product','logo','banner'));
