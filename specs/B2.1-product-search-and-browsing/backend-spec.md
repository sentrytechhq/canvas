# B2.1 — backend/API specification

## Search implementation update — 22 November 2026

SEA-01 uses synchronized, server-only search documents and indexed vocabulary. Product edits and store renames update those derived records in the same database transaction. Structured filters and explicit price sorting remain authoritative.

SEA-02 corrects plausible word-level spelling mistakes from eligible catalog terms and the approved synonym vocabulary. Missing letters and adjacent swaps are supported. Ambiguous corrections, short words and numbers are preserved. The API returns a correction only when the corrected query has eligible results. The mobile correction button updates the query, resets paging and preserves filters and sort.

SEA-03 applies TF-IDF and cosine similarity to the complete eligible matching set before paging. Singular/plural English noun forms are normalized for matching and ranking. Price/name/latest selections override relevance and use product IDs to stabilize ties. The former 500-candidate truncation is removed. This implementation is verified for the approximately 100-product catalog. Larger-scale load performance remains unmeasured.

SEA-04 retains the seventeen directional mappings in canvas-search-synonyms-v2 and returns the applied term/alternative pairs. Mobile search shows those pairs as an explanation. Empty results and dependency failures remain distinct.

Verification and measured limits are recorded in [search verification](../../docs/verification/search-algorithms-2026-11-22.md). Earlier planning descriptions are retained below as the baseline.


**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

References: [feature](spec.md), [existing UI](design-spec.md), [database operations](database-spec.md).

## Proposed API surface

- `GET /v1/catalog/products`

These route names are proposed, not existing endpoints. Shared routes delegate to the named owning feature; do not create duplicate controllers, counters or competing contracts for each role. Query variants extend the owning read operation.

## Request and authorization

Inputs: **q,cursor,limit,selectedAddressId**. Define exact JSON/multipart field types, required/optional fields, bounds and examples during contract review; this draft does not pretend a prose list is a finalized JSON schema. Reject unknown mutation fields, client-selected role/owner, SQL sort fragments and unsupported operations. Verify trusted caller and ownership appropriate to each route; pre-login auth operations use restricted contexts rather than require an existing verified session.

## Service sequence

1. Parse and validate the specific request; apply route and challenge budgets where relevant.
2. Resolve trusted identity/context, role and related-record ownership.
3. Execute the required contract in [database-spec.md](database-spec.md), operation label **op_b2_1**. This is a local planning label, not a required SQL function name.
4. Enforce feature rules: Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result.
5. Return the allowed projection. Emit durable side-effect intent where required; never run external SMTP/Storage work while holding business locks.
6. Handle failure/retry: Unpublished items and private permit fields never appear; malformed query cannot alter SQL; no matches returns an empty page with truthful metadata.

## Proposed response/error convention

Read: 200 with an allowlisted object or page {items,nextCursor}; creation: 201 only after successful committed creation; asynchronous registration/challenge delivery: 202 with an opaque context and truthful delivery state, never a code/token secret; completed action: 200 or 204 as fixed per route during review. Do not apply these statuses blindly to every route; endpoint-specific bodies/examples must be agreed before implementation.

Errors use {error:{code,message,fieldErrors?,requestId}} without stack/SQL/secrets. Proposed mappings: 400 malformed input; 401 missing/ended auth; 403 wrong role; privacy-safe 404 for inaccessible objects; 409 stale state, duplicate or changed idempotency payload; 422 domain validation; 429 limits with safe retry information; 503 unavailable dependency. Registration duplicate-contact feedback follows the documented enumeration limitation; login/recovery stays generic. Fix exact codes and UI field mapping together with Frontend.

## Persistence and integration boundary

Data involved: product,store,delivery_settings,delivery_zone. No independent business mutation or migration is required merely to add this read projection. Shared owners: [S4.1](../S4.1-categories-and-specification/spec.md), [S4.2](../S4.2-product-creation-and-images/spec.md), [B1.5](../B1.5-profile-addresses-and-password-changes/spec.md). C/P decisions: C14 C25 P01 P02 P03.

Use existing api/src/server.ts and inspect current clients/transport before adding code. Proposed implementation under api/src/routes, services and data access requires exact owner/file assignments in plan.md. No secrets in examples or EXPO_PUBLIC values.

## Implementation readiness gate

Resolve exact per-route schemas/status bodies, source clauses, operation signatures, shared owner agreement, relevant C/P approvals, retry/timeout behavior and target paths. Temporary database mocks may exercise API behavior but cannot establish database/security correctness. Planned cases are in [verification.md](verification.md).


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [services/search.ts](../../api/src/services/search.ts), [core/pagination.ts](../../api/src/core/pagination.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.

Prerequisites/remaining work: Official catalog/location/synonym data and reviewed current agreements. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The route-local Zod schemas in the linked implementation define exact development inputs, types, bounds and allowed fields. IDs/read projections and errors follow the shared API contract. Original proposed paths are implemented directly or delegated through routes/aliases.ts; no duplicate role-specific auth engines were created.
