# B2.1 — database specification

## Search implementation update — 22 November 2026

SEA-01 uses synchronized, server-only search documents and indexed vocabulary. Product edits and store renames update those derived records in the same database transaction. Structured filters and explicit price sorting remain authoritative.

SEA-02 corrects plausible word-level spelling mistakes from eligible catalog terms and the approved synonym vocabulary. Missing letters and adjacent swaps are supported. Ambiguous corrections, short words and numbers are preserved. The API returns a correction only when the corrected query has eligible results. The mobile correction button updates the query, resets paging and preserves filters and sort.

SEA-03 applies TF-IDF and cosine similarity to the complete eligible matching set before paging. Singular/plural English noun forms are normalized for matching and ranking. Price/name/latest selections override relevance and use product IDs to stabilize ties. The former 500-candidate truncation is removed. This implementation is verified for the approximately 100-product catalog. Larger-scale load performance remains unmeasured.

SEA-04 retains the seventeen directional mappings in canvas-search-synonyms-v2 and returns the applied term/alternative pairs. Mobile search shows those pairs as an explanation. Empty results and dependency failures remain distinct.

Verification and measured limits are recorded in [search verification](../../docs/verification/search-algorithms-2026-11-22.md). Earlier planning descriptions are retained below as the baseline.


**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

References: [feature](spec.md), [backend caller](backend-spec.md), [shared model](../../docs/data.md), [dictionary](../../docs/baseline/sources/system-modeling/CANVAS_Data_Dictionary.md), [ERD](../../docs/baseline/sources/system-modeling/CANVAS_ERD.md).

## Objects and prerequisites

Required model/support areas: **product,store,delivery_settings,delivery_zone**. Source order maps to proposed physical orders only if C27 is adopted. auth.users is managed; no application password table. Inspect current canvas-dev schema/migration history before selecting changes; the earlier empty-public observation is not a current guarantee.

Dependencies: [S4.1](../S4.1-categories-and-specification/spec.md), [S4.2](../S4.2-product-creation-and-images/spec.md), [B1.5](../B1.5-profile-addresses-and-password-changes/spec.md). Reuse existing tables/operations from those features. A read-only projection or derived screen does not justify a new table. Shared technical records are created by their designated owning feature and referenced here.

## Proposed operation contract: op_b2_1

| Contract element | Draft definition |
|---|---|
| Caller | Trusted backend with verified actor/role or explicitly restricted auth/test context. Never accept an unchecked actor ID from the client. |
| Inputs | q,cursor,limit,selectedAddressId. SQL types/nullability and exact signature must be finalized against source fields and backend schemas. |
| Preconditions | Ownership, required source records, current eligibility, state and server deadline where applicable. |
| Required behavior | Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result. |
| Result | Allowed record/page or committed action receipt with current state/IDs; no password/code/privileged credential. Define exact result columns before coding. |
| Failure result | Typed validation, access, conflict, expiry or unavailable outcome mapped by backend; no success result for a failed commit. |
| Feature invariant | Unpublished items and private permit fields never appear; malformed query cannot alter SQL; no matches returns an empty page with truthful metadata. |

## Constraints, transactions and access

Use dictionary field definitions for changed entities; list each actual changed column/type/default/nullability/constraint in the reviewed migration design before implementation. This draft deliberately does not invent a complete new DDL schema.

Use bounded indexed reads and permission-safe projection; no write effects for this feature.

Enforce unique/foreign/check conditions applicable to these records, including same-order relations and recipient/owner exclusivity when present. RLS/grants must describe the actual execution role; privileged backend access still needs explicit service authorization. Private paths never grant access. Retention and ON DELETE constraints must preserve placed snapshots and required history.

## Queries, indexes and concurrency

Index actual ownership/filter/join/deadline paths used by the proposed routes; justify each index with the operation, not by adding all possible indexes. Review explain/timing evidence against controlled data. Use stable cursor ties for paged reads. Repeated reads return current permitted data; cache invalidation must preserve visibility/privacy changes.

## Migration plan and verification

1. Record actual existing objects and dependency migrations; identify feature-owned versus reused structures.
2. Finalize explicit changed-field table, typed signatures, constraints/indexes, grants/policies and safe fixture cleanup.
3. Prepare versioned SQL in supabase/migrations/ only if this feature changes schema/functions/indexes/policies. If none, record that result with a reason after inspection.
4. Review against backend-spec.md, data.md, security.md and policy.md; define backup/recovery for the actual change.
5. Apply only within authorized scope to canvas-dev, preserving repository/hosted migration identity. No hosted application is authorized by this draft.
6. Verify valid/invalid/unauthorized, retry, race and rollback behavior with intended runtime roles. Record actual migration IDs and results in verification.md.

Pending: C14 C25 P01 P02 P03; exact columns/SQL signatures, grants and migration identities remain implementation-readiness review items.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [services/search.ts](../../api/src/services/search.ts), [core/pagination.ts](../../api/src/core/pagination.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.

Prerequisites/remaining work: Official catalog/location/synonym data and reviewed current agreements. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The planning operation label is not a deployed SQL function. Atomic operations use the linked PostgreSQL transaction services and versioned constraints/triggers. Direct anon/authenticated application-table grants are denied with RLS enabled; Express is the gateway. Preserve managed Auth/Storage ownership and historical rows.
