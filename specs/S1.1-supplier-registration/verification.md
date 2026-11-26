# S1.1 — planned verification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Reference [spec.md](spec.md), [backend-spec.md](backend-spec.md), [database-spec.md](database-spec.md) and existing design-spec.md. The cases below are derived local scenarios, not newly assigned official AC identifiers. Exact source links must be confirmed during review.

| Check | Owner | Expected | Actual/evidence | Status |
|---|---|---|---|---|
| V1 Eligible flow | Frontend + Backend + Database | Unique normalized account contacts and case-insensitive Store name; provisional adult representative; private permit <=10MB valid date; one unpublished named Store; separate supplier terms; auto-approval is not permit verification. | Not executed | Planned |
| V2 Feature edge/race | Backend + Database | Duplicate/concurrent contacts or name cannot provision duplicates; uploaded files stay private; incomplete Auth/file/SQL setup is recoverable; code gate still required. | Not executed | Planned |
| V3 Ownership/role | Backend + Database | Wrong caller/object relationship denied with no private disclosure or write. Auth public operations use restricted context instead of requiring prior login. | Not executed | Planned |
| V4 Validation boundaries | Frontend + Backend | Inputs email,mobile,dateOfBirth,password,passwordConfirmation,storeName,permit,expiryDate,acceptances enforce approved types/bounds; invalid fields map to recoverable UI feedback. | Not executed | Planned |
| V5 Retry/stale request | Backend + Database | No duplicate effect or clock extension; authoritative current/replayed result; read-only features remain side-effect free. | Not executed | Planned |
| V6 Dependency failure | Backend + Database | DB/provider/network failure is distinguished from empty/zero/success; no partial committed business outcome. | Not executed | Planned |
| V7 Protected storage/projection | Database + Backend | No secret/raw code; private files/contacts appear only under approved access and lifecycle rules; actual runtime roles tested. | Not executed | Planned |
| V8 Existing UI integration | Frontend | Existing loading, submitting, success/error/offline states use real responses; test fixtures/mocks clearly identified. | Not executed | Planned |
| V9 Source/decision review | Lead | Confirm cited SRS/AC meaning, C15 C18 C20 C24 C27 P09, shared contract owners, and any approved deviations. | Not executed | Planned |

## Execution record

For each executed check record exact build/commit, environment, migration IDs, controlled fixtures, starting state, request/server time where relevant, expected and actual result, sanitized evidence, cleanup and retest. Do not attach actual credentials, codes, permits or user contact data.

Boundary/concurrency cases must be specialized before execution: select relevant valid minimum/maximum and outside values; action before/equal/after due time when this feature has a clock; concurrent competing mutation and rollback checks when it changes state. Mark irrelevant cases Not applicable with a reason, never Passed without running.

## Review blockers

Exact endpoint request/response examples, operation types, source crosswalk confirmation, relevant proposed decisions and target implementation paths remain to be completed in contract review. This is a feature-specific planning draft, not a claim that every endpoint is implementation-ready. No tests or migrations were run by preparing these documents.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/supplier-registration.ts](../../api/src/routes/supplier-registration.ts), [services/files.ts](../../api/src/services/files.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open.

Prerequisites/remaining work: Reviewed Terms/Privacy/Supplier Terms versions. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Global evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.

## Phase 1 integration checkpoint — 18 November 2026

**Feature acceptance remains open.** Registration route gives a truthful unavailable state.

Open evidence. Approved Supplier Terms, permit file selection and staged upload, and real account and OTP evidence.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Supplier agreement integration checkpoint — 18 November 2026

The existing Supplier registration screen presents general Terms, Privacy and separate Supplier agreement consent before fields or permit selection. The Supplier account Legal menu also opens the agreement. Version sup-dev-20261118 supersedes the longer initial identifier and satisfies the existing API limit.

Registration selects an actual permit, creates a capability-bound attempt with three acceptance versions, uploads the permit, submits account details and opens verification after a delivered challenge response. Attempts remain in memory for retries. Durable retry and ambiguous upload recovery remain open.

Local ignored API configuration matches the displayed development version. An already running API must reload configuration. Existing tables support this contract.

Mobile TypeScript and targeted ESLint checks passed. Source assertions confirmed displayed acknowledgement paragraphs match the draft and versions match within the API limit. Actual account persistence, private upload, OTP receipt and device acceptance remain pending.

Reference datasets remain open. Phases 2 and 3 retain separate approval gates.


## Agreement runtime checkpoint — 18 November 2026

A fresh Express process loaded the configured development agreement versions. POST /v1/auth/suppliers/registration-attempts returned 201 for the displayed general Terms, Privacy Notice and Supplier agreement versions. A separate database connection retrieved exactly the three submitted acceptance values from the staged attempt.

This verifies staging and independent retrieval. Final Supplier terms_acceptance rows still require completed registration. One anonymous attempt was retained with normal expiry. No account, permit or email was created by this check.

The initial stale-version test expected 409 and failed that assertion. The existing error contract maps AGREEMENT_VERSION to 422. A targeted retest checks the actual status and error code. See the subsequent result in this record.

PSA official API documentation was checked as a fallback. It requires an access token. The publication workbook and final test area remain outstanding; no data installation occurred.

Targeted retest passed. A stale Supplier version returned HTTP 422 with AGREEMENT_VERSION. Both the valid staging read-back and stale-version rejection are verified against the actual API and canvas-dev.


## Registration upload retry checkpoint — 18 November 2026

The existing registration-attempt API now exposes upload status only when an unexpired attempt and matching capability are supplied. The mobile form checks that status before a retry upload, allowing it to continue after an upload response was lost. Full device interruption testing, competing uploads and recovery across app restarts remain open. Location verification is deferred until Phase 2 prototype data is configured.

Verification passed for API type checking/build, mobile type checking and targeted lint, plus all 35 API regression tests. Actual API-to-canvas-dev checks confirmed upload-status retrieval with a matching capability and a 404 for a wrong capability. One anonymous verification attempt remains until normal expiry. No permit, account or email was created by these checks.


## Authorized mailbox delivery checkpoint — 18 November 2026

The Project Lead supplied a controlled test recipient. A lookup limited to that address found no Auth, Buyer or Supplier account. The configured Gmail/Nodemailer transport submitted a delivery-test message, and SMTP accepted the recipient with zero rejected recipients. Inbox receipt is pending the recipient confirmation. This message carried no verification code. Account registration, OTP issuance/verification and persistence remain pending completion through the app with user-entered details. The recipient address and sender credentials are omitted from this evidence.

Inbox receipt confirmed from the Project Lead screenshot on 18 November 2026. The message subject and displayed content match the authorized CANVAS Phase 1 delivery test. Email transport and inbox receipt are verified. Registration code delivery, expiry and acceptance remain pending the actual registration flow.
