# B2.1 product search and browsing — feature specification

## Search implementation update — 22 November 2026

SEA-01 uses synchronized, server-only search documents and indexed vocabulary. Product edits and store renames update those derived records in the same database transaction. Structured filters and explicit price sorting remain authoritative.

SEA-02 corrects plausible word-level spelling mistakes from eligible catalog terms and the approved synonym vocabulary. Missing letters and adjacent swaps are supported. Ambiguous corrections, short words and numbers are preserved. The API returns a correction only when the corrected query has eligible results. The mobile correction button updates the query, resets paging and preserves filters and sort.

SEA-03 applies TF-IDF and cosine similarity to the complete eligible matching set before paging. Singular/plural English noun forms are normalized for matching and ranking. Price/name/latest selections override relevance and use product IDs to stabilize ties. The former 500-candidate truncation is removed. This implementation is verified for the approximately 100-product catalog. Larger-scale load performance remains unmeasured.

SEA-04 retains the seventeen directional mappings in canvas-search-synonyms-v2 and returns the applied term/alternative pairs. Mobile search shows those pairs as an explanation. Empty results and dependency failures remain distinct.

Verification and measured limits are recorded in [search verification](../../docs/verification/search-algorithms-2026-11-22.md). Earlier planning descriptions are retained below as the baseline.


**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

## Scope and outcome

Role: Buyer. Reuse existing screens/routes/components; [design-spec.md](design-spec.md) remains the UI reference.

Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result.

## Inputs and boundaries

Proposed inputs: q,cursor,limit,selectedAddressId. Server derives identity, role, ownership, amounts and authoritative time; client claims never replace those checks. Protected routes require active verified identity and the appropriate ownership path.

## Acceptance scenarios (local labels, not new official AC IDs)

| Scenario | Expected outcome |
|---|---|
| Successful eligible operation | Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result. |
| Feature-specific edge | Unpublished items and private permit fields never appear; malformed query cannot alter SQL; no matches returns an empty page with truthful metadata. |
| Unauthorized or manipulated identity | Deny without exposing or mutating another account’s records. |
| Invalid input or unavailable dependency | Return a stable actionable error; no fabricated success, empty result or partial business effect. |
| Retry / stale state | Return authoritative current or replayed result; never repeat stock, cash, verification or deadline effects. |

## Dependencies and decisions

Related features: [S4.1](../S4.1-categories-and-specification/spec.md), [S4.2](../S4.2-product-creation-and-images/spec.md), [B1.5](../B1.5-profile-addresses-and-password-changes/spec.md). Dependencies are contract references, not necessarily a strict implementation sequence; reciprocal links indicate a joint contract review.

Applicable proposed decisions: **C14 C25 P01 P02 P03**. Approve relevant choices before dependent implementation; unrelated future feature decisions need not block this feature. Test-only draft policies/fixtures cannot be represented as published or authoritative data. No R1 live payments, refunds, Admin UI or messaging is introduced by this feature.

## Source mapping

| Source | Existing design reference |
|---|---|
| SRS | FR-SC-B-009 |
| User story | US-B-006 Search Products |
| Acceptance criteria | AC-B-039 to AC-B-046 |

These references are copied from the existing design specification, not independently approved identifiers. Cross-check Supplier renumbering by title/content against the aligned SRS before implementation. Supporting sources: SRS aligned behavior; TSA A/B/C layer responsibilities; T1/T2 process sequences; T3 edge cases; ALG/SEC/BM supporting mappings; ZIP dictionary/ERD/DFD; Privacy Policy/Terms through policy.md. Older benchmark statements do not reverse the aligned SRS revision record.

## Document responsibilities

[Backend contract](backend-spec.md) owns HTTP behavior; [database contract](database-spec.md) owns persistent operations; [plan](plan.md) sequences assigned work; [tasks](tasks.md) records ownership; [verification](verification.md) records planned and actual checks. This draft requires exact source/contract review before being called implementation-ready.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [services/search.ts](../../api/src/services/search.ts), [core/pagination.ts](../../api/src/core/pagination.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.

Prerequisites/remaining work: Official catalog/location/synonym data and reviewed current agreements. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

The approved behavior remains the acceptance target; code presence does not replace the planned acceptance criteria.
