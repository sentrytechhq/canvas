# Canvas search verification

## Accuracy follow-up — sea-v3

The phone searches cemt and caemnt exposed a gap in the original one-edit rule for short words. The earlier fourteen tests covered cemnt and ceemnt and did not establish support for those two-error inputs.

The API now admits strong two-edit candidates, supported by an additional prefix index. Two-edit candidates share the first letter and have an edit-distance ratio at most 0.34 relative to the longer word. Exact known terms, numbers, short tokens and equally plausible alternatives retain their protections.

Long-name fuzzy matching requires all nonnumeric query terms, preventing a near-name match from dropping another requested word. Filter tests explicitly exercise category, store and exact price bounds during correction.

Field-normalized TF-IDF/cosine ranking gives names weight 4, brand/category/item type/specifications weight 2, and description/store weight 1. A repeated phrase in a description cannot acquire unlimited influence. A rollback-only integration fixture verifies that an actual White Paint listing ranks ahead of a Brush whose description repeats white paint.

The public health response includes searchVersion=sea-v3, which was confirmed on the running local API. This identifies the actual backend revision independently of the mobile bundle. The phone's correction-button interaction still requires device acceptance.

The seventeen approved synonym mappings remain active. A possible vocabulary addition for review is puti → white, useful with the existing white paint products. Supporting the full phrase pinturang puti may also warrant an explicit pinturang → paint mapping. These proposed vocabulary additions have not been activated.

This round's source snapshot and database reversal are in .search-accuracy-rollback. The additional migration is 20261122123958_search_spelling_prefix.sql.

The final suite passed 219 tests, including all seventeen live search checks, with ten unrelated opt-in checks skipped. These checks include both exact phone inputs, combined filter restrictions, the new prefix index and weighted ranking through the full API with rollback-only comparison products. API build, API/mobile type checks and mobile lint completed successfully. Lint retains the existing twenty-one warnings and zero errors. Source restoration was verified in an isolated copy. Database rollback was verified transactionally and left the active index and all 100 products in place.

In the expanded run, cemt and caemnt each returned three cement matches. The complete database search plan executed in approximately 2 ms. Focused index checks varied up to approximately 10 ms, while full requests from this PC took approximately 0.6–1.0 seconds including hosted-database network calls.

Implemented SEA-01 through SEA-04 against the Canvas development catalog on 22 November 2026. Mobile configuration uses the local API. The connected Supabase development database holds the derived search records and indexes. Railway code deployment remains subject to release approval.

## Acceptance

The opt-in suite `api/tests/catalog-search.live.test.ts` verifies fourteen behaviors through the normal catalog route alias, a controlled authentication double, and the real database.

| Check | Verified behavior |
|---|---|
| SEA-01 completeness and privacy | Every existing product has a derived search document. Anonymous clients have no direct access to it. |
| SEA-01 index eligibility | Matching GIN full-text and trigram vocabulary indexes are usable by PostgreSQL. |
| SEA-01 filters and sorting | LED fixture products retain their category and sort as 80, 120, 150 before paging. |
| SEA-02 missing letter | cemnt returns cement products and the cement correction. |
| SEA-02 swapped letters | ceemnt returns cement. Accepting the correction retains category and price order. |
| SEA-02 prior behavior | The Hafele model-number typo and BuilderHnt store query still find expected products. |
| SEA-03 live relevance | white paint returns products in Paints and Coatings, with a white product first and stable repeat ordering. |
| SEA-03 pagination | Price-sorted pages return all matches without duplicates, including ties. |
| SEA-04 explanation | semento returns cement products and its applied mapping. |
| SEA-04 vocabulary | All six BuilderHunt mappings return products and explanation metadata. |
| Combined search behavior | Mixed terms, full-width/case normalization, unrelated queries and punctuation-only queries behave correctly. |
| Cursor ownership | A cursor reused with a different query is rejected. |
| Search synchronization | Product edits and store renames update documents and words automatically. |
| Performance observation | EXPLAIN ANALYZE records ordinary query planning and execution. |

All fourteen checks passed in the completed acceptance run and again in the final full suite. The final API suite passed 213 tests, including these fourteen live checks, with ten unrelated opt-in checks skipped. The API build and API/mobile TypeScript checks passed. Mobile lint reported zero errors and the existing twenty-one warnings.

Unit regression checks additionally cover rare-word weighting, more than 500 ranking candidates, correction ambiguity, singular/plural nouns and query text resembling JavaScript object properties.

## Data and timing boundaries

The catalog contains 100 products, including inactive products. It currently contains no LED bulb listing. Three LED products used for acceptance are temporary transaction records. Product edits and store renames used for synchronization checks are also rolled back. No demo inventory is permanently added or modified.

Existing white paint matches include Rain or Shine Prepa-white and Rain or Shine Elasto-Tex (White), classified under Paints and Coatings. The word paint matches the plural paints through conservative noun-form expansion.

Measured focused database lookups took approximately 0.2–1.5 ms. An ordinary complete search query took approximately 2.8 ms in the completed acceptance run. HTTP requests from this PC, including multiple calls to the hosted database, generally took approximately 0.65–1.0 seconds. These timings measure different boundaries and vary with network conditions and cache state.

With only 100 products, PostgreSQL may choose sequential scans because they cost less than using an index. Index eligibility was separately checked with sequential scans disabled inside the test transaction. This confirms the query expressions match their indexes. It does not establish performance for a much larger catalog.

The automated checks cover API behavior and database results. Mobile type checking and lint cover the integration code. Actual iPhone/Android interaction with the correction button and explanation text still requires device acceptance.

## Reproduction

From the API directory in PowerShell, run the opt-in checks.

```powershell
$env:CANVAS_VERIFY_SEARCH = "canvas-dev"
npx.cmd vitest run tests/catalog-search.live.test.ts --reporter=verbose
Remove-Item Env:CANVAS_VERIFY_SEARCH
```

The suite rolls back its database transaction, including all fixture products and trigger checks.

## Release and rollback

The applied development migration is `20261122120223_catalog_search_algorithms.sql`. Install it before running this API revision against another database. The derived tables are private, RLS enabled, and updated by invoker-rights triggers. Superseded indexes remain available.

The previous source files and database reversal SQL are saved in `.search-algorithms-rollback`. Follow that folder's README when restoring. Release the API and mobile changes together after approval. The selected synonym dataset remains `canvas-search-synonyms-v2`.

## Changed files

- `api/src/services/search.ts` owns normalization, noun forms, spelling guards, synonym expansion and TF-IDF/cosine scoring.
- `api/src/routes/marketplace.ts` owns indexed catalog retrieval, eligible vocabulary, filter preservation, complete-set ranking, paging and explanation metadata.
- `mobile/src/features/catalog/catalog-screen.tsx` displays corrections and applied synonyms. Accepting a correction retains filters and resets page navigation.
- `mobile/src/features/catalog/live-catalog.ts` defines the optional response metadata.
- `supabase/migrations/20261122120223_catalog_search_algorithms.sql` creates derived documents, vocabulary, indexes and synchronization triggers. Its applied version is recorded in `applied-manifest.json`.
- `api/tests/search.test.ts`, `api/tests/shop-filters.test.ts` and `api/tests/catalog-search.live.test.ts` cover scoring, corrections, retrieval and integration.
- `docs/backend-api-contract.md` and the B2.1/B2.2 specification, backend, database and verification documents record the updated contract and behavior.
