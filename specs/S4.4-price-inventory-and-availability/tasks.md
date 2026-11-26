# S4.4 — tasks

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Local task labels below are not official requirement IDs. The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.

| Task | Owner | Dependency / completion condition | Status |
|---|---|---|---|
| LEAD-1 Validate source crosswalk | Project Lead | Read spec.md/design-spec.md; confirm actual SRS/AC titles and relevant C01 C23 C27 P04 P08. | Open |
| CONTRACT-1 Finalize API/data interface | Backend + Database | Agree precise inputs/results/errors for PATCH /v1/supplier/products/:productId/inventory; PATCH /v1/supplier/products/:productId/price; shared owners [S4.2](../S4.2-product-creation-and-images/spec.md). | Open |
| DB-1 Inspect actual prerequisites | Database | Metadata/migration inventory, no unrelated user-record reads; identify reused objects: product; proposed inventory_movements/audit. | Open |
| DB-2 Specify and prepare required SQL | Database | Exact column/constraint/index/policy/operation design reviewed; record no schema change if appropriate. | Open |
| BE-1 Implement validated authorized service | Backend | Approved contract; Whole stock 0-100000; price >0 <=1000000, <=2 decimals; cap independent of stock with zero pickup-only; concurrency guards against accepting and overwriting stock simultaneously. | Open |
| DB-3 Apply authorized migrations and wire data | Database + Backend | Reviewed SQL only; runtime role grants/real operation tests; mock removal. | Open |
| FE-1 Integrate existing screen behavior | Frontend | Preserve design layout; map actual success/errors; resolve only this feature's design gaps. | Open |
| VERIFY-1 Run feature-specific edge | Relevant developers | Negative/fraction stock rejected; zero stock prevents new additions; concurrent acceptance and edit preserves one valid recorded stock result; old orders keep price. | Open |
| VERIFY-2 Record security/data/UI evidence | All | Complete verification.md with actual environment/build/evidence and failures. | Open |
| LEAD-2 Review completion | Project Lead | Acceptance/source alignment, pending decisions, test evidence and exact changed files; separate commit/push authorization. | Open |


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/feature-contracts.ts](../../api/src/routes/feature-contracts.ts), [services/commerce.ts](../../api/src/services/commerce.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live exact-once acceptance/restock exercised inventory locking/ledger. Direct adjustment/price bounds and concurrent overwrite tests remain open.

Prerequisites/remaining work: Cross-connection inventory race tests and frontend integration. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

- [x] Add backend/database implementation and concrete runtime ownership.
- [x] Prepare/apply the shared versioned schema to canvas-dev.
- [x] Record the actual shared/targeted verification boundary.
- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.
- [ ] Connect and verify the existing frontend screens.
- [ ] Project Lead acceptance/source review and remaining external decisions.

## Phase 1 integration checkpoint — 18 November 2026

- [x] Record the Phase 1 integration status.
- Current implementation. Owner can submit price, stock and delivery cap changes to the API.
- [ ] Complete integration and acceptance. Live product fixture, competing expected-stock writes and separate read-back.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).
