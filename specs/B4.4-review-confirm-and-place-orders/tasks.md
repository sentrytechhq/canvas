# B4.4 — tasks

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Local task labels below are not official requirement IDs. The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.

| Task | Owner | Dependency / completion condition | Status |
|---|---|---|---|
| LEAD-1 Validate source crosswalk | Project Lead | Read spec.md/design-spec.md; confirm actual SRS/AC titles and relevant C01 C11 C12 C23 C27 P08 P09. | Open |
| CONTRACT-1 Finalize API/data interface | Backend + Database | Agree precise inputs/results/errors for POST /v1/buyer/checkout/quote; POST /v1/buyer/checkouts; shared owners [B4.1](../B4.1-add-product-and-view-cart/spec.md), [B4.2](../B4.2-quantity-removal-and-fulfillment-choice/spec.md), [B4.3](../B4.3-delivery-information/spec.md), [B4.5](../B4.5-cash-payment/spec.md). | Open |
| DB-1 Inspect actual prerequisites | Database | Metadata/migration inventory, no unrelated user-record reads; identify reused objects: order,order_item,payment,product,cart_item,terms_acceptance; proposed request_idempotency/outbox/audit. | Open |
| DB-2 Specify and prepare required SQL | Database | Exact column/constraint/index/policy/operation design reviewed; record no schema change if appropriate. | Open |
| BE-1 Implement validated authorized service | Backend | Approved contract; Recompute all groups server-side; acknowledge current price/fee changes; create all selected Supplier orders or none with immutable snapshots, Awaiting Acceptance and Unpaid; no deduction. | Open |
| DB-3 Apply authorized migrations and wire data | Database + Backend | Reviewed SQL only; runtime role grants/real operation tests; mock removal. | Open |
| FE-1 Integrate existing screen behavior | Frontend | Preserve design layout; map actual success/errors; resolve only this feature's design gaps. | Open |
| VERIFY-1 Run feature-specific edge | Relevant developers | One invalid group rolls back every group; simultaneous identical keys yield one checkout; changed payload cannot reuse same key; lost response replays committed IDs. | Open |
| VERIFY-2 Record security/data/UI evidence | All | Complete verification.md with actual environment/build/evidence and failures. | Open |
| LEAD-2 Review completion | Project Lead | Acceptance/source alignment, pending decisions, test evidence and exact changed files; separate commit/push authorization. | Open |


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/commerce.ts](../../api/src/routes/commerce.ts), [services/commerce.ts](../../api/src/services/commerce.ts), [services/quotes.ts](../../api/src/services/quotes.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed.

Prerequisites/remaining work: Published policy versions/real catalog; concurrency and frontend acceptance. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

- [x] Add backend/database implementation and concrete runtime ownership.
- [x] Prepare/apply the shared versioned schema to canvas-dev.
- [x] Record the actual shared/targeted verification boundary.
- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.
- [ ] Connect and verify the existing frontend screens.
- [ ] Project Lead acceptance/source review and remaining external decisions.

## Phase 1 integration checkpoint — 18 November 2026

- [x] Record the Phase 1 integration status.
- Current implementation. Selected Store groups go through live quote and atomic placement with in-screen idempotent retry.
- [ ] Complete integration and acceptance. Device placement, price/stock changes and recovery after leaving the screen or app restart.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).
