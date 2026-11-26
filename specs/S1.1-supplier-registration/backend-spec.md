# S1.1 — backend/API specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

References: [feature](spec.md), [existing UI](design-spec.md), [database operations](database-spec.md).

## Proposed API surface

- `POST /v1/auth/suppliers/registration-attempts`
- `POST /v1/auth/suppliers/register`

These route names are proposed, not existing endpoints. Shared routes delegate to the named owning feature; do not create duplicate controllers, counters or competing contracts for each role. Query variants extend the owning read operation.

## Request and authorization

Inputs: **email,mobile,dateOfBirth,password,passwordConfirmation,storeName,permit,expiryDate,acceptances**. Define exact JSON/multipart field types, required/optional fields, bounds and examples during contract review; this draft does not pretend a prose list is a finalized JSON schema. Reject unknown mutation fields, client-selected role/owner, SQL sort fragments and unsupported operations. Verify trusted caller and ownership appropriate to each route; pre-login auth operations use restricted contexts rather than require an existing verified session.

## Service sequence

1. Parse and validate the specific request; apply route and challenge budgets where relevant.
2. Resolve trusted identity/context, role and related-record ownership.
3. Execute the required contract in [database-spec.md](database-spec.md), operation label **op_s1_1**. This is a local planning label, not a required SQL function name.
4. Enforce feature rules: Unique normalized account contacts and case-insensitive Store name; provisional adult representative; private permit <=10MB valid date; one unpublished named Store; separate supplier terms; auto-approval is not permit verification.
5. Return the allowed projection. Emit durable side-effect intent where required; never run external SMTP/Storage work while holding business locks.
6. Handle failure/retry: Duplicate/concurrent contacts or name cannot provision duplicates; uploaded files stay private; incomplete Auth/file/SQL setup is recoverable; code gate still required.

## Proposed response/error convention

Read: 200 with an allowlisted object or page {items,nextCursor}; creation: 201 only after successful committed creation; asynchronous registration/challenge delivery: 202 with an opaque context and truthful delivery state, never a code/token secret; completed action: 200 or 204 as fixed per route during review. Do not apply these statuses blindly to every route; endpoint-specific bodies/examples must be agreed before implementation.

Errors use {error:{code,message,fieldErrors?,requestId}} without stack/SQL/secrets. Proposed mappings: 400 malformed input; 401 missing/ended auth; 403 wrong role; privacy-safe 404 for inaccessible objects; 409 stale state, duplicate or changed idempotency payload; 422 domain validation; 429 limits with safe retry information; 503 unavailable dependency. Registration duplicate-contact feedback follows the documented enumeration limitation; login/recovery stays generic. Fix exact codes and UI field mapping together with Frontend.

## Persistence and integration boundary

Data involved: supplier,store,business_permit,terms_acceptance; managed Auth and proposed identity/challenge/staging. Mutation and required related in-database effects use the agreed atomic operation; provider/external effects require staged retry/compensation where applicable. Shared owners: [B1.1](../B1.1-buyer-registration/spec.md), [B1.2](../B1.2-login-and-email-code-verification/spec.md). C/P decisions: C15 C18 C20 C24 C27 P09.

Use existing api/src/server.ts and inspect current clients/transport before adding code. Proposed implementation under api/src/routes, services and data access requires exact owner/file assignments in plan.md. No secrets in examples or EXPO_PUBLIC values.

## Implementation readiness gate

Resolve exact per-route schemas/status bodies, source clauses, operation signatures, shared owner agreement, relevant C/P approvals, retry/timeout behavior and target paths. Temporary database mocks may exercise API behavior but cannot establish database/security correctness. Planned cases are in [verification.md](verification.md).


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/supplier-registration.ts](../../api/src/routes/supplier-registration.ts), [services/files.ts](../../api/src/services/files.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open.

Prerequisites/remaining work: Reviewed Terms/Privacy/Supplier Terms versions. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The route-local Zod schemas in the linked implementation define exact development inputs, types, bounds and allowed fields. IDs/read projections and errors follow the shared API contract. Original proposed paths are implemented directly or delegated through routes/aliases.ts; no duplicate role-specific auth engines were created.


## Registration upload retry checkpoint — 18 November 2026

The existing registration-attempt API now exposes upload status only when an unexpired attempt and matching capability are supplied. The mobile form checks that status before a retry upload, allowing it to continue after an upload response was lost. Full device interruption testing, competing uploads and recovery across app restarts remain open. Location verification is deferred until Phase 2 prototype data is configured.
