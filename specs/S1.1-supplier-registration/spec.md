# S1.1 supplier registration — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Supplier. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Unique normalized account contacts and case-insensitive Store name; provisional adult representative; private permit <=10MB valid date; one unpublished named Store; separate supplier terms; auto-approval is not permit verification.

## Inputs and boundaries

Proposed inputs: email,mobile,dateOfBirth,password,passwordConfirmation,storeName,permit,expiryDate,acceptances. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Pre-login registration/recovery routes have a narrow allowlist; protected business routes require completed Canvas verification.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Unique normalized account contacts and case-insensitive Store name; provisional adult representative; private permit <=10MB valid date; one unpublished named Store; separate supplier terms; auto-approval is not permit verification. |
| Feature-specific edge | Duplicate/concurrent contacts or name cannot provision duplicates; uploaded files stay private; incomplete Auth/file/SQL setup is recoverable; code gate still required. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [B1.1](../B1.1-buyer-registration/spec.md), [B1.2](../B1.2-login-and-email-code-verification/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C15 C18 C20 C24 C27 P09**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-S-001 (FR-SC-S-002 OCR and FR-SC-S-003 Admin decisions are 2nd Semester) |
| User story | US-S-001 Supplier Registration |
| Acceptance criteria | AC-S-001 to AC-S-008, AC-S-013 to AC-S-017, AC-S-158 to AC-S-160 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/supplier-registration.ts](../../api/src/routes/supplier-registration.ts), [services/files.ts](../../api/src/services/files.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open.

Prerequisites/remaining work: Reviewed Terms/Privacy/Supplier Terms versions. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
