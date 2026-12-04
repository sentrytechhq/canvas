# B2.1 — planned verification

## Search implementation update — 22 November 2026

SEA-01 uses synchronized, server-only search documents and indexed vocabulary. Product edits and store renames update those derived records in the same database transaction. Structured filters and explicit price sorting remain authoritative.

SEA-02 corrects plausible word-level spelling mistakes from eligible catalog terms and the approved synonym vocabulary. Missing letters and adjacent swaps are supported. Ambiguous corrections, short words and numbers are preserved. The API returns a correction only when the corrected query has eligible results. The mobile correction button updates the query, resets paging and preserves filters and sort.

SEA-03 applies TF-IDF and cosine similarity to the complete eligible matching set before paging. Singular/plural English noun forms are normalized for matching and ranking. Price/name/latest selections override relevance and use product IDs to stabilize ties. The former 500-candidate truncation is removed. This implementation is verified for the approximately 100-product catalog. Larger-scale load performance remains unmeasured.

SEA-04 retains the seventeen directional mappings in canvas-search-synonyms-v2 and returns the applied term/alternative pairs. Mobile search shows those pairs as an explanation. Empty results and dependency failures remain distinct.

Verification and measured limits are recorded in [search verification](../../docs/verification/search-algorithms-2026-11-22.md). Earlier planning descriptions are retained below as the baseline.


**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Reference [spec.md](spec.md), [backend-spec.md](backend-spec.md), [database-spec.md](database-spec.md) and existing design-spec.md. The cases below are derived local scenarios, not newly assigned official AC identifiers. Exact source links must be confirmed during review.

| Check | Owner | Expected | Actual/evidence | Status |
|---|---|---|---|---|
| V1 Eligible flow | Frontend + Backend + Database | Only eligible published listings; parameterized bounded indexed search plus R1 typo/synonym/relevance methods; address must be owned; loading failure is not an empty result. | Not executed | Planned |
| V2 Feature edge/race | Backend + Database | Unpublished items and private permit fields never appear; malformed query cannot alter SQL; no matches returns an empty page with truthful metadata. | Not executed | Planned |
| V3 Ownership/role | Backend + Database | Wrong caller/object relationship denied with no private disclosure or write. Auth public operations use restricted context instead of requiring prior login. | Not executed | Planned |
| V4 Validation boundaries | Frontend + Backend | Inputs q,cursor,limit,selectedAddressId enforce approved types/bounds; invalid fields map to recoverable UI feedback. | Not executed | Planned |
| V5 Retry/stale request | Backend + Database | No duplicate effect or clock extension; authoritative current/replayed result; read-only features remain side-effect free. | Not executed | Planned |
| V6 Dependency failure | Backend + Database | DB/provider/network failure is distinguished from empty/zero/success; no partial committed business outcome. | Not executed | Planned |
| V7 Protected storage/projection | Database + Backend | No secret/raw code; private files/contacts appear only under approved access and lifecycle rules; actual runtime roles tested. | Not executed | Planned |
| V8 Existing UI integration | Frontend | Existing loading, submitting, success/error/offline states use real responses; test fixtures/mocks clearly identified. | Not executed | Planned |
| V9 Source/decision review | Lead | Confirm cited SRS/AC meaning, C14 C25 P01 P02 P03, shared contract owners, and any approved deviations. | Not executed | Planned |

## Execution record

For each executed check record exact build/commit, environment, migration IDs, controlled fixtures, starting state, request/server time where relevant, expected and actual result, sanitized evidence, cleanup and retest. Do not attach actual credentials, codes, permits or user contact data.

Boundary/concurrency cases must be specialized before execution: select relevant valid minimum/maximum and outside values; action before/equal/after due time when this feature has a clock; concurrent competing mutation and rollback checks when it changes state. Mark irrelevant cases Not applicable with a reason, never Passed without running.

## Review blockers

Exact endpoint request/response examples, operation types, source crosswalk confirmation, relevant proposed decisions and target implementation paths remain to be completed in contract review. This is a feature-specific planning draft, not a claim that every endpoint is implementation-ready. No tests or migrations were run by preparing these documents.


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [services/search.ts](../../api/src/services/search.ts), [core/pagination.ts](../../api/src/core/pagination.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open.

Prerequisites/remaining work: Official catalog/location/synonym data and reviewed current agreements. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

Global evidence: 30 unit/HTTP tests passed; 21 targeted real-database cases passed; type checking passed. These totals are project-level, not 51 checks of this individual feature. No full email/Storage/frontend/concurrency acceptance is claimed. See the shared evidence for exact cases, retained provider fixtures and rolled-back application fixtures.

## Phase 1 integration checkpoint — 18 November 2026

**Feature acceptance remains open.** Catalog search and browsing use the API and cursor navigation.

Open evidence. Supplier Terms configuration and eligible listings. Confirm ranking, typo and synonym results, and performance.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Reference-data checkpoint — 18 November 2026

The versioned reference importer is implemented and verified using rollback-only canvas-dev fixtures. Operational datasets remain pending source acquisition and preparation. Numeric product specifications now require positive values with at most two decimals. See [reference-data.md](../../docs/reference-data.md). Feature acceptance remains open.


## Authentication and loading checkpoint — 18 November 2026

Extended the shared mobile request timeout through response body parsing. Previously it ended after headers arrived. Controlled transport checks passed for empty catalog JSON, preservation of API validation errors, aborted body parsing and 204 logout responses. Mobile TypeScript and targeted lint passed. These transport checks do not establish the cause of the earlier Shop screenshot or prove device logout.

Next device evidence is Account sign-out, return to sign-in, and a fresh password-plus-email-code login. Recovery must be exercised through the app with private user password entry.
