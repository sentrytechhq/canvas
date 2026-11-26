# B1.5 profile addresses and password changes — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Verify ownership; normalize contacts; verify pending new email before replacement; fresh verification for password change; address edits never rewrite placed snapshots; no DOB-edit/export/deletion workflow.

## Inputs and boundaries

Proposed inputs: allowed profile fields; address fields; purpose-specific password/email-change inputs. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Pre-login registration/recovery routes have a narrow allowlist; protected business routes require completed Canvas verification.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Verify ownership; normalize contacts; verify pending new email before replacement; fresh verification for password change; address edits never rewrite placed snapshots; no DOB-edit/export/deletion workflow. |
| Feature-specific edge | Another Buyer's address cannot be read/edited; contact collision leaves original data intact; failed security verification changes nothing. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [B1.2](../B1.2-login-and-email-code-verification/spec.md), [B1.3](../B1.3-forgot-and-reset-password/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C17 C18 C19 C20 P02 P06**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-006 |
| User story | US-B-005 Manage My Account and Data (profile, addresses and password parts only) |
| Acceptance criteria | AC-B-029, AC-B-032, AC-B-035 to AC-B-037 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/accounts.ts](../../api/src/routes/accounts.ts), [routes/settings.ts](../../api/src/routes/settings.ts), [routes/account-security.ts](../../api/src/routes/account-security.ts), [services/datasets.ts](../../api/src/services/datasets.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Shared validators and identity constraints passed. Full owner CRUD/new-email/password/provider checks remain open.

Prerequisites/remaining work: Official location dataset for address operations; controlled email checks. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
