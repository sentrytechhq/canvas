# Search accuracy rollback

Stop the local API. From the Canvas root, run `node .search-accuracy-rollback/restore.cjs`. It restores the saved starting files for this round, so review later edits first.

Apply `database.sql` to the same Canvas development database, then rebuild and restart the API and reload Expo Go. This reverses only the new spelling-prefix index and its migration entry. The original search documents, vocabulary, synonyms, products and orders remain in place.
