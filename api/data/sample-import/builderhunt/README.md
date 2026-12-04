# BuilderHunt Store 2 import

Completed 20 November 2026 after 4A approval.

- Store: 2abd8f71-c499-471c-aef8-d45ce280998c
- Supplier: ssentrytester02seller@gmail.com
- 50 product records imported; 46 active, 4 inactive.
- Inactive: CVS-002-046, CVS-002-047, CVS-002-049, CVS-002-050 (provisional image pairings).
- All 50 saved records matched the prepared data; all 50 uploaded images verified by SHA-256.
- Corrected King's Knight encoding in 010 and 011; replaced all Lorem ipsum descriptions with source-based text.
- Assigned meaningful item types; country Unspecified; one selling unit per pack, including sets. Structured specifications remain empty; original prose preserved in source-products.json.
- 28 minimum range prices retained as sample prices; variants remain unspecified.
- Catalog v2 contains all 170 prior definitions plus 29 BuilderHunt definitions (199 total). Active version configured in api/.env.
- The six mappings in synonyms.pending.json were approved on 22 November 2026 and merged with all eleven existing Northline terms into canvas-search-synonyms-v2. The pending file is retained as the original proposal. Combined source: api/data/reference/CANVAS_Search_Synonyms_v2.json.
- No orders, stock deductions or mobile UI changes were made. Step 4C device acceptance is pending approval.

Importer: api/scripts/import-builderhunt.ts. Default is read-only preflight; --apply-canvas-dev runs guarded resumable import. Preserve upload-checkpoint.json for idempotent reruns.
