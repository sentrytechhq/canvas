# B4.4 — backend/API specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

References: [feature](spec.md), [existing UI](design-spec.md), [database operations](database-spec.md).

## Proposed API surface

- `POST /v1/buyer/checkout/quote`
- `POST /v1/buyer/checkouts`

These route names are proposed, not existing endpoints. Shared routes delegate to the named owning feature; do not create duplicate controllers, counters or competing contracts for each role. Query variants extend the owning read operation.

## Request and authorization

Inputs: **selected cart IDs,fulfillment/address,quote acknowledgments,agreement versions; Idempotency-Key**. Define exact JSON/multipart field types, required/optional fields, bounds and examples during contract review; this draft does not pretend a prose list is a finalized JSON schema. Reject unknown mutation fields, client-selected role/owner, SQL sort fragments and unsupported operations. Verify trusted caller and ownership appropriate to each route; pre-login auth operations use restricted contexts rather than require an existing verified session.

## Service sequence

1. Parse and validate the specific request; apply route and challenge budgets where relevant.
2. Resolve trusted identity/context, role and related-record ownership.
3. Execute the required contract in [database-spec.md](database-spec.md), operation label **op_b4_4**. This is a local planning label, not a required SQL function name.
4. Enforce feature rules: Recompute all groups server-side; acknowledge current price/fee changes; create all selected Supplier orders or none with immutable snapshots, Awaiting Acceptance and Unpaid; no deduction.
5. Return the allowed projection. Emit durable side-effect intent where required; never run external SMTP/Storage work while holding business locks.
6. Handle failure/retry: One invalid group rolls back every group; simultaneous identical keys yield one checkout; changed payload cannot reuse same key; lost response replays committed IDs.

## Proposed response/error convention

Read: 200 with an allowlisted object or page {items,nextCursor}; creation: 201 only after successful committed creation; asynchronous registration/challenge delivery: 202 with an opaque context and truthful delivery state, never a code/token secret; completed action: 200 or 204 as fixed per route during review. Do not apply these statuses blindly to every route; endpoint-specific bodies/examples must be agreed before implementation.

Errors use {error:{code,message,fieldErrors?,requestId}} without stack/SQL/secrets. Proposed mappings: 400 malformed input; 401 missing/ended auth; 403 wrong role; privacy-safe 404 for inaccessible objects; 409 stale state, duplicate or changed idempotency payload; 422 domain validation; 429 limits with safe retry information; 503 unavailable dependency. Registration duplicate-contact feedback follows the documented enumeration limitation; login/recovery stays generic. Fix exact codes and UI field mapping together with Frontend.

## Persistence and integration boundary

Data involved: order,order_item,payment,product,cart_item,terms_acceptance; proposed request_idempotency/outbox/audit. Mutation and required related in-database effects use the agreed atomic operation; provider/external effects require staged retry/compensation where applicable. Shared owners: [B4.1](../B4.1-add-product-and-view-cart/spec.md), [B4.2](../B4.2-quantity-removal-and-fulfillment-choice/spec.md), [B4.3](../B4.3-delivery-information/spec.md), [B4.5](../B4.5-cash-payment/spec.md). C/P decisions: C01 C11 C12 C23 C27 P08 P09.

Use existing api/src/server.ts and inspect current clients/transport before adding code. Proposed implementation under api/src/routes, services and data access requires exact owner/file assignments in plan.md. No secrets in examples or EXPO_PUBLIC values.

## Implementation readiness gate

Resolve exact per-route schemas/status bodies, source clauses, operation signatures, shared owner agreement, relevant C/P approvals, retry/timeout behavior and target paths. Temporary database mocks may exercise API behavior but cannot establish database/security correctness. Planned cases are in [verification.md](verification.md).


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/commerce.ts](../../api/src/routes/commerce.ts), [services/commerce.ts](../../api/src/services/commerce.ts), [services/quotes.ts](../../api/src/services/quotes.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed.

Prerequisites/remaining work: Published policy versions/real catalog; concurrency and frontend acceptance. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The route-local Zod schemas in the linked implementation define exact development inputs, types, bounds and allowed fields. IDs/read projections and errors follow the shared API contract. Original proposed paths are implemented directly or delegated through routes/aliases.ts; no duplicate role-specific auth engines were created.
