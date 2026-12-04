# S7.2 timer testing — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Supplier / explicitly authorized isolated test operator. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Testing Only label/environment gate/authorized test operator; advance injected clock without editing historical production timestamps; normal transition/expiry rules still run; no normal-user access.

## Inputs and boundaries

Proposed inputs: scenarioId,controlled clock advance,fixture scope. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Testing Only label/environment gate/authorized test operator; advance injected clock without editing historical production timestamps; normal transition/expiry rules still run; no normal-user access. |
| Feature-specific edge | Endpoints absent/denied outside test mode; repeated worker deterministic; before/equal/after checks never modify real user records. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [S5.3](../S5.3-cancellation-request/spec.md), [S5.4](../S5.4-preparation-and-ready-status/spec.md), [S6.2](../S6.2-failed-delivery-and-redelivery/spec.md), [S6.4](../S6.4-pickup-handover-and-expiry/spec.md), [B5.3](../B5.3-receipt-confirmation-and-automatic-completion/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C04 P12**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-S-025 (Testing Only) |
| User story | none |
| Acceptance criteria | AC-S-118 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/testing.ts](../../api/src/routes/testing.ts), [services/deadlines.ts](../../api/src/services/deadlines.ts), [tests/live-database.ts](../../api/tests/live-database.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Normal server test routes return 404. Injected-clock pure/live fixture checks passed; complete harness HTTP operator checks remain open.

Prerequisites/remaining work: Explicit isolated harness only; never a normal-user/production route. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
