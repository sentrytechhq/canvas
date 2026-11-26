# S2.1 store setup and publication — feature specification

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Supplier. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Update registration-created Store, never create a second; require setup/permit/fulfillment before publish; hours optional; expire labels/reminders without blocking trade solely for permit expiry; unpublish preserves open orders.

## Inputs and boundaries

Proposed inputs: store fields,isPublished; permit replacement,expiryDate. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Update registration-created Store, never create a second; require setup/permit/fulfillment before publish; hours optional; expire labels/reminders without blocking trade solely for permit expiry; unpublish preserves open orders. |
| Feature-specific edge | Incomplete draft cannot publish; expired current permit alone does not block established trade; replacement retains prior private permits and one current flag. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [S1.1](../S1.1-supplier-registration/spec.md), [S3.1](../S3.1-delivery-setting-and-capacity/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C13 C24 C27 P02 P09**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-S-010 |
| User story | US-S-006 Create and Edit Store; US-S-007 Publish Store |
| Acceptance criteria | AC-S-041 to AC-S-044, AC-S-046 to AC-S-049 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [routes/settings.ts](../../api/src/routes/settings.ts), [routes/feature-contracts.ts](../../api/src/routes/feature-contracts.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Typechecked; schema permits only one Store/current permit and retains histories. Publication/replacement HTTP acceptance remains open.

Prerequisites/remaining work: Official location data, reviewed agreements and controlled permit uploads. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
