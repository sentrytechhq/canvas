# B4.4 review confirm and place orders — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Recompute all groups server-side; acknowledge current price/fee changes; create all selected Supplier orders or none with immutable snapshots, Awaiting Acceptance and Unpaid; no deduction.

## Inputs and boundaries

Proposed inputs: selected cart IDs,fulfillment/address,quote acknowledgments,agreement versions; Idempotency-Key. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Recompute all groups server-side; acknowledge current price/fee changes; create all selected Supplier orders or none with immutable snapshots, Awaiting Acceptance and Unpaid; no deduction. |
| Feature-specific edge | One invalid group rolls back every group; simultaneous identical keys yield one checkout; changed payload cannot reuse same key; lost response replays committed IDs. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [B4.1](../B4.1-add-product-and-view-cart/spec.md), [B4.2](../B4.2-quantity-removal-and-fulfillment-choice/spec.md), [B4.3](../B4.3-delivery-information/spec.md), [B4.5](../B4.5-cash-payment/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C01 C11 C12 C23 C27 P08 P09**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-018 |
| User story | US-B-017 Review, Confirm and Place Order |
| Acceptance criteria | AC-B-102 to AC-B-110, AC-B-114 to AC-B-117 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/commerce.ts](../../api/src/routes/commerce.ts), [services/commerce.ts](../../api/src/services/commerce.ts), [services/quotes.ts](../../api/src/services/quotes.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed.

Prerequisites/remaining work: Published policy versions/real catalog; concurrency and frontend acceptance. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
