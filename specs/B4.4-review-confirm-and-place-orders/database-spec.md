# B4.4 — database specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

References: [feature](spec.md), [backend caller](backend-spec.md), [shared model](../../docs/data.md), [dictionary](../../docs/baseline/sources/system-modeling/CANVAS_Data_Dictionary.md), [ERD](../../docs/baseline/sources/system-modeling/CANVAS_ERD.md).

## Objects and prerequisites

Required model/support areas: **order,order_item,payment,product,cart_item,terms_acceptance; proposed request_idempotency/outbox/audit**. Source order maps to proposed physical orders only if C27 is adopted. auth.users is managed; no application password table. Inspect current canvas-dev schema/migration history before selecting changes; the earlier empty-public observation is not a current guarantee.

Dependencies: [B4.1](../B4.1-add-product-and-view-cart/spec.md), [B4.2](../B4.2-quantity-removal-and-fulfillment-choice/spec.md), [B4.3](../B4.3-delivery-information/spec.md), [B4.5](../B4.5-cash-payment/spec.md). Reuse existing tables/operations from those features. A read-only projection or derived screen does not justify a new table. Shared technical records are created by their designated owning feature and referenced here.

## Proposed operation contract: op_b4_4

| Contract element | Draft definition |
|---|---|
| Caller | Trusted backend with verified actor/role or explicitly restricted auth/test context. Never accept an unchecked actor ID from the client. |
| Inputs | selected cart IDs,fulfillment/address,quote acknowledgments,agreement versions; Idempotency-Key. SQL types/nullability and exact signature must be finalized against source fields and backend schemas. |
| Preconditions | Ownership, required source records, current eligibility, state and server deadline where applicable. |
| Required behavior | Recompute all groups server-side; acknowledge current price/fee changes; create all selected Supplier orders or none with immutable snapshots, Awaiting Acceptance and Unpaid; no deduction. |
| Result | Allowed record/page or committed action receipt with current state/IDs; no password/code/privileged credential. Define exact result columns before coding. |
| Failure result | Typed validation, access, conflict, expiry or unavailable outcome mapped by backend; no success result for a failed commit. |
| Feature invariant | One invalid group rolls back every group; simultaneous identical keys yield one checkout; changed payload cannot reuse same key; lost response replays committed IDs. |

## Constraints, transactions and access

Use dictionary field definitions for changed entities; list each actual changed column/type/default/nullability/constraint in the reviewed migration design before implementation. This draft deliberately does not invent a complete new DDL schema.

Recheck eligibility and related ownership inside the mutation transaction. Required state/history/financial/inventory effects commit together or none. Lock shared order/inventory rows consistently. For managed Auth/Storage/email, specify recovery instead of claiming cross-service atomicity.

Enforce unique/foreign/check conditions applicable to these records, including same-order relations and recipient/owner exclusivity when present. RLS/grants must describe the actual execution role; privileged backend access still needs explicit service authorization. Private paths never grant access. Retention and ON DELETE constraints must preserve placed snapshots and required history.

## Queries, indexes and concurrency

Index actual ownership/filter/join/deadline paths used by the proposed routes; justify each index with the operation, not by adding all possible indexes. Review explain/timing evidence against controlled data. Use stable cursor ties for paged reads. Assign mutation replay keys or uniqueness appropriate to the action. Identical retries must not repeat effects; C/P expiry and changed-payload behavior requires approval. Serialize competing state changes; errors roll back related business writes.

## Migration plan and verification

1. Record actual existing objects and dependency migrations; identify feature-owned versus reused structures.
2. Finalize explicit changed-field table, typed signatures, constraints/indexes, grants/policies and safe fixture cleanup.
3. Prepare versioned SQL in supabase/migrations/ only if this feature changes schema/functions/indexes/policies. If none, record that result with a reason after inspection.
4. Review against backend-spec.md, data.md, security.md and policy.md; define backup/recovery for the actual change.
5. Apply only within authorized scope to canvas-dev, preserving repository/hosted migration identity. No hosted application is authorized by this draft.
6. Verify valid/invalid/unauthorized, retry, race and rollback behavior with intended runtime roles. Record actual migration IDs and results in verification.md.

Pending: C01 C11 C12 C23 C27 P08 P09; exact columns/SQL signatures, grants and migration identities remain implementation-readiness review items.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/commerce.ts](../../api/src/routes/commerce.ts), [services/commerce.ts](../../api/src/services/commerce.ts), [services/quotes.ts](../../api/src/services/quotes.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed.

Prerequisites/remaining work: Published policy versions/real catalog; concurrency and frontend acceptance. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The planning operation label is not a deployed SQL function. Atomic operations use the linked PostgreSQL transaction services and versioned constraints/triggers. Direct anon/authenticated application-table grants are denied with RLS enabled; Express is the gateway. Preserve managed Auth/Storage ownership and historical rows.
