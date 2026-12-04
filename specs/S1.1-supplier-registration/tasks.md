# S1.1 — tasks

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Local task labels below are not official requirement IDs. The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.

| Task | Owner | Dependency / completion condition | Status |
|---|---|---|---|
| LEAD-1 Validate source crosswalk | Project Lead | Read spec.md/design-spec.md; confirm actual SRS/AC titles and relevant C15 C18 C20 C24 C27 P09. | Open |
| CONTRACT-1 Finalize API/data interface | Backend + Database | Agree precise inputs/results/errors for POST /v1/auth/suppliers/registration-attempts; POST /v1/auth/suppliers/register; shared owners [B1.1](../B1.1-buyer-registration/spec.md), [B1.2](../B1.2-login-and-email-code-verification/spec.md). | Open |
| DB-1 Inspect actual prerequisites | Database | Metadata/migration inventory, no unrelated user-record reads; identify reused objects: supplier,store,business_permit,terms_acceptance; managed Auth and proposed identity/challenge/staging. | Open |
| DB-2 Specify and prepare required SQL | Database | Exact column/constraint/index/policy/operation design reviewed; record no schema change if appropriate. | Open |
| BE-1 Implement validated authorized service | Backend | Approved contract; Unique normalized account contacts and case-insensitive Store name; provisional adult representative; private permit <=10MB valid date; one unpublished named Store; separate supplier terms; auto-approval is not permit verification. | Open |
| DB-3 Apply authorized migrations and wire data | Database + Backend | Reviewed SQL only; runtime role grants/real operation tests; mock removal. | Open |
| FE-1 Integrate existing screen behavior | Frontend | Preserve design layout; map actual success/errors; resolve only this feature's design gaps. | Open |
| VERIFY-1 Run feature-specific edge | Relevant developers | Duplicate/concurrent contacts or name cannot provision duplicates; uploaded files stay private; incomplete Auth/file/SQL setup is recoverable; code gate still required. | Open |
| VERIFY-2 Record security/data/UI evidence | All | Complete verification.md with actual environment/build/evidence and failures. | Open |
| LEAD-2 Review completion | Project Lead | Acceptance/source alignment, pending decisions, test evidence and exact changed files; separate commit/push authorization. | Open |


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/supplier-registration.ts](../../api/src/routes/supplier-registration.ts), [services/files.ts](../../api/src/services/files.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open.

Prerequisites/remaining work: Reviewed Terms/Privacy/Supplier Terms versions. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

- [x] Add backend/database implementation and concrete runtime ownership.
- [x] Prepare/apply the shared versioned schema to canvas-dev.
- [x] Record the actual shared/targeted verification boundary.
- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.
- [ ] Connect and verify the existing frontend screens.
- [ ] Project Lead acceptance/source review and remaining external decisions.

## Phase 1 integration checkpoint — 18 November 2026

- [x] Record the Phase 1 integration status.
- Current implementation. Registration route gives a truthful unavailable state.
- [ ] Complete integration and acceptance. Approved Supplier Terms, permit file selection and staged upload, and real account and OTP evidence.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Supplier agreement integration checkpoint — 18 November 2026

The existing Supplier registration screen presents general Terms, Privacy and separate Supplier agreement consent before fields or permit selection. The Supplier account Legal menu also opens the agreement. Version sup-dev-20261118 supersedes the longer initial identifier and satisfies the existing API limit.

Registration selects an actual permit, creates a capability-bound attempt with three acceptance versions, uploads the permit, submits account details and opens verification after a delivered challenge response. Attempts remain in memory for retries. Durable retry and ambiguous upload recovery remain open.

Local ignored API configuration matches the displayed development version. An already running API must reload configuration. Existing tables support this contract.

Mobile TypeScript and targeted ESLint checks passed. Source assertions confirmed displayed acknowledgement paragraphs match the draft and versions match within the API limit. Actual account persistence, private upload, OTP receipt and device acceptance remain pending.

Reference datasets remain open. Phases 2 and 3 retain separate approval gates.


## Registration upload retry checkpoint — 18 November 2026

The existing registration-attempt API now exposes upload status only when an unexpired attempt and matching capability are supplied. The mobile form checks that status before a retry upload, allowing it to continue after an upload response was lost. Full device interruption testing, competing uploads and recovery across app restarts remain open. Location verification is deferred until Phase 2 prototype data is configured.
