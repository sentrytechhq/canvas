# B2.1 — implementation and handoff plan

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Dependencies

[S4.1](../S4.1-categories-and-specification/spec.md), [S4.2](../S4.2-product-creation-and-images/spec.md), [B1.5](../B1.5-profile-addresses-and-password-changes/spec.md). Reconcile shared contracts before dependent code. These references may be reciprocal: use one canonical shared service/operation and a joint contract checkpoint rather than treating the graph as a literal build order.

## Sequence

| Step | Owner | Output / completion gate |
|---|---|---|
| 1 Scope/source review | Lead + relevant developer | Confirm spec.md against design references and aligned SRS; decide C14 C25 P01 P02 P03. |
| 2 Contract review | Backend + Database + Frontend | Final request/response schemas, database inputs/results, action/retry errors and UI mapping in backend-spec.md/database-spec.md. |
| 3 Database design | Database | Inspect schema; assign exact migration/data-access paths and execution roles. No duplicate shared records. |
| 4 API implementation | Backend | GET /v1/catalog/products; feature rules enforced; temporary mocks explicitly labelled. |
| 5 Database implementation/integration | Database + Backend | Reviewed changes applied only when authorized; real operations replace mocks and deferred checks run. |
| 6 Frontend connection | Frontend | Existing screens submit agreed inputs and display actual loading/success/errors; no screen recreation. |
| 7 Verification/review | All + Lead | Unpublished items and private permit fields never appear; malformed query cannot alter SQL; no matches returns an empty page with truthful metadata. Record actual evidence; approve merge separately. |

## File assignment before coding

Keep this existing specs folder and its design-spec.md. Proposed API responsibilities are routes/middleware/services/data-access under existing api/src/. Record exact filenames and person assignments during contract review; generic directory suggestions are not exclusive file ownership. DB migrations use supabase/migrations/ when needed. Frontend owner must inspect the matching existing mobile/src/features and app routes and record exact integration files before modifying them.

## Handoffs

Frontend supplies submitted fields/error states. Backend supplies route schemas and required operation references. Database supplies typed signatures, grants, migration state and transaction evidence. Lead records acceptance and unresolved source decisions. Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result.

No implementation is approved by writing this plan. Source resources, existing UI and unrelated local modifications remain intact. Do not commit/push/deploy or apply SQL on the basis of a draft.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [services/search.ts](../../api/src/services/search.ts), [core/pagination.ts](../../api/src/core/pagination.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.

Prerequisites/remaining work: Official catalog/location/synonym data and reviewed current agreements. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Handoff: shared runtime/schema and this feature implementation added → targeted shared/live verification recorded → supply applicable official resources → complete feature API/database negative and parallel checks → connect existing frontend → acceptance review. No commit/push/deployment is implied.
