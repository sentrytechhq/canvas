# S5.2 — implementation and handoff plan

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Dependencies

[S5.1](../S5.1-order-visibility/spec.md), [S4.4](../S4.4-price-inventory-and-availability/spec.md), [B5.2](../B5.2-cancellation/spec.md). Reconcile shared contracts before dependent code. These references may be reciprocal: use one canonical shared service/operation and a joint contract checkpoint rather than treating the graph as a literal build order.

## Sequence

| Step | Owner | Output / completion gate |
|---|---|---|
| 1 Scope/source review | Lead + relevant developer | Confirm spec.md against design references and aligned SRS; decide C01 C04 C05 C26 P08. |
| 2 Contract review | Backend + Database + Frontend | Final request/response schemas, database inputs/results, action/retry errors and UI mapping in backend-spec.md/database-spec.md. |
| 3 Database design | Database | Inspect schema; assign exact migration/data-access paths and execution roles. No duplicate shared records. |
| 4 API implementation | Backend | POST /v1/supplier/orders/:orderId/accept; POST /v1/supplier/orders/:orderId/decline; feature rules enforced; temporary mocks explicitly labelled. |
| 5 Database implementation/integration | Database + Backend | Reviewed changes applied only when authorized; real operations replace mocks and deferred checks run. |
| 6 Frontend connection | Frontend | Existing screens submit agreed inputs and display actual loading/success/errors; no screen recreation. |
| 7 Verification/review | All + Lead | Two orders competing for same stock cannot oversell; duplicate acceptance deducts once; shortage does not extend response deadline; accept/cancel race yields one outcome. Record actual evidence; approve merge separately. |

## File assignment before coding

Keep this existing specs folder and its design-spec.md. Proposed API responsibilities are routes/middleware/services/data-access under existing api/src/. Record exact filenames and person assignments during contract review; generic directory suggestions are not exclusive file ownership. DB migrations use supabase/migrations/ when needed. Frontend owner must inspect the matching existing mobile/src/features and app routes and record exact integration files before modifying them.

## Handoffs

Frontend supplies submitted fields/error states. Backend supplies route schemas and required operation references. Database supplies typed signatures, grants, migration state and transaction evidence. Lead records acceptance and unresolved source decisions. Whole-order decision within 24h; stock check/deduction all-or-none; shortage leaves Awaiting Acceptance; decline requires reason and atomic marked-line correction; no new deduction/restoration on decline.

No implementation is approved by writing this plan. Source resources, existing UI and unrelated local modifications remain intact. Do not commit/push/deploy or apply SQL on the basis of a draft.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [services/commerce.ts](../../api/src/services/commerce.ts), [routes/commerce.ts](../../api/src/routes/commerce.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live exact-once whole-order deduction/replay passed. Insufficient multi-line stock/decline correction/concurrency matrix remains open.

Prerequisites/remaining work: Full negative/parallel acceptance scenarios. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Handoff: shared runtime/schema and this feature implementation added → targeted shared/live verification recorded → supply applicable official resources → complete feature API/database negative and parallel checks → connect existing frontend → acceptance review. No commit/push/deployment is implied.
