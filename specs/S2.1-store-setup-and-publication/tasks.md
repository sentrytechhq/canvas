# S2.1 — tasks

**Status: Approved planning draft, 18 November 2026.** The Project Lead approved all 282 draft files across all 47 feature folders in this session. Approval covers these planning drafts; exact contract finalization and unresolved C/P decisions retain their stated review gates. No implementation, migration application or test pass is asserted.

Shared references: [architecture](../../docs/architecture.md), [security](../../docs/security.md), [data](../../docs/data.md), [policy](../../docs/policy.md), [decision proposal](../../docs/baseline/decision.md), and [preserved System Model](../../docs/baseline/sources/system-modeling/README.md). Exact uploaded source identities are in decision.md section 2.

Local task labels below are not official requirement IDs. The planning dependencies are retained; the statuses below now distinguish implemented work from pending acceptance.

| Task | Owner | Dependency / completion condition | Status |
|---|---|---|---|
| LEAD-1 Validate source crosswalk | Project Lead | Read spec.md/design-spec.md; confirm actual SRS/AC titles and relevant C13 C24 C27 P02 P09. | Open |
| CONTRACT-1 Finalize API/data interface | Backend + Database | Agree precise inputs/results/errors for GET/PATCH /v1/supplier/store; POST /v1/supplier/store/publication; POST /v1/supplier/permits; shared owners [S1.1](../S1.1-supplier-registration/spec.md), [S3.1](../S3.1-delivery-setting-and-capacity/spec.md). | Open |
| DB-1 Inspect actual prerequisites | Database | Metadata/migration inventory, no unrelated user-record reads; identify reused objects: store,store_hours,delivery_settings,business_permit. | Open |
| DB-2 Specify and prepare required SQL | Database | Exact column/constraint/index/policy/operation design reviewed; record no schema change if appropriate. | Open |
| BE-1 Implement validated authorized service | Backend | Approved contract; Update registration-created Store, never create a second; require setup/permit/fulfillment before publish; hours optional; expire labels/reminders without blocking trade solely for permit expiry; unpublish preserves open orders. | Open |
| DB-3 Apply authorized migrations and wire data | Database + Backend | Reviewed SQL only; runtime role grants/real operation tests; mock removal. | Open |
| FE-1 Integrate existing screen behavior | Frontend | Preserve design layout; map actual success/errors; resolve only this feature's design gaps. | Open |
| VERIFY-1 Run feature-specific edge | Relevant developers | Incomplete draft cannot publish; expired current permit alone does not block established trade; replacement retains prior private permits and one current flag. | Open |
| VERIFY-2 Record security/data/UI evidence | All | Complete verification.md with actual environment/build/evidence and failures. | Open |
| LEAD-2 Review completion | Project Lead | Acceptance/source alignment, pending decisions, test evidence and exact changed files; separate commit/push authorization. | Open |


## Development implementation record — 18 November 2026

Backend/database code has been added for this feature. **Complete feature acceptance remains pending.** Existing frontend/design files are unchanged. The original planning notes above describe the baseline; this dated section records current implementation.

Runtime ownership: [routes/marketplace.ts](../../api/src/routes/marketplace.ts), [routes/settings.ts](../../api/src/routes/settings.ts), [routes/feature-contracts.ts](../../api/src/routes/feature-contracts.ts). Shared schema: [applied migration manifest](../../supabase/migrations/applied-manifest.json), eight migrations applied to canvas-dev. Exact transport: [API contract](../../docs/backend-api-contract.md). Explanation: [implementation report](../../docs/backend-implementation-report.md).

Verification boundary: Typechecked; schema permits only one Store/current permit and retains histories. Publication/replacement HTTP acceptance remains open.

Prerequisites/remaining work: Official location data, reviewed agreements and controlled permit uploads. Full role-specific edge, authorization, concurrency and frontend acceptance checks remain open unless explicitly evidenced in [backend verification](../../docs/backend-verification.md).

- [x] Add backend/database implementation and concrete runtime ownership.
- [x] Prepare/apply the shared versioned schema to canvas-dev.
- [x] Record the actual shared/targeted verification boundary.
- [ ] Complete this feature’s remaining successful/negative/parallel API and database scenarios.
- [ ] Connect and verify the existing frontend screens.
- [ ] Project Lead acceptance/source review and remaining external decisions.

## Phase 1 integration checkpoint — 18 November 2026

- [x] Record the Phase 1 integration status.
- Current implementation. Owned Store details and publication use the API.
- [ ] Complete integration and acceptance. Approved reference data, Supplier Terms, permit and logo upload, hours and public visibility.

See the [Phase 1 checklist and runtime evidence](../../docs/phase-1-integration.md).


## Reference-data checkpoint — 18 November 2026

The versioned reference importer is implemented and verified using rollback-only canvas-dev fixtures. Operational datasets remain pending source acquisition and preparation. Numeric product specifications now require positive values with at most two decimals. See [reference-data.md](../../docs/reference-data.md). Feature acceptance remains open.
