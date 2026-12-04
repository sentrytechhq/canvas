# CANVAS reference data

18 November 2026. Step 1 import infrastructure is implemented. Operational dataset installation remains open.

## Sources and scope

The supplied SRS requires a versioned catalog based on test Supplier stock and supported numeric ranges, and PSA PSGC locations for the named test area. See FRS-S-056 through FRS-S-059 and FRS-B-061. BR-007 through BR-012 define category restrictions, team-owned fields, fixed units and Supplier-added choices. The System Model dictionary illustrates records and marks the seed lists pending.

PSA's publication page lists the third-quarter 2026 PSGC datafile, with reference date 30 September 2026. Direct retrieval from the development environment returned HTTP 403. No publication workbook was obtained and no derived locations were installed. The final test area remains unspecified.

Source page. <https://psa.gov.ph/classification/psgc>

The complete test Supplier category and item-type inventory, supported specification ranges, country choices and maintained abusive-word list have not been supplied as operational datasets. These inputs remain open. Search expansion requires a curated dictionary and expected-result queries. Dictionary examples in tests identify isolated fixtures.

## Import contract

Run from `api/`.

```powershell
npm run reference:import -- ../path/to/dataset.json
npm run reference:import -- ../path/to/dataset.json --apply-canvas-dev
```

The first command validates without connecting to a database. The second verifies the configured Supabase project and database target identify canvas-dev, then imports within a transaction. Neither command changes active configuration versions. After independent verification, set the relevant local dataset version and reload the API.

Each JSON file has `kind`, `version`, `owner`, `frozenOn`, `sources` and `rows`. A source contains `title`, `reference`, `retrievedOn` and an optional SHA-256 of original source bytes. Record actual source file hashes when preparing downloaded data. The command prints a digest of normalized dataset content and provenance.

| Kind | Required row fields |
| --- | --- |
| `locations` | `province`, `city_municipality`, `barangay`, and ten-digit strings `province_code`, `city_code`, `barangay_code` |
| `catalog` | `category`, `item_type`, `required_specs`, `allowed_specs`, `sale_units`, `field_rules` |
| `synonyms` | Lowercase single-token `term` and nonempty `synonyms` array |

Numeric catalog rules contain `type: number`, `unit`, positive `minimum` and `maximum`. Enum rules contain `type: enum` and nonempty unique `values`. Open choice rules contain `type: choice` and unique suggested `values`. Every allowed specification needs a rule, every required specification must be allowed, and `$countryOfOrigin` needs an enum rule. Runtime validation and UI behavior must continue to enforce the applicable precision and Supplier-choice requirements.

Keep original JSON inputs under `supabase/reference-data/` when populated and retain source files or traceable source references. The current locations table stores display hierarchy values. PSGC codes remain preserved in the dataset file until stable-code persistence is introduced through an additive migration. Province-less geographic entities require an explicit representation decision before a nationwide import.

## Consistency and verification

Imports serialize by kind/version. Existing identical rows are reused. A changed payload under an installed version fails and rolls back. A new version adds rows and retains previous versions. No records are deleted or overwritten by this importer. This comparison covers database-projected rows. Preserve provenance and codes through reviewed, versioned repository files.

New regression cases cover missing provenance, empty lists, duplicate keys, incomplete ranges and origins, deterministic digests, identical retry and changed-version rejection. Live checks inserted and retried all three dataset types against canvas-dev, rejected an altered installed version and independently confirmed all verification rows were rolled back. Operational source installation and screen-level acceptance remain pending.

## Outstanding inputs

- Obtain the official PSGC publication workbook and confirm the prototype test area.
- Establish the actual test Supplier item-type list and specification/unit/range sources. Record provenance and freeze the accepted seed.
- Curate the scope-compatible Filipino/English synonym dictionary and expected-result queries.
- Specify and configure the abusive-word list used for Supplier-added specification values.

These are Phase 1 reference inputs. Bulk Store and product records remain in Phase 2 under separate approval.

## Acquisition follow-up — 18 November 2026

The official [PSA PSGC API documentation](https://psa.gov.ph/classifications-api/psgc) identifies an access token as required. No PSA token is currently available to this workflow. The publication workbook or authorized API access and an explicit test area are needed to complete location extraction. The existing reference importer remains ready.


## Approved location deferral — 18 November 2026

The Project Lead authorized deferring PSGC acquisition and installation. Phase 2 will supply prototype location data for the Philippines, primarily Metro Manila. Keep its provenance and prototype status visible. Address writes, delivery coverage and full related acceptance remain pending the configured dataset. This scope change permits independent Phase 1 authentication work to continue. Phase 2 import and Phase 3 overall testing still require separate approval.
