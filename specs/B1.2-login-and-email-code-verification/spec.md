# B1.2 login and email code verification — feature specification

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Password login permits challenge operations only; six digits/five minutes; purpose/session binding; resend 60s and three sends/15min; five failures and 15min cooldown; atomic one-use consumption.

## Inputs and boundaries

Proposed inputs: email,password; code,purpose; opaque challenge identifier. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Pre-login registration/recovery routes have a narrow allowlist; protected business routes require completed Canvas verification.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Password login permits challenge operations only; six digits/five minutes; purpose/session binding; resend 60s and three sends/15min; five failures and 15min cooldown; atomic one-use consumption. |
| Feature-specific edge | Password-only, expired, replaced, reused and cross-session codes cannot authorize protected requests; resend limits survive retries. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [B1.1](../B1.1-buyer-registration/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C15 C16 C17 C22 P06 P07**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-002 · FRS-B-009 to FRS-B-014 |
| User story | US-B-002 Buyer Login with OTP Verification |
| Acceptance criteria | AC-B-010 to AC-B-012, AC-B-014 to AC-B-016 (AC-B-013 suspended account is 2nd Semester) |
| Shared with | S1.2 (same Sign in and code screens, Seller tab) |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [app.ts](../../api/src/app.ts), [core/security.ts](../../api/src/core/security.ts), [services/challenges.ts](../../api/src/services/challenges.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Code-digest and HTTP access-denial tests passed. Actual delivery, attempt/cooldown/session integration remains open.

Prerequisites/remaining work: Controlled real mailbox verification. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
