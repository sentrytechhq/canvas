# B1.2 — planned verification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Reference [spec.md](spec.md), [backend-spec.md](backend-spec.md), [database-spec.md](database-spec.md) and existing design-spec.md. The cases below are derived local scenarios, not newly assigned official AC identifiers. Exact source links must be confirmed during review.

| Check | Owner | Expected | Actual/evidence | Status |
|---|---|---|---|---|
| V1 Eligible flow | Frontend + Backend + Database | Password login permits challenge operations only; six digits/five minutes; purpose/session binding; resend 60s and three sends/15min; five failures and 15min cooldown; atomic one-use consumption. | Not executed | Planned |
| V2 Feature edge/race | Backend + Database | Password-only, expired, replaced, reused and cross-session codes cannot authorize protected requests; resend limits survive retries. | Not executed | Planned |
| V3 Ownership/role | Backend + Database | Wrong caller/object relationship denied with no private disclosure or write. Auth public operations use restricted context instead of requiring prior login. | Not executed | Planned |
| V4 Validation boundaries | Frontend + Backend | Inputs email,password; code,purpose; opaque challenge identifier enforce approved types/bounds; invalid fields map to recoverable UI feedback. | Not executed | Planned |
| V5 Retry/stale request | Backend + Database | No duplicate effect or clock extension; authoritative current/replayed result; read-only features remain side-effect free. | Not executed | Planned |
| V6 Dependency failure | Backend + Database | DB/provider/network failure is distinguished from empty/zero/success; no partial committed business outcome. | Not executed | Planned |
| V7 Protected storage/projection | Database + Backend | No secret/raw code; private files/contacts appear only under approved access and lifecycle rules; actual runtime roles tested. | Not executed | Planned |
| V8 Existing UI integration | Frontend | Existing loading, submitting, success/error/offline states use real responses; test fixtures/mocks clearly identified. | Not executed | Planned |
| V9 Source/decision review | Lead | Confirm cited SRS/AC meaning, C15 C16 C17 C22 P06 P07, shared contract owners, and any approved deviations. | Not executed | Planned |

## Execution record

For each executed check record exact build/commit, environment, migration IDs, controlled fixtures, starting state, request/server time where relevant, expected and actual result, sanitized evidence, cleanup and retest. Do not attach actual credentials, codes, permits or user contact data.

Boundary/concurrency cases must be specialized before execution: select relevant valid minimum/maximum and outside values; action before/equal/after due time when this feature has a clock; concurrent competing mutation and rollback checks when it changes state. Mark irrelevant cases Not applicable with a reason, never Passed without running.

## Review blockers

Exact endpoint request/response examples, operation types, source crosswalk confirmation, relevant proposed decisions and target implementation paths remain to be completed in contract review. This is a feature-specific planning draft, not a claim that every endpoint is implementation-ready. No tests or migrations were run by preparing these documents.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [app.ts](../../api/src/app.ts), [core/security.ts](../../api/src/core/security.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Code-digest and HTTP access-denial tests passed. Actual delivery, attempt/cooldown/session integration remains open.

Prerequisites/remaining work: Controlled real mailbox verification. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Global evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.

## Phase 1 integration checkpoint — 18 November 2026

**Feature acceptance remains open.** Sign-in and email challenge use server-issued tokens and verified sessions for both roles.

Open evidence. Valid, invalid, expired and resend flows on a device. Real mailbox receipt and session limits.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Buyer registration device evidence — 18 November 2026

The Project Lead reported success and supplied screenshots of the registration-success screen followed by Shop. An independent canvas-dev query scoped to the controlled account confirmed a saved Buyer, two agreement acceptances, an unrevoked verified session, and a delivered and consumed registration challenge. This verifies the observed successful registration and code flow with persistence. Duplicate contacts, invalid/expired codes, resend, recovery and logout remain open.

The Shop screenshot shows a loading state. A separate aggregate query found zero products. Final catalog empty/error rendering was not observed and remains open.


## Sign-in latency checkpoint — 18 November 2026

The Project Lead confirmed fresh sign-in and supplied the final empty Shop state. Recent account-scoped challenge metadata showed login issue-to-email-acceptance intervals of 8.19 and 7.87 seconds. A separate database probe measured 1734 ms for its first query and 251, 311 and 223 ms for subsequent queries. These are partial timings, not full end-to-end login measurements.

Verification email now uses a reusable pooled Nodemailer transport with bounded timeouts and requires recipient acceptance before marking delivery. API type checking, build and all 35 regression tests passed. The owned local API was restarted to load the change. Improvement must be measured on subsequent sends; the first connection still incurs setup. Password authentication, verification, rate limits and role/session checks remain enforced.
