# CANVAS shared data model and conventions

| Item | Value |
|---|---|
| Status | Established working draft, 18 November 2026. Model/design reference, not applied schema or executable SQL. |
| Owner | Database Developer; Backend reviews operation contracts and Lead coordinates source decisions. |
| Decision boundary | [decision.md](baseline/decision.md) remains Proposed. New physical names/support structures/limits below require their applicable approvals and feature database specification. |

Read with [architecture.md](architecture.md), [security.md](security.md) and [policy.md](policy.md). Resource links/aliases: [decision.md section 2](baseline/decision.md#2-source-key). ZIP ERD and dictionary define entities/fields; DFD maps processes and logical stores; SRS/T1–T3 define stored behavior; A/B/C and ALG/SEC/BM identify supporting operations/indexes. PP/TC govern appropriate access and retention, not invented SQL definitions.

## 1. Starting point and model boundary

Preserved sources: [Data Dictionary](baseline/sources/system-modeling/CANVAS_Data_Dictionary.md), [ERD](baseline/sources/system-modeling/CANVAS_ERD.md), [DFD](baseline/sources/system-modeling/CANVAS_DFD.md), and [Diagram Image Index](baseline/sources/system-modeling/CANVAS_Diagram_Image_Index.md). The package retains assets and original PDF/draw.io files at their original relative paths.

A prior metadata-only inspection in this conversation found no public application tables in canvas-dev. This is dated evidence, not a current deployment guarantee. Inspect tables, policies, migration history and existing connection code before every implementation scope. Never infer schema from the presence of config.toml or a working plugin.

The ZIP describes 20 application tables, 189 fields and 30 listed foreign-key relations, plus the managed auth.users reference. Supabase-managed tables are not application migrations to recreate. Detailed source definitions must be consulted in each feature; overview ERD boxes intentionally omit fields. A field marked [P] does not imply approved SQL: the source does not define that marker (P05).

## 2. Business entity inventory

Source singular names are retained here. C27 proposes physical orders for source order; do not mix both names in implementation.

| Entity | Main relationship/ownership | Integrity purpose |
|---|---|---|
| buyer | buyer_id references auth.users.id | Buyer profile, protected DOB and normalized mobile. |
| supplier | supplier_id references auth.users.id | Supplier profile; exclusive application role per identity. |
| business_permit | Many retained permits per Supplier | One current permit; private object/expiry history. |
| terms_acceptance | Exactly one Buyer or Supplier owner | Document type/version/time; retained acceptances. |
| store | Unique Supplier owner | One unpublished draft carried from registration; publication prerequisites. |
| store_hours | Optional per-Store day records | Unique Store/day; valid open/Closed representation. |
| delivery_settings | At most one per Store during setup | Fulfillment offers and 0–14 calendar lead days. |
| delivery_zone | Belongs to settings | Fee and service areas; one area in one zone per Store. |
| product | Belongs to Store | Specifications, sale unit/pack, exact price, stock and delivery cap. |
| delivery_address | Belongs to Buyer | Saved location used for eligibility; placed-order copy persists independently. |
| cart_item | Buyer + product | Unique Buyer/product, positive whole sale-unit quantity; no stock reservation. |
| order | Buyer + Store, optional saved-address reference | One Supplier transaction; snapshots, status, reasons, deadlines and stock guards. |
| order_item | Order + retained product reference | Immutable product/specification/sale-unit/pack/price snapshots. |
| payment | Unique Order | Exactly one created with each placed order; assigned cash method, amount and Paid/Unpaid. |
| cash_collection | Unique Order | At most one successful collection; exact retained cash. |
| problem_report | Belongs to Order | Distinct eligible Submitted reports, reason/photos/optional preference. |
| problem_report_item | Report + purchased order item | Unique pair; same-order item association. |
| cancellation_request | Unique Order | At most one post-acceptance pre-Ready request and remaining ready-by duration. |
| notification | Exactly one Buyer/Supplier recipient | Authorized notice, optional order/permit, recipient-aware deduplication. |
| order_event | Order, optional Auth actor | Events/attempts distinct from final status/count; C26 records the adoption ambiguity. |

## 3. Logical-to-physical crosswalk

| DFD store | Model entities |
|---|---|
| D1 Buyer Accounts | buyer and Buyer terms_acceptance |
| D2 Supplier Accounts | supplier, business_permit and Supplier terms_acceptance |
| D3 Stores | store, store_hours |
| D4 Delivery Settings | delivery_settings, delivery_zone |
| D5 Products | product |
| D6 Delivery Addresses | delivery_address |
| D7 Cart Items | cart_item |
| D8 Orders | order, order_item; order_event is the documented editorial history crosswalk to confirm |
| D9 Payments | payment |
| D10 Cash Collections | cash_collection |
| D11 Problem Reports | problem_report, problem_report_item |
| D12 Cancellation Requests | cancellation_request |
| D13 Notifications | notification |

Logical stores are not one-to-one SQL tables. Repeated panels show the same table. Auth/session/worker/audit infrastructure is not another human actor or mandatory new business DFD level.

## 4. Shared types and constraints

- UUID keys and explicit referenced columns; server-issued IDs for application records. Profile key equals managed Auth identity. Do not alter managed Auth internals to implement application fields.
- TIMESTAMPTZ for instants stored/compared consistently in UTC; Asia/Manila for calendar lead-day/permit-date interpretation. DATE for DOB/permit dates. Fixed durations such as 72/168 hours must not be confused with arbitrary end-of-day cutoffs.
- Source names use snake_case. C27's proposed orders rename needs a mapping in every affected migration/query/spec. Source [P] annotations remain metadata, never SQL type suffixes.
- Preserve source nullability and conditional fields. Publication requirements can apply to incomplete draft rows without making every draft field NOT NULL at registration.
- Use source NUMERIC precision/scale for money. C23 proposes two-decimal API strings/exact centavo arithmetic. Totals are server-calculated; database constraints validate applicable local equalities and protected operations validate cross-row totals.
- Quantities are whole listing sale units. pieces_per_pack is positive; price is per pack. No R1 unit conversion or partial acceptance. Enforce accepted source limits; P04's delivery maximum and report explanation limits remain proposed.
- Normalize account mobile to +639XXXXXXXXX from accepted 09/+639 inputs. Email comparison is case-insensitive. Enforce mobile uniqueness and role exclusivity across profile tables using a concurrency-safe design, not separate uniqueness constraints or preflight reads alone.
- Require exactly one terms/notice owner, one current permit, unique store ownership, same-order report-item links, and one successful cash collection. Foreign keys alone do not enforce every workflow/cardinality.
- Source ON DELETE behavior must be reviewed against history/retention. A CASCADE does not authorize an endpoint to delete records. Retain ordered products/snapshots and private permit history under policy.md.

## 5. State and time representation

The proposed canonical order vocabulary (C05) is awaiting_acceptance, accepted, ready_for_delivery, out_for_delivery, ready_for_pickup, awaiting_buyer_confirmation, completed, cancelled and declined. Keep Preparing internal to Accepted and delivery failure in history. payment uses unpaid/paid; reports submitted; requests pending/accepted/declined/auto_accepted. Exact enum spellings remain subject to feature cross-check and approved mapping.

| Clock | Source behavior / representation |
|---|---|
| Supplier response | placed_at +24 hours; no stock restoration on unanswered unaccepted order. |
| Preparation | accepted_at + snapshotted calendar lead days +24 hours; paused by pending cancellation. |
| Cancellation response | requested_at +24 hours; accepted or silence cancels/restores once; timely decline resumes captured remaining duration. |
| First delivery outcome | ready_at +72 hours; dispatch does not restart. |
| Redelivery | First failed delivery event +72 hours; one retry; no deadline restart. |
| Pickup | ready_at +168 hours. |
| Completion | delivered_at +72 hours, or +168 with applicable report. delivered_at covers both delivery and pickup in this model. |
| Reports | Seven days wrong/missing/damaged; 60 days defective; Not received only while Awaiting Buyer Confirmation. |
| Permit | Expiry is a Philippine calendar date; expired on the following local date. |

A valid business action at equality is timely under the aligned SRS. C04 proposes checking actual database clock after acquiring locks; that interpretation is not automatically approved by the SRS's general wording. Capture authoritative timestamps once per operation and use them consistently across effects.

## 6. Transaction contracts and support-schema proposals

| Operation | Required atomic result |
|---|---|
| Supplier application records | Profile, initial acceptance records and unpublished named Store consistent. Managed Auth/file setup needs staged retry/compensation across services. |
| Place checkout | All selected Supplier orders, lines, payments and required in-database events/notices, or none. No deduction. |
| Accept | Lock/recheck every line; deduct all or none; acceptance and stock/history together. |
| Decline out-of-stock | Whole decline and only marked valid stock corrections together. No reversal of nonexistent deductions. |
| Answer/expire cancellation | Request result, order change, restore-once and related effects together; decline resumes saved time. |
| Cash handover | Exact cash record + Paid + handover timestamp + Awaiting Buyer Confirmation together. |
| Report versus complete | Serialize on the same order; report/lines and deadline effects agree with current state. |
| Restock | Authorized eligible cause; actual deduction reference; unique reversal; quantities and history together. |

Proposed support structures under C15/C26/C27 and P08: email_challenges, verified_sessions, trusted identity/mobile registry, inventory_movements, request_idempotency, security audit/head/checkpoints and durable delivery intent/outbox. These are responsibilities, not finalized column definitions or an instruction to create every table now. Specify typed operations, identities, failure results and migrations per feature. Existing source order timestamps do not replace a reviewed concurrency-safe reversal contract.

P08 proposes a 24-hour response replay window, payload digest binding and 409 for changed payload. The actual key issuance/expiry/tombstone design must reject unsafe expired-key reuse even after replay cleanup. The order's per-Store unique key alone does not define whole-checkout replay semantics.

## 7. Index/access conventions

Plan indexes from actual operations: owner + status/history; active deadline predicates; order event time/type; report joins; recipient unread/listing; current-permit uniqueness; normalized account/Store uniqueness; catalog filter/trigram retrieval. Record query purpose and constraints in database-spec.md. Do not claim an index improves performance without measurement.

Restrict ordinary direct-client access to protected tables and functions. Define RLS/grants for the actual runtime role, private-object policies and server-mediated projections. Sensitive snapshots persist for history but are masked from Suppliers after terminal status. Test policies with intended roles, not only an administrator connection.

## 8. Migration and recovery workflow

1. Read current feature contracts and inspect canvas-dev schema/migration metadata without unrelated user records.
2. Confirm prerequisites, source mapping and exact target objects; classify any data migration or destructive effect separately.
3. Create versioned SQL under supabase/migrations/ with the agreed tooling. Define constraints, indexes, policies/functions and required seed provenance in the same review scope.
4. Review SQL against the typed backend operation contract, security.md and policy.md. Rehearse where available; define recovery appropriate to the change.
5. Apply only authorized migrations to the agreed development target. Preserve matching SQL/identity in Git and hosted history; reconcile plugin/CLI differences rather than inventing history.
6. Run controlled valid/invalid, owner/role, duplicate, concurrent, rollback and restart checks. Replace API database mocks and record actual results.
7. Use follow-up migrations for applied changes. Never rewrite teammates' applied history. Record identifiers/environment and remaining blockers in verification.md.

No migrations are applied by creating this file. Git pull does not apply SQL. Backup requires database and Storage object recovery; restoring SQL alone does not restore files. P13 recovery/retention proposals need actual evidence.

## 9. Pending data gates and maintenance

P01/P02/P03: catalog/location/synonym seeds require version, owner, provenance and accepted scope; sample Cavite entries are examples, not dataset approval. P04: max delivery/report bounds need approval. P05: [P] interpretation remains unknown. C19/P09/P10: retention, contact and publication readiness remain separate from schema persistence.

data.md maintains shared model/conventions. The feature database-spec.md contains complete changed fields, precise constraints, grants, typed operation signatures, indexes, migrations and fixtures. Update shared entities by reference; do not duplicate full dictionaries across backend/database files. Record decisions and evidence through baseline sources/alignment/traceability without altering original resources silently.


## Implementation linkage — 18 November 2026

The approved backend/database implementation now has concrete code and applied canvas-dev migrations. See [implementation report](backend-implementation-report.md), [API contract](backend-api-contract.md), [verification evidence](backend-verification.md) and [47-feature status map](backend-feature-status.json). This does not certify frontend acceptance, public policy approval, official dataset contents, legal retention periods or production readiness. Original source qualifications remain in force.

## Phase 1 integration — 18 November 2026

The locations endpoint reads the configured version of the location dataset. Address, Store and fulfillment writes validate the applicable selections. Product forms and Buyer filters use the catalog definitions endpoint. See the [Phase 1 integration checkpoint](phase-1-integration.md) for completed checks and open acceptance.


## Reference-data import — 18 November 2026

The importer validates provenance and row contracts, serializes imports by kind/version, rejects conflicting installed rows and preserves earlier versions. No operational dataset was installed. PSGC codes are retained in the input files and are not yet persisted in the existing name-based table. See [reference-data.md](reference-data.md).
