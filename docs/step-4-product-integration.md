# Step 4 - Products, sample import and acceptance

Started 19 November 2026. Store setup handed off after user-reported device testing and 35 focused controlled checks. Step 4 retains three parts: 4A integration, 4B approved sample import, 4C testing against imported records.

## Sequence and current status

| Part | Scope | Status |
|---|---|---|
| 4A.1 | Review and install approved catalog/reference definitions | Source and implementation review complete; operational source inputs needed |
| 4A.2 | Product creation and inline validation | Existing API-connected editor; device acceptance pending definitions |
| 4A.3 | Product images | Existing upload/preview/removal; product-specific device acceptance pending |
| 4A.4 | Product editing/removal | Existing connections; acceptance pending |
| 4A.5 | Price, stock and availability | Existing connections; acceptance pending |
| 4A.6 | Catalog and search connections | Controlled records and reviewed synonyms/expected results needed |
| 4A.7 | Integration readiness | Pending preceding checks |
| 4B | Prepare, approve, import and verify 3 stores with 50 listings each | Not started; do not import the 150 listings during 4A |
| 4C | Browse, compare, filter, search, update, retry and verify imported records | Not started |

## 4A.1 findings

- `mobile/src/features/products/product-editor.tsx` reads `/catalog/definitions`, submits new listings and updates existing listings. It obtains category, item type, sale unit, origin and specification fields from API records.
- `api/src/routes/feature-contracts.ts` supplies catalog definitions selected by `CANVAS_CATALOG_DATASET_VERSION`.
- `api/src/services/datasets.ts` enforces supported item types, required/allowed specifications, units through definitions, numeric bounds/precision, sale units and origins.
- `api/src/services/reference-data.ts` and `api/scripts/import-reference-data.ts` already provide versioned catalog/synonym validation and a guarded importer.
- Last read-only preflight found no installed `canvas_private.catalog_rules` rows and no configured catalog version. The reference folder contains the installed NCR locations, not an operational product catalog.
- `mobile/src/features/products/catalog.ts` explicitly labels its three categories as frontend-only samples. They must not be presented as the complete approved catalog.

## Rules to preserve

Source: `docs/baseline/sources/business-rules-and-policies-manual-v5.md`, BR-007 through BR-012.

- Release 1 allows the scoped client categories; excludes sand/gravel/aggregates, ready-mix concrete and heavy equipment. The manual says written confirmation of the category list is still required.
- The team defines item types and specification fields; suppliers cannot create new item types or fields.
- Required specifications must be populated before a listing goes live.
- Numeric specifications have fixed units, positive values, at most two decimals and reviewed minimum/maximum bounds; no implicit unit conversion.
- Choice specifications allow supplier-added values through the existing suggestion/confirmation flow; do not replace these with closed enums indiscriminately.
- Supplier-added values need length/blank checks and the reviewed abusive-word configuration.

## Inputs needed to finish 4A.1

Use `api/data/reference/templates/catalog-definition-input.csv` to collect one row per item-type specification. Repeat the category and item type on each row. Put country-of-origin choices in the origin column; their values become the required `$countryOfOrigin` enum. A product stock sheet can be used instead and mapped into this format.

| Input | Needed before activation |
|---|---|
| Client category names | Confirm scoped categories; do not invent the missing full list |
| Supplier inventory/item types | Define the supported test scope for all three stores |
| Specifications | Exact field keys, required flags, number/choice/enum types |
| Measurement rules | Fixed units, reviewed minimum/maximum and source |
| Sale units and origins | Agreed choices from product/source records |
| Sources | Supplier sheet or manufacturer reference for each definition; real source date |
| Search data | Reviewed synonym pairs and expected-result queries; prepare before 4A.6 |
| Added-choice moderation | Maintained abusive-word configuration before live choice-value acceptance |

Review prepared definitions with the Project Lead, generate a versioned JSON dataset, run importer dry-run, install only approved reference rules, verify exact rows, configure the active version and reload the API. Then open Add product on a phone to verify lists and dependent fields. Keep controlled test listings separate from the later 150-listing import.

No new operational definitions, suppliers, products or images were imported by this source review. No product feature is marked passed merely because its connection exists.
