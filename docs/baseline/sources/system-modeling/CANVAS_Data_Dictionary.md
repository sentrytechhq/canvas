# CANVAS Data Dictionary

Specifies source field names, types, constraints, and example values for the 20 application tables. Use this document with the ERD when designing migrations and backend validation.

**Source baseline:** [System Model v2 PDF](sources/System_Model_v2.16.11.2026.pdf) and `CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio`. This is a structured transcription of the supplied draft, not evidence that its functions or database have been implemented or tested.

The PNG diagrams are extracted unchanged from the PDF and displayed directly below each diagram heading. Each has a linked SVG vector rendition generated from the original draw.io geometry, text and connector styles. SVG text layout can vary slightly; use the PNG or editable draw.io source when comparing exact original appearance. The searchable diagram labels are independently extracted from the corresponding draw.io pages. The original multi-page draw.io file is included at [sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio); use it to edit the original layouts. Keep the `assets` folder beside these Markdown files.

**Companion documents:** [Use cases](CANVAS_Use_Case_Diagram.md), [DFD](CANVAS_DFD.md), [Data dictionary](CANVAS_Data_Dictionary.md), [ERD](CANVAS_ERD.md). All page references are physical PDF page numbers, starting at 1. Editorial guidance below is separate from the source transcription.

**Image identification:** [Diagram Image Index](CANVAS_Diagram_Image_Index.md) identifies all 16 images by stable document-local IDs and links each image to its relationship tables. These IDs are navigation aids, not official SRS or business-rule IDs.

## Reading this dictionary

The tables below retain the PDF’s five-column structure. Field names and data types wrapped by PDF layout are joined; rows continued across pages are merged. Obvious layout breaks inside documented machine tokens, quoted enum literals, UUIDs, phone examples, timestamps, and file paths are joined; no value is selected or invented. Type annotations such as [P] are retained in the Constraints column rather than being included in SQL type names. Test values are illustrative source data, not production credentials or guaranteed runnable seed data. The source uses the marker `[P]`; its expansion is not defined in these two files, so it is retained without treating it as an approval or implementation result.

`auth.users` is managed by Supabase Auth and is not an extra application table. Application profiles reference its ID. Do not create a second application password or verification-code table based on these documents.

**Cross-check:** all 189 application field names across these 20 tables occur on the detailed draw.io ERD tabs, including `cancellation_request.ready_by_remaining` (`INTERVAL`). This checks field coverage, not whether every type, constraint, relationship, or policy is consistent or executable.

## Table index

| Source table | Name | Fields | PDF pages |
| --- | --- | --- | --- |
| 1 | buyer | 6 | 34 |
| 2 | supplier | 5 | 35 |
| 3 | business_permit | 6 | 35, 36 |
| 4 | terms_acceptance | 6 | 36 |
| 5 | store | 13 | 37, 38 |
| 6 | store_hours | 6 | 38 |
| 7 | delivery_settings | 7 | 39 |
| 8 | delivery_zone | 5 | 39, 40 |
| 9 | product | 19 | 40, 41 |
| 10 | delivery_address | 8 | 42 |
| 11 | cart_item | 7 | 42, 43 |
| 12 | order | 36 | 43, 44, 45, 46, 47 |
| 13 | order_item | 9 | 47, 48 |
| 14 | payment | 8 | 48, 49 |
| 15 | cash_collection | 5 | 49 |
| 16 | problem_report | 9 | 49, 50, 51 |
| 17 | problem_report_item | 3 | 51 |
| 18 | cancellation_request | 7 | 51, 52 |
| 19 | notification | 11 | 52, 53 |
| 20 | order_event | 13 | 53, 54, 55 |

## Table 1 buyer

**Source:** PDF pages 34.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| buyer_id | Buyer identifier; same value as the Supabase Auth user id | UUID | Required; PRIMARY KEY; FOREIGN KEY -> auth.users(id) ON DELETE RESTRICT [P]; NOT NULL | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| full_name | Buyer's full name; letters, spaces, periods, hyphens, apostrophes (FRS-B-003) | VARCHAR(100) | Required; NOT NULL; length 2–100; letters, spaces, periods, hyphens and apostrophes only (FRS-B-003). | "Juan Dela Cruz" |
| mobile_number | Mobile number; input 09XXXXXXXXX or +639XXXXXXXXX, stored normalized; not verified in Release 1 (FRS-B-004, BR-127) | VARCHAR(13) | Required; NOT NULL; format +639 followed by nine digits; unique across Buyer and Supplier accounts after normalization. Enforce cross-table uniqueness on the server with a concurrency-safe trigger or registry [P]. | "+639171234567" |
| date_of_birth | Date of birth retained in the account profile. Registration requires age 18 or above; this source rule remains provisional pending adviser confirmation. | DATE | Required; NOT NULL. Validate age at registration on the server. Future birthday editing is outside Release 1 scope. | 1990-05-14 |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 2 supplier

