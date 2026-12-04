# B5.3 receipt confirmation and automatic completion — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Successful handover enters Awaiting Buyer Confirmation; normal automatic completion 72h; applicable Submitted report switches to 168h from original handover; Buyer confirmation still allowed.

## Inputs and boundaries

Proposed inputs: orderId,request key; server due time. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Successful handover enters Awaiting Buyer Confirmation; normal automatic completion 72h; applicable Submitted report switches to 168h from original handover; Buyer confirmation still allowed. |
| Feature-specific edge | Report/worker race serializes; completed order never reopens; retry cannot move deadline or duplicate completion notices; completion is not receipt proof. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [S6.3](../S6.3-cash-collection/spec.md), [S6.4](../S6.4-pickup-handover-and-expiry/spec.md), [B7.1](../B7.1-problem-report-submission-and-viewing/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C03 C04 C05 C26 P12**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-024 |
| User story | US-B-022 Confirm Receipt of Delivered Order |
| Acceptance criteria | AC-B-159 to AC-B-162 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [services/commerce.ts](../../api/src/services/commerce.ts), [services/deadlines.ts](../../api/src/services/deadlines.ts), [workers/deadlines.ts](../../api/src/workers/deadlines.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live Buyer confirmation and qualifying-report 72/168-hour completion passed; pure deadline equality tests passed.

Prerequisites/remaining work: Hosted worker scheduling, concurrency and frontend checks. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
