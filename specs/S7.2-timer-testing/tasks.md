# S7.2 — tasks

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Local task labels below are not official requirement IDs. The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.

| Task | Owner | Dependency / completion condition | Status |
|---|---|---|---|
| LEAD-1 Validate source crosswalk | Project Lead | Read spec.md/design-spec.md; confirm actual SRS/AC titles and relevant C04 P12. | Open |
| CONTRACT-1 Finalize API/data interface | Backend + Database | Agree precise inputs/results/errors for POST /v1/testing/clock/advance; POST /v1/testing/workers/run (isolated tests only); shared owners [S5.3](../S5.3-cancellation-request/spec.md), [S5.4](../S5.4-preparation-and-ready-status/spec.md), [S6.2](../S6.2-failed-delivery-and-redelivery/spec.md), [S6.4](../S6.4-pickup-handover-and-expiry/spec.md), [B5.3](../B5.3-receipt-confirmation-and-automatic-completion/spec.md). | Open |
| DB-1 Inspect actual prerequisites | Database | Metadata/migration inventory, no unrelated user-record reads; identify reused objects: test fixtures and injected clock; normal lifecycle records in isolated environment. | Open |
| DB-2 Specify and prepare required SQL | Database | Exact column/constraint/index/policy/operation design reviewed; record no schema change if appropriate. | Open |
| BE-1 Implement validated authorized service | Backend | Approved contract; Testing Only label/environment gate/authorized test operator; advance injected clock without editing historical production timestamps; normal transition/expiry rules still run; no normal-user access. | Open |
| DB-3 Apply authorized migrations and wire data | Database + Backend | Reviewed SQL only; runtime role grants/real operation tests; mock removal. | Open |
| FE-1 Integrate existing screen behavior | Frontend | Preserve design layout; map actual success/errors; resolve only this feature's design gaps. | Open |
| VERIFY-1 Run feature-specific edge | Relevant developers | Endpoints absent/denied outside test mode; repeated worker deterministic; before/equal/after checks never modify real user records. | Open |
| VERIFY-2 Record security/data/UI evidence | All | Complete verification.md with actual environment/build/evidence and failures. | Open |
| LEAD-2 Review completion | Project Lead | Acceptance/source alignment, pending decisions, test evidence and exact changed files; separate commit/push authorization. | Open |


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/testing.ts](../../api/src/routes/testing.ts), [services/deadlines.ts](../../api/src/services/deadlines.ts), [tests/live-database.ts](../../api/tests/live-database.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Normal server test routes return 404. Injected-clock pure/live fixture checks passed; complete harness HTTP operator checks remain open.

Prerequisites/remaining work: Explicit isolated harness only; never a normal-user/production route. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

- [x] Add backend/database implementation and concrete runtime ownership.
- [x] Prepare/apply the shared versioned schema to canvas-dev.
- [x] Record the actual shared/targeted verification boundary.
- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.
- [ ] Connect and verify the existing frontend screens.
- [ ] Project Lead acceptance/source review and remaining external decisions.

## Phase 1 integration checkpoint — 18 November 2026

- [x] Record the Phase 1 integration status.
- Current implementation. Backend test controls are isolated from the ordinary app. A one-shot worker sweep reached canvas-dev and found no orders due.
- [ ] Complete integration and acceptance. Verify isolated worker execution with due orders, retries, deduplication and restart behavior.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).