**Source:** PDF pages 35.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| supplier_id | Supplier identifier; same value as the Supabase Auth user id | UUID | Required; PRIMARY KEY; FOREIGN KEY -> auth.users(id) ON DELETE RESTRICT [P]; NOT NULL | f2a6f293-e75d-4084-b7c1-0b4328e08160 |
| mobile_number | Mobile number stored normalized; not verified (FRS-S-003, BR-127) | VARCHAR(13) | Required; NOT NULL; format +639 followed by nine digits; unique across Buyer and Supplier accounts after normalization. Enforce cross-table uniqueness on the server with a concurrency-safe trigger or registry [P]. | "+639281234567" |
| date_of_birth | Date of birth retained in the account profile. Registration requires age 18 or above; this source rule remains provisional pending adviser confirmation. | DATE | Required; NOT NULL. Validate age at registration on the server. Future birthday editing is outside Release 1 scope. | 1982-09-03 |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 3 business_permit

**Source:** PDF pages 35, 36.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| permit_id | Permit upload identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 9b1c2e47-3d55-4a8e-8f10-2c6d7e8f9a01 |
| supplier_id | Supplier who uploaded the permit | UUID | Required; FOREIGN KEY -> supplier ON DELETE RESTRICT; NOT NULL | f2a6f293-e75d-4084-b7c1-0b4328e08160 |
| file_path | Path of the permit file in a private Supabase Storage bucket; one PDF, PNG or JPEG up to 10 MB (FRS-S-005) | VARCHAR(255) | Required; NOT NULL; file type and 10 MB checked by application and bucket policy | "permits/f2a6f293.../2026-permit.pdf" |
| expiry_date | Expiry date entered by the supplier; must be today or later at upload; expired from the next Philippine date (BR-002) | DATE | Required; NOT NULL; today-or-later checked at upload (application, Asia/Manila) | 2026-12-31 |
| is_current | Marks the current upload. Re-uploading creates a new record; earlier permit records remain private. | BOOLEAN | Required; NOT NULL; DEFAULT true; partial unique index on supplier_id WHERE is_current. Switch old and new current flags in one transaction. | true |
| uploaded_at | Time of upload (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 00:01:40+00 |

## Table 4 terms_acceptance

**Source:** PDF pages 36.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| acceptance_id | Acceptance identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f |
| buyer_id | Buyer who accepted; blank for a supplier row | UUID | Optional; FOREIGN KEY -> buyer ON DELETE RESTRICT; NULL allowed | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| supplier_id | Supplier who accepted; blank for a buyer row | UUID | Conditional; FK → supplier(supplier_id); ON DELETE RESTRICT. Exactly one of buyer_id and supplier_id must be non-null. | (blank) |
| document_type | Document accepted (FRS-S-007 separate supplier-terms control) | VARCHAR(14) | Required; NOT NULL; CHECK IN ('terms','privacy_notice','supplier_terms'); supplier_terms only with supplier_id | "terms" |
| version | Version of the document accepted (BR-130) | VARCHAR(20) | Required; NOT NULL. Separate unique indexes on (buyer_id, document_type, version) for Buyer rows and (supplier_id, document_type, version) for Supplier rows [P]. | "v1.0" |
| accepted_at | Time of acceptance (BR-130) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:14:52+00 |

## Table 5 store

**Source:** PDF pages 37, 38.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| store_id | Store identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 51c0b392-5866-4219-a87f-01f670772aed |
| supplier_id | Owner Supplier; exactly one Store per Supplier under the approved Release 1 policy. | UUID | Required; FK → supplier(supplier_id); ON DELETE RESTRICT; NOT NULL; UNIQUE. | f2a6f293-e75d-4084-b7c1-0b4328e08160 |
| store_name | Store name entered at Supplier registration and carried into Store Setup and the Publish Store form (FRS-S-001, FRS-S-002, FRS-S-033). | VARCHAR(80) | Required from registration; NOT NULL; length 3–80; unique index on lower(store_name). | "Santos Hardware and Construction Supply" |
| province | Province from the fixed location list (BR-074; dataset Pending) Completed during Store Setup. | VARCHAR(100) | Nullable while draft; required before publication; value from list (application) | "Cavite" |
| city_municipality | City or municipality from the fixed list (BR-074) Completed during Store Setup. | VARCHAR(100) | Nullable while draft; required before publication; value from list (application) | "General Trias" |
| barangay | Barangay (BR-074) Completed during Store Setup. | VARCHAR(100) | Nullable while draft; required before publication | "Tejero" |
| street | Street address, supplier-entered (BR-074) Completed during Store Setup. | VARCHAR(255) | Nullable while draft; required before publication | "123 Gen. Trias Drive" |
| contact_number | Store contact; Philippine mobile, normalized; no uniqueness check (FRS-S-035, BR-127) Completed during Store Setup. | VARCHAR(13) | Nullable while draft; required before publication; CHECK ~ '^\+639[0-9]{9}$' | "+639171112233" |
| description | Short store description (FRS-S-034) | VARCHAR(500) | Optional; NULL allowed; CHECK length <= 500 | "Cement, steel bars and plywood for General Trias." |
| logo_path | Store logo in a public Storage bucket; one JPG or PNG up to 2 MB (FRS-S-034) | VARCHAR(255) | Optional; NULL allowed; type and size checked by application | "logos/51c0b392.png" |
| is_published | Whether buyers can see the store; blocked until required setup, delivery settings and permit on file (FRS-S-033, 037, 039) | BOOLEAN | Required; NOT NULL; DEFAULT false. Server checks all required setup, fulfillment settings and permit on file before true; expiry alone does not block Release 1. | false |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 6 store_hours

**Source:** PDF pages 38.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| hours_id | Opening-hours row identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | c47e8a12-6b3f-4d29-9e04-7a1b2c3d4e5f |
| store_id | Store | UUID | Required; FOREIGN KEY -> store ON DELETE CASCADE; NOT NULL | 51c0b392-5866-4219-a87f-01f670772aed |
| day_of_week | Day of the week (FRS-S-036) | VARCHAR(3) | Required; NOT NULL; IN ('mon','tue','wed','thu','fri','sat','sun'); UNIQUE(store_id, day_of_week). | "mon" |
| is_closed | Closed all day (FRS-S-036) | BOOLEAN | Required; NOT NULL; DEFAULT false | false |
| opening_time | Opening time | TIME | Conditional; required when is_closed=false. When open, both times must be present and closing_time > opening_time; same-day hours [P]. | 08:00 |
| closing_time | Closing time | TIME | Conditional; required when is_closed=false; strictly later than opening_time. Closed rows may omit both times; no overnight interval in this design [P]. | 17:00 |

## Table 7 delivery_settings

**Source:** PDF pages 39.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| settings_id | Settings identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 8d8317a5-a939-4076-9959-ffeb0a306499 |
| store_id | Store | UUID | Required; FOREIGN KEY -> store ON DELETE CASCADE; NOT NULL; UNIQUE | 51c0b392-5866-4219-a87f-01f670772aed |
| lead_time_days | Whole calendar days to prepare, Asia/Manila; locked per order at Place Order (FRS-S-095, BR-072) | SMALLINT | Required; NOT NULL; CHECK 0 to 14 | 2 |
| offers_delivery | Store offers delivery (cash on delivery) (BR-071) | BOOLEAN | Required; NOT NULL | true |
| offers_pickup | Store offers pickup (cash on pickup) (BR-071) | BOOLEAN | Required; NOT NULL; CHECK (offers_delivery OR offers_pickup) [P] | true |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 8 delivery_zone

**Source:** PDF pages 39, 40.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| zone_id | Zone identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | a6abf311-6936-4fb6-ba7d-13a21bf3804d |
| settings_id | Delivery settings | UUID | Required; FOREIGN KEY -> delivery_settings ON DELETE CASCADE; NOT NULL | 8d8317a5-a939-4076-9959-ffeb0a306499 |
| zone_name | Zone name (FRS-S-093) | VARCHAR(50) | Required; NOT NULL; length 2–50; unique index on (settings_id, lower(zone_name)). | "Zone 1 - General Trias" |
| service_areas | Cities or municipalities from the fixed list; each area in exactly one zone of the store (FRS-S-093, BR-072) | TEXT[] | Required; NOT NULL; at least 1 item; one-zone-per-area checked by application/trigger [P] | {"General Trias","Tanza"} |
| delivery_fee | Fee for the zone; PHP 0 means free; never blank (FRS-S-094, BR-072, BR-076) | NUMERIC(10,2) | Required; NOT NULL; CHECK 0 to 10000 | 450.00 |

## Table 9 product

**Source:** PDF pages 40, 41.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| product_id | Product identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 681f3b5a-bebf-4e46-954b-ece1bf686569 |
| store_id | Store selling it | UUID | Required; FOREIGN KEY -> store ON DELETE RESTRICT; NOT NULL | 51c0b392-5866-4219-a87f-01f670772aed |
| name | Listing name (FRS-S-045) | VARCHAR(150) | Required; NOT NULL | "Holcim Portland Cement Type 1P 40kg" |
| category | Category from the team seed list (FRS-S-056; list Pending) | VARCHAR(50) | Required; NOT NULL; value from seed list (application) | "Cement and Concrete Products" |
| item_type | Item type from the team seed list (FRS-S-056; Pending) | VARCHAR(50) | Required; NOT NULL; value from seed list (application) | "Portland Cement" |
| specifications | Required specification values of the item type; fixed numeric units; choice values up to 50 chars (FRS-S-057, 058, BR-009 to 012) | JSONB | Required; NOT NULL; required keys checked by application | {"weight_kg":40, "type":"Type 1P"} |
| sale_unit | Unit sold (BR-016) | VARCHAR(30) | Required; NOT NULL | "bag" |
| brand | Brand (FRS-S-045, BR-013) | VARCHAR(50) | Required; NOT NULL | "Holcim" |
| condition | Condition; New only (FRS-S-050) | VARCHAR(3) | Required; NOT NULL; DEFAULT 'new'; CHECK IN ('new') | "new" |
| country_of_origin | From the configured list; default Philippines (FRS-S-050) | VARCHAR(56) | Required; NOT NULL; DEFAULT 'Philippines' | "Philippines" |
| pieces_per_pack | Pieces in one pack; 1 for single items (FRS-S-047) | INTEGER | Required; NOT NULL; DEFAULT 1; CHECK 1 to 10000 | 1 |
| description | Description; not used for matching (FRS-S-047, FRS-B-042) | VARCHAR(2000) | Required; NOT NULL; CHECK length 10 to 2000 | "General-purpose cement for walls and slabs." |
| image_paths | 1 to 9 JPG/PNG images up to 5 MB each in a public bucket; first is the cover (FRS-S-049) | TEXT[] | Required; NOT NULL; CHECK cardinality 1 to 9 | {"products/681f3b5a-1.jpg"} |
| price_per_pack | Price of one pack (FRS-S-048) | NUMERIC(10,2) | Required; NOT NULL; CHECK > 0 AND <= 1000000 | 245.00 |
| stock | Units available in the sale unit; not reserved by carts or placement; deducted only on acceptance (FRS-S-048, 061, BR-018) | INTEGER | Required; NOT NULL; CHECK 0 to 100000 | 500 |
| max_deliverable_qty | Most units delivered per order; 0 = pickup only (FRS-S-096, BR-078) | INTEGER | Required; NOT NULL; CHECK >= 0 (no maximum set; Pending) | 100 |
| status | Listing status; out_of_stock when stock = 0; removed = hidden everywhere but kept for orders (FRS-S-052, 053, 060) | VARCHAR(12) | Required; NOT NULL; DEFAULT 'active'; IN ('active','inactive','out_of_stock','removed'). Publication and stock jointly control Buyer visibility. | "active" |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 10 delivery_address

**Source:** PDF pages 42.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| address_id | Address identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 505069dc-bc9a-40d8-b575-7cd4b361b9cd |
| buyer_id | Buyer | UUID | Required; FOREIGN KEY -> buyer ON DELETE CASCADE; NOT NULL | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| province | Province from the PSGC list (dataset Pending) | VARCHAR(100) | Required; NOT NULL; value from list (application) | "Cavite" |
| city_municipality | City or municipality from the list; matched to service areas | VARCHAR(100) | Required; NOT NULL; value from list (application) | "General Trias" |
| barangay | Barangay (FRS-B-061) | VARCHAR(100) | Required; NOT NULL | "Pasong Camachile II" |
| street | House, lot, street, subdivision; buyer-entered (FRS-B-061) | VARCHAR(255) | Required; NOT NULL | "Blk 12 Lot 5, Sampaguita St." |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 11 cart_item

**Source:** PDF pages 42, 43.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| cart_item_id | Cart line identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | d9e9b008-7c37-44e0-a668-385fc531a426 |
| buyer_id | Buyer | UUID | Required; FOREIGN KEY -> buyer ON DELETE CASCADE; NOT NULL | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| product_id | Product | UUID | Required; FOREIGN KEY -> product ON DELETE CASCADE; NOT NULL; UNIQUE (buyer_id, product_id) [P] | 681f3b5a-bebf-4e46-954b-ece1bf686569 |
| quantity | Quantity in the sale unit; not above current stock (FRS-B-057) | INTEGER | Required; NOT NULL; CHECK >= 1; <= stock checked by application | 20 |
| price_when_added | Price per pack when added, to show changed prices (FRS-B-054) | NUMERIC(10,2) | Required; NOT NULL; CHECK > 0 | 245.00 |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-10 01:20:30+00 |

## Table 12 order

**Source:** PDF pages 43, 44, 45, 46, 47.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| order_id | Supplier order identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| buyer_id | Buyer who placed the order | UUID | Required; FOREIGN KEY -> buyer ON DELETE RESTRICT; NOT NULL | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| store_id | Store fulfilling the order | UUID | Required; FOREIGN KEY -> store ON DELETE RESTRICT; NOT NULL | 51c0b392-5866-4219-a87f-01f670772aed |
| address_id | Saved address used; blank for pickup or if the address was later deleted (copy kept) | UUID | Optional; FOREIGN KEY -> delivery_address ON DELETE SET NULL [P]; NULL allowed | 505069dc-bc9a-40d8-b575-7cd4b361b9cd |
| checkout_id | Groups the supplier orders of one checkout (FRS-B-065) [P] | UUID | Required; NOT NULL | 7a1c9e30-2b4d-4e6f-8a01-b2c3d4e5f607 |
| idempotency_key | One-time Place Order request key; a retry returns the same result (BR-038, FRS-B-067); 24-hour validity Pending | VARCHAR(64) | Required; NOT NULL; UNIQUE (buyer_id, idempotency_key, store_id) [P] | "po-3f9a1c7 e" |
| order_number | Order number shown to both parties (system) | VARCHAR(32) | Required; NOT NULL; UNIQUE; generated on the server. Example format is a technical design, not a source requirement. Source type annotation: [P]. | "CNV-20261110-0001" |
| fulfillment_method | Delivery or pickup for the whole supplier order (FRS-B-058, BR-079) | VARCHAR(8) | Required; NOT NULL; CHECK IN ('delivery','pickup') | "delivery" |
| recipient_name | Copy of the buyer's name at Place Order; hidden from supplier after a final status (FRS-B-060, BR-020, BR-107) | VARCHAR(100) | Required; NOT NULL; CHECK length 2 to 100 | "Juan Dela Cruz" |
| recipient_mobile | Copy of the buyer's mobile at Place Order; hidden after final status (FRS-S-100) | VARCHAR(13) | Required; NOT NULL; CHECK ~ '^\+639[0-9]{9}$' (FRS-S-003) | "+639171234567" |
| delivery_address_copy | Fixed copy of the address at Place Order; hidden after final status (BR-020, FRS-S-100) | TEXT | Optional; CHECK (fulfillment_method='pickup' OR delivery_address_copy IS NOT NULL) | "Blk 12 Lot 5, Sampaguit a St., Pasong Camachile II, General Trias, Cavite" |
| store_name | Historical store-name snapshot copied from store.store_name at Place Order (BR-020). | VARCHAR(80) | Required; NOT NULL; not unique; never altered by later store-name edits. | "Santos Hardware and Construction Supply" |
| lead_time_days | Lead time locked at Place Order (FRS-B-065, BR-072) | SMALLINT | Required; NOT NULL; CHECK 0 to 14 | 2 |
| subtotal | Sum of line totals (server) | NUMERIC(16,2) | Required; NOT NULL; CHECK > 0 Source type annotation: [P]. | 4900.00 |
| delivery_fee | Zone fee locked at Place Order; 0.00 for pickup (FRS-B-063, 065) | NUMERIC(10,2) | Required; NOT NULL; CHECK 0 to 10000; CHECK (fulfillment_method='delivery' OR delivery_fee = 0) | 450.00 |
| total_amount | Subtotal plus delivery fee, calculated on the server (FRS-B-066) | NUMERIC(16,2) | Required; NOT NULL; CHECK total_amount = subtotal + delivery_fee Source type annotation: [P]. | 5350.00 |
| order_status | Order status, separate from payment status; Preparing is internal to Accepted; Release 1 timeouts use Cancelled (FRS-B-080, BR-050) | VARCHAR(27) | Required; NOT NULL; DEFAULT 'awaiting_acceptance'; IN ('awaiting_acceptance','accepted','ready_for_delivery','out_for_delivery','ready_for_pickup','awaiting_buyer_confirmation','completed','cancelled' ,'declined'). | "completed" |
| status_reason | Reason for decline, cancel or Unable to fulfill, e.g. "Out of stock", "No response", "not collected", "refused" (BR-042, BR-043, BR-046, BR-083, BR-086) | VARCHAR(200) | Optional; CHECK (order_status NOT IN ('declined','cancelled') OR status_reason IS NOT NULL) | (blank) |
| cancel_reason | Buyer's optional reason when cancelling (FRS-B-090) Buyer's list choice; status_reason holds the text shown. | VARCHAR(18) | Optional; NULL allowed; CHECK IN ('changed_plans','found_cheaper','ordered_by_mistake','other'); CHECK (cancel_reason IS NULL OR order_status = 'cancelled') | (blank) |
| failure_side | Stored final outcome classification. A supplier or buyer value represents one private count for this order (FRS-S-082–085). | VARCHAR(8) | Required; NOT NULL; DEFAULT 'none'; IN ('none','supplier','buyer'). At most one final count per order; successful fulfillment leaves 'none'; repeated actions cannot count twice. | "none" |
| terms_version | Terms version accepted at Place Order (FRS-B-068, BR-130) | VARCHAR(20) | Required; NOT NULL | "v1.0" |
| privacy_notice_version | Privacy Notice version accepted at Place Order (FRS-B-068) | VARCHAR(20) | Required; NOT NULL | "v1.0" |
| placed_at | Placement time; starts the 24-hour response window (BR-043) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:30:00+00 |
| accepted_at | Acceptance time | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-10 01:45:00+00 |
| declined_at | Decline time (BR-042) | TIMESTAMPTZ | Optional; NULL allowed | (blank) |
| cancelled_at | Cancellation time, any cause (FRS-S-073) | TIMESTAMPTZ | Optional; NULL allowed | (blank) |
| ready_by_deadline | Acceptance + lead time + 24 hours; paused while a cancellation request is pending (BR-045, FRS-S-074) | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-13 01:45:00+00 |
| ready_at | Ready for delivery or pickup; starts the 72-hour delivery or 168-hour pickup window (BR-081, BR-086) | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-11 08:00:00+00 |
| out_for_delivery_at | Order left the store; does not restart any clock (BR-050, FRS-S-098) | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-12 00:30:00+00 |
| delivered_at | Server timestamp of successful delivery or pickup hand-over; starts Buyer confirmation and report clocks. | TIMESTAMPTZ | Conditional; set only after full cash collection; never restart through retries. Used for 72-hour or 168-hour automatic completion. | 2026-11-12 05:20:00+00 |
| completed_at | Completion time (FRS-B-092, 093) | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-12 08:05:00+00 |
| completion_type | Buyer confirmed or auto-completed after 72 h / 168 h; auto is not proof of receipt (FRS-B-092) | VARCHAR(16) | Conditional; IN ('buyer_confirmed','auto_completed'); required when order_status='completed'; completed_at also required. | "buyer_confirmed" |
| stock_deducted_at | Time stock was deducted at acceptance (FRS-S-061) | TIMESTAMPTZ | Optional; NULL allowed | 2026-11-10 01:45:00+00 |
| stock_restored_at | Time deducted stock was restored, automatically or by manual restock; at most once (FRS-S-062, 063, FRS-B-088) | TIMESTAMPTZ | Optional; NULL allowed; CHECK stock_restored_at IS NULL OR stock_deducted_at IS NOT NULL | (blank) |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:30:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-12 08:05:00+00 |

## Table 13 order_item

**Source:** PDF pages 47, 48.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| order_item_id | Order line identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 323b33fe-a528-47de-bbb6-86dd2d9ec8fb |
| order_id | Order | UUID | Required; FOREIGN KEY -> order ON DELETE CASCADE; NOT NULL | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| product_id | Product (kept, never hard-deleted) | UUID | Required; FOREIGN KEY -> product ON DELETE RESTRICT; NOT NULL | 681f3b5a-bebf-4e46-954b-ece1bf686569 |
| product_name | Copy of the product name at Place Order (BR-020) | VARCHAR(150) | Required; NOT NULL | "Holcim Portland Cement Type 1P 40kg" |
| specifications | Immutable purchased-product snapshot containing the product specifications, sale unit, and pieces per pack at Place Order. Later product edits do not change this snapshot (FRS-S-054– 055; BR-020). | JSONB | Required; NOT NULL. Server copies product.specifications, product.sale_unit, and product.pieces_per_pack into the snapshot at placement. Later product edits must not change this snapshot. | {"product_sp ecs": {"weight_kg" :40,"type":"Ty pe 1P"},"sale_uni t":"bag","piec es_per_pack" :1} |
| quantity | Quantity ordered in the sale unit | INTEGER | Required; NOT NULL; CHECK >= 1 | 20 |
| price_per_pack | Price locked at Place Order | NUMERIC(10,2) | Required; NOT NULL; CHECK > 0 AND <= 1000000 | 245.00 |
| line_total | Quantity x price per pack (server) | NUMERIC(16,2) | Required; NOT NULL; CHECK line_total = quantity * price_per_pack Source type annotation: [P]. | 4900.00 |
| stock_entered | Actual stock entered for a short line on an Out of stock decline; below the ordered quantity (BR-042, BR-047, FRS-S-071) | INTEGER | Optional; NULL allowed; CHECK stock_entered >= 0 AND stock_entered < quantity | (blank) |

## Table 14 payment

**Source:** PDF pages 48, 49.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| payment_id | Payment identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 17b5f3af-ab4c-4730-9002-dbc126c642d5 |
| order_id | Supplier order | UUID | Required; FOREIGN KEY -> order ON DELETE CASCADE; NOT NULL; UNIQUE | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| payment_method | Assigned by fulfillment; nobody chooses it (FRS-B-071) | VARCHAR(16) | Required; NOT NULL; IN ('cash_on_delivery','cash_on_pickup'); server enforces delivery → COD and pickup → COP; immutable after placement. | "cash_on_delivery" |
| amount_due | Exact amount to collect = order total (FRS-B-073) | NUMERIC(16,2) | Required; NOT NULL; CHECK > 0; set from order.total_amount by trigger; must equal it [P] Source type annotation: [P]. | 5350.00 |
| status | Payment status; Release 1 uses Unpaid and Paid only (FRS-B-081, BR-050). Payment failed and refund statuses are Release 2 | VARCHAR(6) | Required; NOT NULL; DEFAULT 'unpaid'; CHECK IN ('unpaid','paid') | "paid" |
| paid_at | Time full cash was recorded | TIMESTAMPTZ | Conditional; required when status='paid'; NULL while unpaid. Set with the successful cash collection in one transaction. | 2026-11-12 05:20:00+00 |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:30:00+00 |
| updated_at | Time of the last change (system, set by trigger [P]) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); server trigger sets now() on every update [P]. | 2026-11-12 05:20:00+00 |

