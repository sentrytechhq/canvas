# S5.2 — planned verification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Reference [spec.md](spec.md), [backend-spec.md](backend-spec.md), [database-spec.md](database-spec.md) and existing design-spec.md. The cases below are derived local scenarios, not newly assigned official AC identifiers. Exact source links must be confirmed during review.

| Check | Owner | Expected | Actual/evidence | Status |
|---|---|---|---|---|
| V1 Eligible flow | Frontend + Backend + Database | Whole-order decision within 24h; stock check/deduction all-or-none; shortage leaves Awaiting Acceptance; decline requires reason and atomic marked-line correction; no new deduction/restoration on decline. | Not executed | Planned |
| V2 Feature edge/race | Backend + Database | Two orders competing for same stock cannot oversell; duplicate acceptance deducts once; shortage does not extend response deadline; accept/cancel race yields one outcome. | Not executed | Planned |
| V3 Ownership/role | Backend + Database | Wrong caller/object relationship denied with no private disclosure or write. Auth public operations use restricted context instead of requiring prior login. | Not executed | Planned |
| V4 Validation boundaries | Frontend + Backend | Inputs request key; decline reason,Other text,marked short lines and actual stock enforce approved types/bounds; invalid fields map to recoverable UI feedback. | Not executed | Planned |
| V5 Retry/stale request | Backend + Database | No duplicate effect or clock extension; authoritative current/replayed result; read-only features remain side-effect free. | Not executed | Planned |
| V6 Dependency failure | Backend + Database | DB/provider/network failure is distinguished from empty/zero/success; no partial committed business outcome. | Not executed | Planned |
| V7 Protected storage/projection | Database + Backend | No secret/raw code; private files/contacts appear only under approved access and lifecycle rules; actual runtime roles tested. | Not executed | Planned |
| V8 Existing UI integration | Frontend | Existing loading, submitting, success/error/offline states use real responses; test fixtures/mocks clearly identified. | Not executed | Planned |
| V9 Source/decision review | Lead | Confirm cited SRS/AC meaning, C01 C04 C05 C26 P08, shared contract owners, and any approved deviations. | Not executed | Planned |

## Execution record

For each executed check record exact build/commit, environment, migration IDs, controlled fixtures, starting state, request/server time where relevant, expected and actual result, sanitized evidence, cleanup and retest. Do not attach actual credentials, codes, permits or user contact data.

Boundary/concurrency cases must be specialized before execution: select relevant valid minimum/maximum and outside values; action before/equal/after due time when this feature has a clock; concurrent competing mutation and rollback checks when it changes state. Mark irrelevant cases Not applicable with a reason, never Passed without running.

## Review blockers

Exact endpoint request/response examples, operation types, source crosswalk confirmation, relevant proposed decisions and target implementation paths remain to be completed in contract review. This is a feature-specific planning draft, not a claim that every endpoint is implementation-ready. No tests or migrations were run by preparing these documents.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [services/commerce.ts](../../api/src/services/commerce.ts), [routes/commerce.ts](../../api/src/routes/commerce.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live exact-once whole-order deduction/replay passed. Insufficient multi-line stock/decline correction/concurrency matrix remains open.

Prerequisites/remaining work: Full negative/parallel acceptance scenarios. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Global evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.

## Phase 1 integration checkpoint — 18 November 2026

**Feature acceptance remains open.** Accept and decline actions send real requests. Out-of-stock decline can send affected quantities.

Open evidence. Device cases, reason UX, concurrent acceptance, stock correction and replay.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).
