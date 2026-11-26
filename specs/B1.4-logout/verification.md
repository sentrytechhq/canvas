# B1.4 — planned verification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Reference [spec.md](spec.md), [backend-spec.md](backend-spec.md), [database-spec.md](database-spec.md) and existing design-spec.md. The cases below are derived local scenarios, not newly assigned official AC identifiers. Exact source links must be confirmed during review.

| Check | Owner | Expected | Actual/evidence | Status |
|---|---|---|---|---|
| V1 Eligible flow | Frontend + Backend + Database | End current session and verification; clear protected device state; repeated logout returns harmless completion without revoking another user. | Not executed | Planned |
| V2 Feature edge/race | Backend + Database | Reused access after logout is denied even before old JWT expiry; duplicate logout has no cross-account effect. | Not executed | Planned |
| V3 Ownership/role | Backend + Database | Wrong caller/object relationship denied with no private disclosure or write. Auth public operations use restricted context instead of requiring prior login. | Not executed | Planned |
| V4 Validation boundaries | Frontend + Backend | Inputs authenticated current session; no caller-selected accountId enforce approved types/bounds; invalid fields map to recoverable UI feedback. | Not executed | Planned |
| V5 Retry/stale request | Backend + Database | No duplicate effect or clock extension; authoritative current/replayed result; read-only features remain side-effect free. | Not executed | Planned |
| V6 Dependency failure | Backend + Database | DB/provider/network failure is distinguished from empty/zero/success; no partial committed business outcome. | Not executed | Planned |
| V7 Protected storage/projection | Database + Backend | No secret/raw code; private files/contacts appear only under approved access and lifecycle rules; actual runtime roles tested. | Not executed | Planned |
| V8 Existing UI integration | Frontend | Existing loading, submitting, success/error/offline states use real responses; test fixtures/mocks clearly identified. | Not executed | Planned |
| V9 Source/decision review | Lead | Confirm cited SRS/AC meaning, C15 C17 P06, shared contract owners, and any approved deviations. | Not executed | Planned |

## Execution record

For each executed check record exact build/commit, environment, migration IDs, controlled fixtures, starting state, request/server time where relevant, expected and actual result, sanitized evidence, cleanup and retest. Do not attach actual credentials, codes, permits or user contact data.

Boundary/concurrency cases must be specialized before execution: select relevant valid minimum/maximum and outside values; action before/equal/after due time when this feature has a clock; concurrent competing mutation and rollback checks when it changes state. Mark irrelevant cases Not applicable with a reason, never Passed without running.

## Review blockers

Exact endpoint request/response examples, operation types, source crosswalk confirmation, relevant proposed decisions and target implementation paths remain to be completed in contract review. This is a feature-specific planning draft, not a claim that every endpoint is implementation-ready. No tests or migrations were run by preparing these documents.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [app.ts](../../api/src/app.ts), [core/security.ts](../../api/src/core/security.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Typechecked. Repeated logout/provider revocation and device-state clearing integration remain open.

Prerequisites/remaining work: Frontend device-state integration. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Global evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.

## Phase 1 integration checkpoint — 18 November 2026

**Feature acceptance remains open.** Sign-out requests server revocation and clears device session.

Open evidence. Verify token rejection after sign-out and app restart.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Authentication and loading checkpoint — 18 November 2026

Extended the shared mobile request timeout through response body parsing. Previously it ended after headers arrived. Controlled transport checks passed for empty catalog JSON, preservation of API validation errors, aborted body parsing and 204 logout responses. Mobile TypeScript and targeted lint passed. These transport checks do not establish the cause of the earlier Shop screenshot or prove device logout.

Next device evidence is Account sign-out, return to sign-in, and a fresh password-plus-email-code login. Recovery must be exercised through the app with private user password entry.


## Sign-out connectivity diagnosis — 18 November 2026

The device reported NETWORK while signing out. Both loopback and configured LAN health requests failed with ECONNREFUSED. No API listener was available on port 3000. Restarted the existing built API as an independent hidden background process. Loopback and LAN health then returned 200. An unauthenticated POST to the live logout endpoint returned 204, verifying route reachability and its repeat/no-session contract. Actual Buyer session revocation remains pending the device retry. The previous code/body timeout fix did not establish or correct this server-lifecycle cause.


Buyer logout device retry succeeded per the Project Lead. An independent canvas-dev read of the most recently active session for the controlled account confirmed revoked_at is set and verified_at is cleared. Successful device logout and server revocation are verified. A fresh sign-in and purpose-bound login code remain the next device checks.
