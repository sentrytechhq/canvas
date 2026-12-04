# CANVAS location reference data

Active development version: `psgc-2026q3-ncr` (Metro Manila only).

Source: Philippine Statistics Authority, PSGC 3Q 2026 Publication Datafile, PSGC sheet, as of 30 September 2026. Downloaded by the Project Lead on 19 November 2026.

https://psa.gov.ph/system/files/scd/PSGC-3Q-2026-Publication-Datafile.xlsx

Source SHA-256: `8aad47f84e4f6317dc4222b9fe35d36b5d71f2b74ad8f0c7622289c131dc9a59`.

Prepared dataset digest (the reference importer's canonical metadata and rows): `b5f3fcc8fc4ca420166df12a2514d2e117fdef7a2dbbff942984057c135e4f4a`.

Attribution: Philippine Statistics Authority; source website states CC BY 4.0 unless otherwise specified. CANVAS extracts the NCR subset, trims names, and maps the hierarchy to its existing address fields. The source workbook is unchanged.

## Coverage and mapping

- 1,715 barangays, 16 cities and Pateros municipality. Manila's 14 sub-municipalities are flattened under City of Manila (897 barangays). Pateros retains its own municipality code and 10 barangays.
- NCR has no province. The legacy `province` field stores `National Capital Region (NCR)` as an explicit region bucket. The prepared `province_code` stores the actual NCR region code `1300000000` for compatibility; it is not a province code. The Buyer UI calls the field Province / region.
- Original ten-digit city/municipality and barangay codes are retained in JSON. The existing database location table stores version and names only. Do not represent the region bucket as an official province in reporting.
- `Pob.` workbook status means poblacion, not an inactive record. Other nonempty status values stop extraction for review.
- Other Philippine regions are intentionally excluded from this testing dataset. Importing NCR does not define Supplier delivery coverage; service zones still control coverage.

## Reproduce and import

From the repository root in PowerShell:

```powershell
& ./api/scripts/prepare-psgc-ncr.ps1
cd api
npm.cmd run reference:import -- data/reference/psgc-2026q3-ncr.json
npm.cmd run reference:import -- data/reference/psgc-2026q3-ncr.json --apply-canvas-dev
```

The first import command validates without writes. Apply checks the canvas-dev project and uses one database transaction. Identical installed versions replay without modification; changed content needs a new version. Extraction requires the known 3Q 2026 counts and rejects unexpected structure, status, duplicate codes or city hierarchy.

Set `CANVAS_LOCATION_DATASET_VERSION=psgc-2026q3-ncr` in the ignored API `.env`, then restart the API. No mobile API key or new database permission is needed.

## Installation verification

Installed on 19 November 2026 using the connected database tool after the command-line database import failed. Local importer dry-run validation passed. The connected-tool insertion was transactional and guarded against overwriting an existing version. Exact expected/actual set comparison found 0 missing and 0 unexpected rows, including preservation of names containing ñ. No accounts or saved addresses were changed.

Device acceptance remains separate: open Buyer Saved addresses, select NCR, select a city/municipality, select a barangay, enter street details, save, leave and reopen. Confirm changing the parent clears dependent selections. Location access requires a signed-in verified session.
