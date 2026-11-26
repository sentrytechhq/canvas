# Search rollback

A later accuracy update has its own snapshot in .search-accuracy-rollback. Restore that round first when reverting all search work, then follow the steps below. This keeps source imports and migration history consistent.

Stop the local API. From the Canvas root, run `node .search-algorithms-rollback/restore.cjs` to restore the saved starting files. Review later edits before running it, because it replaces the listed files with their saved versions.

Apply `database.sql` to the same Canvas development database. It removes only the derived search tables, their synchronization functions and triggers, the newly added indexes, and this migration's history entry. Existing products, stores, orders, and synonym datasets are retained.

Run `npm.cmd run build` from `api`, restart the local API, and reload Expo Go. The mobile API address is outside the saved file set and keeps the address selected by the user.
