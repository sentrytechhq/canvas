# CANVAS backend verification evidence

18 November 2026, Asia/Manila. Environment: local Express/TypeScript and the existing Supabase `canvas-dev` project `qxjmhxhavbjpgxuvolga`. This is targeted development evidence, not complete acceptance of all 47 features.

## Recorded results

| Check | Actual result |
|---|---|
| TypeScript strict checking | Passed, no diagnostics. |
| Vitest unit/HTTP suite | 30 passed across seven files. |
| Live database transaction suite | 21 passed, exit code 0. Real SQL/services, enclosing rollback, savepoints and deferred constraints forced before service commit. |
| Application tables | 20 public tables; 189 original modeled fields plus three lifecycle columns = 192 public columns. |
| Server support tables | 17 tables in `canvas_private`. |
| RLS | Enabled on all 37 application/support tables. |
| Direct-client table SELECT | Denied to both anon and authenticated on all 37 tables; live anon order read was rejected with PostgreSQL 42501. |
| Migration history | Eight applied migrations; local filenames aligned with hosted versions; contents preserved. |
| Existing Storage buckets | permits private, 10 MiB, JPG/PNG/PDF; report-photos private, 5 MiB, JPG/PNG; catalog-images public, 5 MiB, JPG/PNG. Metadata verified after configuration. |
| Application fixture persistence | After rollback: 0 Buyers, 0 Suppliers, 0 orders. Two isolated managed Auth fixture identities remain; no email was sent. |
| Normal Testing Only route | HTTP 404; normal server does not mount the isolated harness. |

## Unit/HTTP coverage

| Test file | Passed tests | Coverage |
|---|---|---|
| `api/tests/core.test.ts` | 8 | Exact cash, decimal validation, contacts/age, cryptographic code/context fingerprints. |
| `api/tests/search.test.ts` | 2 | Synonym-assisted cosine ranking and deterministic/empty results. |
| `api/tests/privacy.test.ts` | 2 | Terminal Supplier contact masking and active-order projection. |
| `api/tests/deadlines.test.ts` | 5 | Equality/expiry, cancellation pause priority, delivery/retry origins, 72/168-hour completion, pickup window. |
| `api/tests/files-pagination.test.ts` | 5 | Signature/type/size checks, filter-bound and tamper-resistant cursors. |
| `api/tests/order-view.test.ts` | 2 | Pending cancellation actions and post-completion defect reporting projection. |
| `api/tests/app.test.ts` | 6 | Health, auth denial, malformed login, safe error response, catalog/checkout/report route protection, test-route absence. |

## Live database cases

All below passed against actual PostgreSQL:

1. Placement does not deduct stock.
2. Replayed checkout returns the same checkout.
3. Changed payload under the same key is rejected.
4. Acceptance deducts only once under replay.
5. Declining a cancellation request resumes the captured ready-by interval.
6. Short pickup cash records history, no collection and no Paid status.
7. Exact cash, payment and handover succeed together.
8. A Supplier's old action replay masks Buyer contact after completion.
9. Purchased line snapshots reject mutation.
10. Multi-Store checkout failure rolls back every group.
11. Unanswered cancellation restores the exact prior deduction.
12. Automatic and manual restock cannot both add stock.
13. First delivery failure preserves Out for Delivery.
14. Second delivery failure cancels with final attribution.
15. Eligible fulfillment cancellation requires explicit exact restock.
16. The database rejects report lines from a different order.
17. Qualifying report prevents ordinary 72-hour completion.
18. Reported order automatically completes at 168 hours from original handover.
19. Deferred constraints reject Paid without cash/handover.
20. One managed account cannot acquire both Buyer and Supplier roles.
21. Anonymous direct order read is denied.

The live runner provisions isolated provider fixtures only when its ignored cache is absent, does not send mail and does not delete them. Repeating it on another machine creates that machine's retained test identities. Application data is rolled back; no seeded production policies, locations or catalog definitions are implied.

## Corrections discovered during verification

- Conditional prose such as “IS NOT NULL when…” was initially transcribed as unconditional NOT NULL. A follow-up migration corrected order address/reason/stock-restoration and cancellation-answer nullability before the successful suite.
- A shared identity trigger referenced a field absent from one profile table. Live testing caught this; the corrective migration uses the matching table-specific key from the trigger record.
- PostgreSQL INTERVAL values are now reused inside SQL when resuming preparation, avoiding an incorrect JavaScript serialization.
- Supplier action replay now reapplies current terminal masking rather than returning an earlier contact-bearing snapshot.
- Short cash now commits its failure event without creating successful cash/payment/handover records.

Applied migration history retains these corrections for reproducibility.

## Unverified or blocked

Full email delivery/code/recovery/change flows; real upload/download/signed-link expiry; every route's successful DTO against real accounts; all per-feature negative cases; cross-connection concurrency/deadline races; load/relevance benchmarks; multi-process worker recovery; independent audit checkpoint storage; backup/restore exercises; frontend loading/success/errors and device-state clearing. Official policy versions and authoritative dataset seeds are still required. A configured dataset version alone does not supply its records.

Supabase's latest security review retained intentional default-deny RLS INFO notices and the [leaked-password protection warning](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). Two [duplicate-index warnings](https://supabase.com/docs/guides/database/database-linter?lint=0009_duplicate_index) remain; no index was removed. Support foreign-key indexes were subsequently added through migration 8. Unused-index INFO entries on an empty database do not establish real workload performance.

Commands and limits are in [the implementation report](backend-implementation-report.md). The feature records link here but keep feature acceptance open where its complete planned checks have not run.


## Saved command output

[Unit/HTTP output](verification/backend-unit-2026-11-18.txt) and [live SQL output](verification/backend-live-2026-11-18.txt) are retained with this implementation. The build/test discovery correction preserves compiled files while excluding them from the source test suite. One-shot worker verification returned zero scanned/changed/reminders/permits on the empty application database; audit verification returned valid with zero persisted events, because application test transactions were rolled back.