## Table 15 cash_collection

**Source:** PDF pages 49.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| collection_id | Collection identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 3e03942a-0b71-437a-93c9-2fa66742789f |
| order_id | Order; one collection per order so retries create no duplicates (FRS-S-109) | UUID | Required; FOREIGN KEY -> order ON DELETE CASCADE; NOT NULL; UNIQUE | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| cash_received | Cash received from the buyer (FRS-S-106) | NUMERIC(16,2) | Required; NOT NULL; CHECK > 0 Source type annotation: [P]. | 5500.00 |
| change_given | Change given back (FRS-S-106) | NUMERIC(16,2) | Required; NOT NULL; >= 0; change_given <= cash_received; cash_received − change_given = payment.amount_due, enforced by server transaction [P]. Source type annotation: [P]. | 150.00 |
| collected_at | Time recorded (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-12 05:20:00+00 |

## Table 16 problem_report

**Source:** PDF pages 49, 50, 51.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| report_id | Report identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 88980f84-f069-4c9c-9387-4bcec7a384fa |
| order_id | Reported order | UUID | Required; FOREIGN KEY -> order ON DELETE RESTRICT; NOT NULL | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| reason | Reason from the fixed list; change of mind not accepted; not_received only while Awaiting buyer confirmati on (FRS-B-115, BR-096) | VARCHAR(14) | Required; NOT NULL; CHECK IN ('wrong_item','missing_item','damaged_item' ,'defective_item','not_received'); window 7 / 60 days checked by application (BR-098) | "damaged_item" |
| description | Buyer's text; optional (BR-100) | TEXT | Optional; NULL allowed; proposed maximum 1000 characters [P]. | "3 of 20 bags were torn." |
| photo_paths | Up to 3 JPG/PNG photos, 5 MB each, private bucket (FRS-B-116, 119) | TEXT[] | Optional; at most 3 entries; JPG/PNG ≤5 MB each. For wrong_item, damaged_item or defective_item require at least one photo or a nonempty no_photo_reason; server checks private access. | {"reports/88980f84-1.jpg"} |
| no_photo_reason | Reason for "I can't provide a photo" (FRS-B-116; 10 to 200 chars Pending) | VARCHAR(200) | Conditional when the photo exception is used. Proposed length 10–200 remains Pending; do not treat the exact range as approved. | "Phone camera is broken." |
| preferred_remedy | Optional Replace or Refund preference ; a request only, no settlement (FRS-B-117, BR-097) | VARCHAR(7) | Optional; NULL allowed; CHECK IN ('replace','refund') | "replace" |
| status | Report status; Submitted only in Release 1 (FRS-B-118) | VARCHAR(9) | Required; NOT NULL; DEFAULT 'submitted'; CHECK IN ('submitted') | "submitted" |
| created_at | Time the row was created (system) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |

## Table 17 problem_report_item

**Source:** PDF pages 51.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| report_item_id | Report line identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | 5f2d8c61-7a94-4b3e-8c21-9d0e1f2a3b4c |
| report_id | Report | UUID | Required; FOREIGN KEY -> problem_report ON DELETE CASCADE; NOT NULL | 88980f84-f069-4c9c-9387-4bcec7a384fa |
| order_item_id | Affected line, from the same order (application check) | UUID | Required; FOREIGN KEY -> order_item ON DELETE RESTRICT; NOT NULL; UNIQUE (report_id, order_item_id) | 323b33fe-a528-47de-bbb6-86dd2d9ec8fb |

## Table 18 cancellation_request

**Source:** PDF pages 51, 52.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| request_id | Request identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | e3a9b7d2-1c45-4f68-a9b0-c1d2e3f4a5b6 |
| order_id | Accepted order; one request per order (BR-088) | UUID | Required; FOREIGN KEY -> order ON DELETE CASCADE; NOT NULL; UNIQUE | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| reason | Optional reason (FRS-B-090) | VARCHAR(18) | Optional; NULL allowed; CHECK IN ('changed_plans','found_cheaper','ordered_by_mistake','other') | "ordered_by_mistake" |
| status | pending; accepted or declined by the supplier; auto_accepted after 24 h (FRS-S-079) | VARCHAR(13) | Required; NOT NULL; DEFAULT 'pending'; CHECK IN ('pending','accepted','declined','auto_accepted') | "pending" |
| requested_at | Request time; pauses the ready-by clock (FRS-B-086) | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 07:00:00+00 |
| answered_at | Answer or 24-hour timeout time | TIMESTAMPTZ | Optional; NULL allowed; CHECK (status = 'pending' OR answered_at IS NOT NULL) | (blank) |
| ready_by_remaining | Ready-by time left when the request arrived; resumes after a timely decline (FRS-S-074) [P] | INTERVAL | Required; NOT NULL; nonnegative interval. Capture the remaining ready-by time once when the request starts [P]. | 40:45:00 |

## Table 19 notification

**Source:** PDF pages 52, 53.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| notification_id | Notice identifier | UUID | Required; PRIMARY KEY; NOT NULL; DEFAULT gen_random_uuid() [P] | b7e1c2d3-4f5a-4b6c-9d7e-8f9a0b1c2d3e |
| buyer_id | Recipient buyer | UUID | Optional; FOREIGN KEY -> buyer ON DELETE CASCADE; NULL allowed | 44fd5299-0a81-4a6c-809d-8b78f287d37e |
| supplier_id | Recipient supplier | UUID | Conditional; FK → supplier(supplier_id); ON DELETE CASCADE; exactly one of buyer_id and supplier_id must be non-null. | (blank) |
| order_id | Related order (order notices and reminders) | UUID | Optional; FOREIGN KEY -> order ON DELETE CASCADE; NULL allowed | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| permit_id | Related permit (permit reminder or expiry notice) | UUID | Optional; FOREIGN KEY -> business_permit ON DELETE CASCADE; NULL allowed | (blank) |
| event_type | Kind of notice (BR-126, BR-002) [list P] | VARCHAR(32) | Required; NOT NULL; IN ('order_status','order_note','cancellation_request','cancellation_answer','deadline_reminder','report_submitted','payment_updated','permit_reminder','permit_expired','email_changed'). Source type annotation: [P]. | "order_status" |
| order_status | Order status the notice reports (BR-126 names the new state) | VARCHAR(27) | Optional; NULL allowed; same list as order.order_status | "accepted" |
| message | Notice text with order number, state and reason; no buyer contact details (BR-126, FRS-B-110) | VARCHAR(300) | Required; NOT NULL | "Order CNV-2026111 0-0001 was accepted." |
| event_key | Unique key per event or reminder so retries and resumed deadlines send no duplicate (FRS-B-113, BR-126) [P] | VARCHAR(100) | Required; NOT NULL; UNIQUE per recipient and source event/deadline. Include recipient identity so both Buyer and Supplier can receive the same event [P]. | "buyer44:orderdea2:accepted" |
| read_at | Time the recipient opened it [P]; never affects deadlines (BR-126) | TIMESTAMPTZ | Optional; NULL allowed | (blank) |
| created_at | Time the notification was created. | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now() | 2026-11-10 01:15:00+00 |

## Table 20 order_event

**Source:** PDF pages 53, 54, 55.

| Field Name | Description | Data Type | Constraints | Test Data |
| --- | --- | --- | --- | --- |
| event_id | Order event identifier. | UUID | Required; PK; NOT NULL; DEFAULT gen_random_uuid() [P]. | 29104966-32de-4d67-9c8b-9e6dd85c0e4a |
| order_id | Order to which the event belongs. | UUID | Required; FK → order(order_id); ON DELETE RESTRICT; NOT NULL. | dea2e094-e264-4e29-b3f9-be8ec64e0f4c |
| event_type | Type of recorded order action or outcome. | VARCHAR(40) | Required; NOT NULL; IN ('placed','status_changed','delivery_failed','pickup_payment_short','delivery_refused','cash_collected','cancellation_requested','cancellation_answered','stock_restored','problem_reported','order_note','failure_counted'). Source type annotation: [P]. | "delivery_failed" |
| actor_id | Account that performed the action; omitted for system jobs. | UUID | Conditional; FK → auth.users(id); ON DELETE RESTRICT; required for Buyer/ Supplier actions; server derives identity. | f2a6f293-e75d-4084-b7c1-0b4328e08160 |
| actor_role | Role responsible for the recorded event. | VARCHAR(8) | Required; NOT NULL; IN ('buyer','supplier','system'); system requires actor_id NULL; other roles require actor_id. | "supplier" |
| from_status | Order state before a transition; null for non-transition events. | VARCHAR(27) | Optional; same allowed states as order.order_status. | (blank) |
| to_status | Order state after a transition; null for non-transition events. | VARCHAR(27) | Optional; same allowed states as order.order_status. | (blank) |
| attempt_number | Failed delivery attempt number, separate from pickup payment attempts. | SMALLINT | Conditional; 1 or 2 only for delivery_failed; NULL otherwise. Partial UNIQUE(order_id, attempt_number) WHERE event_type='delivery_failed'. | 1 |
| reason_code | Structured reason for the event. | VARCHAR(40) | Conditional; delivery failures use not_home_or_unreachable, payment_short, vehicle_problem, weather_or_road, goods_damaged or other. Pickup short-cash uses payment_short. Source type annotation: [P]. | "payment_short" |
| failure_side | Reason attribution for the individual event; final order count is separate. | VARCHAR(8) | Required; NOT NULL; DEFAULT 'none'; IN ('none','buyer','supplier' ). Payment short is buyer-side and never a Supplier failure. | "buyer" |
| details | Permitted note or explanation; never stores credentials or unnecessary Buyer contact details. | TEXT | Optional; validated on the server; access restricted to authorized order parties. | "First delivery failed because full payment was unavailable. " |
| occurred_at | Server time of the action. Delivery failure 1 starts the 72-hour retry window. | TIMESTAMPTZ | Required; NOT NULL; DEFAULT now(); immutable after recording. | 2026-11-12 05:00:00+00 |
| event_key | Deduplicates the same retried action; a genuinely new attempt uses a new key. | VARCHAR(100) | Required; NOT NULL; UNIQUE(order_id, event_key). Generated and verified on the server. Source type annotation: [P]. | "delivery-failed:attempt-1" |

## Before writing migrations

Preserve the source distinction between nullable, conditional, and required fields. Translate each constraint into the appropriate database constraint, transaction, trigger, server validation, or access policy; prose constraints are not automatically enforced by a column type. Define explicit foreign-key target columns and deletion behavior where the source abbreviates them. Quote or deliberately rename the SQL table `order`, which conflicts with a SQL keyword, and update all references consistently if renamed.

Confirm enum spellings and maximum lengths, allowed state transitions, exactly-one-recipient constraints, cross-role mobile uniqueness, role exclusivity, per-Supplier store uniqueness, current-permit partial uniqueness, and order/payment/cash idempotency. The source describes implementation mechanisms, but supplies no tested migrations, RLS policies, or API contracts.

The account age rule remains provisional in dictionary descriptions, while later ERD prose calls retention approved. Keep the distinction between eligibility-policy confirmation and the represented retained field. The ERD overview also both calls order_event group-approved and asks the group to confirm separate-table implementation. Preserve these open decisions rather than silently removing the table or declaring it final.

## Retained pending items

- The product category and item-type seed lists remain Pending.
- The location dataset remains Pending.
- The maximum for max_deliverable_qty is not specified.
- Age-policy confirmation and the order_event adoption wording require clarification as described above.
- The source does not expand `[P]`; preserve the marker until its meaning is confirmed.

Use the source dictionary constraints as design requirements to implement and test. Do not paste these prose constraint cells as executable SQL.
