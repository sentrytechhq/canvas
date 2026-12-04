# B5.4 fulfillment updates and exceptions — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Read authorized Ready/dispatch/failure/retry/pickup outcomes; display reasons/deadlines and valid action availability; no Buyer fulfillment setter or R1 replacement execution.

## Inputs and boundaries

Proposed inputs: orderId. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Read authorized Ready/dispatch/failure/retry/pickup outcomes; display reasons/deadlines and valid action availability; no Buyer fulfillment setter or R1 replacement execution. |
| Feature-specific edge | First delivery failure shows unchanged Out for Delivery and original retry deadline; Buyer cannot dispatch another party's order. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [B5.1](../B5.1-order-and-payment-status/spec.md), [S6.1](../S6.1-dispatch-delivery-and-privacy/spec.md), [S6.2](../S6.2-failed-delivery-and-redelivery/spec.md), [S6.4](../S6.4-pickup-handover-and-expiry/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C05 C06 P14**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-025 (FR-SC-B-026 Replacement and Refund is Future Build) |
| User story | US-B-023 Receive Order Updates |
| Acceptance criteria | AC-B-163, AC-B-164, AC-B-173 (replacement offer AC-B-166 is later) |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/commerce.ts](../../api/src/routes/commerce.ts), [services/commerce.ts](../../api/src/services/commerce.ts), [services/order-view.ts](../../api/src/services/order-view.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live Ready/dispatch/failure transitions, terminal masking and pure clock-origin tests passed.

Prerequisites/remaining work: Full fulfillment read/HTTP/frontend scenarios. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
