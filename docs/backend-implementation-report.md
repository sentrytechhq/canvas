# CANVAS backend and database implementation

Implementation record: **18 November 2026, Asia/Manila**. Scope: the approved backend/database proposal for the 47 existing Buyer/Supplier feature folders. This is a development implementation, not a claim that all 47 features have passed end-to-end acceptance.

The Express backend now contains the feature handlers and shared business services. The application schema is implemented in the existing **canvas-dev** project (`qxjmhxhavbjpgxuvolga`). Existing frontend screens, components, feature folders, design specifications and the preserved System Modeling package were kept. No existing file, account, business row, bucket or Storage object was deleted. The SQL files were renamed to match their recorded hosted migration versions, with their contents verified unchanged. No commit, push, production deployment or paid service was performed.

## 1. What each implementation does

| Implementation | Files | Business/backend effect |
|---|---|---|
| Express application | `api/src/app.ts`, `api/src/server.ts` | Preserves `/health`; mounts `/v1` feature routes; bounded JSON input, request identifiers, safe errors, no-store and nosniff headers; graceful database shutdown. |
| Trusted identity | `api/src/core/security.ts`, `core/http.ts` | Supabase validates bearer credentials; the protected identity registry supplies the role. Application access also requires a live provider session and a verified Canvas session. User-editable metadata never assigns a Buyer/Supplier role. |
| Session lifecycle | `core/security.ts`, `routes/account-security.ts`, `routes/settings.ts` | Thirty-minute idle and eight-hour absolute limits; mutations/explicit user activity renew idle time; GET polling does not. Refresh preserves the Canvas gate. Logout revokes the current application session and managed session; replayed logout is harmless. |
| Input validation | `core/validation.ts`, route-local Zod schemas | Rejects unknown mutation fields, invalid IDs, invalid normalized Philippine mobile numbers, invalid dates, mismatched passwords, unsupported actions, quantities and monetary values. The provisional adult eligibility rule is enforced; this does not settle the outstanding public policy decision. |
| Buyer registration | `routes/accounts.ts` | Records a managed Auth identity, Buyer profile and versioned acceptances, then sends a purpose-bound email challenge. Password-only registration never grants business access. Interrupted creation can be retried with the correct managed password; no account is deleted as compensation. |
| Supplier registration | `routes/supplier-registration.ts` | Consent precedes an expiring capability-protected permit staging attempt. Registration creates one Supplier, one unpublished named Store, a private permit record and separate Supplier acceptances. Permit presence is not authenticity verification. |
| Email gate | `services/challenges.ts`, `core/crypto.ts` | Cryptographic six-digit codes; HMAC digests only; five-minute validity; 60-second resend spacing; three sends/account/15 minutes; five failures/challenge and 15-minute account cooldown; atomic one-use verification. SMTP happens outside business transactions. Failed delivery does not grant access. |
| Recovery and sensitive changes | `routes/account-security.ts` | Generic recovery responses, verified one-use five-minute capabilities, managed password updates, new-email verification before replacement and application-session revocation. Sensitive changes require the current password and a fresh purpose/session-bound code. A reserved capability with an ambiguous provider failure requires fresh verification. |
| Profiles, addresses and agreements | `routes/accounts.ts`, `routes/settings.ts`, `services/datasets.ts` | Owner-only changes, protected retained DOB, versioned acceptance history, validated locations, logical address archival and immutable historical order addresses. No self-service account deletion/export workflow was introduced. |
| Store and fulfillment | `routes/marketplace.ts`, `routes/settings.ts`, `routes/feature-contracts.ts` | Updates the registration-created Store; publication checks setup, permit presence, fulfillment and current agreements. Hours are optional. Expired permits are labelled/reminded without alone blocking established trade. At least one fulfillment option; lead time 0–14 days; non-overlapping active zones and exact fees 0–10000. Historical zone rows remain. |
| Catalog definitions and choices | `services/datasets.ts`, `routes/feature-contracts.ts` | Uses versioned category/item-type definitions, allowed specification keys, fixed-unit numeric ranges, choice bounds, sale units and origins. Supplier-entered suggestions do not create category/specification definitions. Official seed data is still required. |
| Products and images | `routes/marketplace.ts`, `routes/feature-contracts.ts`, `routes/files.ts` | Ownership, completed Store setup, 1–9 owned images, bounded pack price/stock/pack count/delivery cap and New condition. Inventory adjustments serialize against acceptance. Removal changes listing state; ordered references and files remain. |
| Search and filters | `routes/marketplace.ts`, `services/search.ts`, `core/pagination.ts` | Parameterized SQL candidates, full-text and trigram indexes, typo threshold 0.3, curated synonym expansion and sparse TF-IDF/cosine ranking. Structured JSON filters are applied independently of description text; sorting and filter-bound signed cursors are supported. Candidate ranking is capped at 500; full-catalog scalability/relevance benchmarking remains pending. |
| Carts and quotes | `routes/marketplace.ts`, `routes/feature-contracts.ts`, `routes/checkout.ts`, `services/quotes.ts` | Unique Buyer/product cart rows; additive versus replacement quantity operations; logical removal; one fulfillment choice per Store. Quotes recheck stock, per-listing delivery caps, owned address, coverage, fees and current agreements. Quotes/cart operations neither reserve nor deduct stock. |
| Checkout placement | `services/commerce.ts`, `routes/commerce.ts` | Recomputes all selected groups, checks acknowledged totals, and creates one order per Store in one transaction or none. Stores immutable purchased snapshots, separate order numbers, locked policy versions and Unpaid cash method derived from fulfillment. No stock deduction at placement. |
| Replay protection | `services/commerce.ts`, `core/crypto.ts` | Request keys bind to actor, operation and canonical payload; changed payloads are rejected. Responses replay for 24 hours; older keys return 410 while business uniqueness is retained. Replayed Supplier order actions recheck current terminal contact masking. |
| Acceptance and decline | `services/commerce.ts` | Whole-order decision within 24 hours. Products lock in stable order; acceptance checks all stock before one deduction per line. Shortage leaves the order awaiting acceptance. Out-of-stock decline corrects marked lines atomically without a new deduction/restoration. |
| Buyer cancellation | `services/commerce.ts` | Awaiting-Acceptance cancellation does not restore stock. One pre-Ready cancellation request captures remaining preparation time. Accept/silence cancels and restores the actual deduction once; decline resumes saved time. A pending request supersedes preparation expiry and blocks preparation actions. |
| Preparation and fulfillment | `services/commerce.ts`, `services/deadlines.ts` | Ready branches by delivery/pickup; preparation uses the locked lead time. Delivery starts a 72-hour clock at Ready; dispatch never resets it. First non-refusal failure keeps Out for Delivery and starts one 72-hour retry; second failure/expiry cancels. Pickup has 168 hours from Ready. Eligible fulfillment cancellations require explicit manual restock, once. |
| Cash and handover | `core/money.ts`, `services/commerce.ts` | Decimal-string HTTP amounts and integer-cent calculations; exact cash retained equals amount due. Collection, Paid, handover and Awaiting Buyer Confirmation occur together. Short cash records an unsuccessful event and leaves Unpaid; pickup shortage does not consume a delivery attempt. |
| Completion and report clocks | `services/deadlines.ts`, `services/commerce.ts` | Normal completion after 72 hours from handover; qualifying Submitted report extends automatic completion to 168 hours from the same handover. Buyer confirmation can finish earlier. Completion does not resolve the report or prove physical receipt. |
| Problem reports | `routes/reports.ts` | Wrong/missing/damaged within seven days; defects within 60 days; Not Received only for the whole order while awaiting confirmation. Same-order line ownership, up to three private photos or applicable explanation, optional Replace/Refund preference, Submitted-only status. No refund/replacement execution. |
| Authorized projections | `services/order-view.ts`, `services/commerce.ts`, order/report routes | Separate payment/request state, server deadlines and advisory allowed-action lists. Every mutation still enforces its own rules. Terminal Supplier views/replays omit recipient name/mobile/address. Supplier reports exclude joined Buyer contact. |
| Notifications and failure records | `services/commerce.ts`, `workers/deadlines.ts`, `routes/accounts.ts`, `routes/reports.ts` | Recipient-owned in-app notices, deduplicated reminders, private final Supplier failure count once per cancelled order, no automatic penalties. Foreground polling stays separate from security email. |
| Durable deadline worker | `workers/deadlines.ts`, `workers/run.ts` | Reconstructs due work from persisted state; row locks and state rechecks prevent repeated effects. Strictly expired clocks are settled; equality remains eligible. One-shot or 30-second watch mode; current-permit reminders at 30 days and expiry. Hosting/scheduling was not deployed. |
| Testing Only tools | `routes/testing.ts`, `tests/deadlines.test.ts` | Explicitly injected fixture scope, authorized test operators and controlled clock advancement. Routes are absent from the normal server. Historical production timestamps are never rewritten to simulate time. |
| File boundary | `services/files.ts`, `routes/files.ts`, `scripts/configure-storage.ts` | Generated paths, byte-signature/MIME/size validation, server-managed ownership, private permit/report buckets, short-lived authorized signed links. File access through the owner service is audited. This is not an antivirus/content-disarm implementation. |
| Audit integrity | `core/audit.ts`, `workers/audit-check.ts` | Ordered append-only hash-linked audit rows and a locked chain head; separate from order-event history. A verifier checks sequence, links, hashes and head. Independent external checkpoint custody is still an operational task. |
| Database connection | `core/db.ts` | Parameterized PostgreSQL, CA-verified TLS, bounded pool, statement timeout, transaction rollback and connection release. Current development credentials are privileged; a dedicated least-privilege deployment login remains required before production. |

## 2. Database and migrations

The preserved dictionary supplied **20 tables and 189 modeled fields**. Its reserved table name `order` is deliberately implemented as `public.orders`. Three added public lifecycle columns support logical removal/zone history, giving 192 public columns. Seventeen server-only tables support identity, verification, replay, audit, inventory, files, datasets, staging and preferences.

All 20 business tables and all private support tables have RLS enabled. Anonymous/authenticated direct table grants are denied: Express is the application gateway. This intentional default-deny approach is not a claim that role-scoped direct-Supabase CRUD policies were implemented.

| Hosted/local version | Migration | Purpose |
|---|---|---|
| 20261117172354 | `canvas_business_schema` | Dictionary tables, relationships, uniqueness, constraints, indexes, identity registry and update triggers. |
| 20261117172651 | `canvas_security_support` | Sessions/challenges, limits, replay, stock ledger, audit chain, outbox support and cross-record validation. |
| 20261117173756 | `canvas_contract_corrections` | Correct conditional nullability, restrict existing event-trigger execution, add logical-removal fields, dataset/file registries. |
| 20261117174321 | `canvas_operational_guards` | Active-zone history, staged registration, sensitive-change capabilities, immutable lines and append-only histories. |
| 20261117175350 | `canvas_identity_trigger_fix` | Correct differing Buyer/Supplier trigger record shapes, discovered by live testing. |
| 20261117175830 | `canvas_feature_preferences` | Cart fulfillment preferences and specification-choice suggestions. |
| 20261117181122 | `canvas_transaction_invariants` | Immutable order header, deferred totals/payment/cash/handover consistency, current Supplier acceptance predicate, structured search indexes. |
| 20261117182351 | `canvas_support_indexes` | Remaining support foreign-key lookup indexes without removing any existing index. |

Exact SQL files and the hosted version mapping are in [the migration manifest](../supabase/migrations/applied-manifest.json). Earlier migration corrections remain visible rather than rewriting applied history.

The source abbreviates some cascading deletion behaviors. This implementation deliberately uses restrictive foreign keys and logical removal because deletion was not authorized. That is an engineering retention safeguard, not an approved legal retention period. No retention/disposal job was created.

## 3. Source relationships

| Resource group | Where it was used | Relationship to implementation |
|---|---|---|
| SDD Main Guide and Backend/Database Focus Guide | Shared documents and all 47 specification folders | Separate backend/database ownership; versioned migrations; implementation followed by evidence and later frontend integration. |
| Aligned SRS v7 | Shared policy/architecture, feature behavior and deadline/state/cash/report services | Governs release scope and revised business behavior. Older benchmark descriptions do not override it. |
| TSA Parts A/B/C | Express/Supabase boundaries, managed Auth, Storage, search and release exclusions | Assigns responsibilities and selected technologies. |
| Privacy Policy / Terms drafts | Agreement gates, acceptance history, protected files/contact projections | Maps policy obligations; missing public versions/contact details are not fabricated or declared approved. |
| Tasks 1/2/3 | Transaction ordering, retries, error handling, physical-versus-recorded outcomes | Adds business steps, edge cases and human-error scenarios. |
| System Modeling ZIP | SQL schema, relationships, data types, snapshots, order events and ownership | [The preserved package](baseline/sources/system-modeling/README.md) remains unchanged; diagrams/PDF support the model rather than being treated as executable SQL. |
| Algorithm / Security Checklists and Benchmarking Analysis | Search, exact money, code limits, access controls, audit and test plans | Supporting technical mappings; benchmark performance claims still require measurements. |
| `decision.md` and the four shared documents | Engineering choices and conflict resolutions | Internal development choices now have concrete code; external legal/dataset/publication decisions remain pending. |
| Each feature's six planning documents and existing design specification | Scope, handler assignment and verification record | Feature-by-feature mapping follows below; frontend designs are preserved for the integration stage. |

Exact source identities and retained qualifications remain in [decision.md](baseline/decision.md) and [sources.md](baseline/sources.md).

## 4. Verification and practical limits

The automated unit/HTTP suite passed **30 tests** across seven files. TypeScript checking passed. These include money, normalized contacts/age, challenge hashing, search, deadlines, contact masking, file boundaries, filter-bound cursors, action projections, auth denial, safe errors, health and absence of normal Testing Only routes.

The final live database suite passed **21 cases**, including delivery attempts/manual restock, cross-order report protection, report-extended completion and rejection of Paid without cash/handover. Full cross-connection concurrency acceptance remains open. Inventory writes additionally require expectedStock under the product lock so a stale screen cannot overwrite a changed deduction.

The opt-in live suite runs against actual `canvas-dev` PostgreSQL, exercising the real business services. An enclosing transaction rolls back application fixtures; service transactions use savepoints, and deferred constraints are forced before each simulated service commit. This verifies database behavior without claiming a full frontend/provider/email end-to-end test. Two isolated Auth fixture identities are retained; their passwords are random, no email is sent, and they acquire no persistent Buyer/Supplier business profile. Their local ID cache is ignored by Git.

Recorded final live cases and command outputs are in [backend-verification.md](backend-verification.md). No feature is marked fully accepted just because a shared test passed.

Remaining prerequisites and verification work:

- Supply reviewed public Terms, Privacy Notice and Supplier Terms versions. Registration/publication/new checkout fail closed where required versions are absent.
- Supply approved location, category/item-type/specification/origin and curated synonym datasets. The versioned validation tables exist; no authoritative seed data was invented.
- Connect the existing frontend to the documented contracts and verify its loading, values, success and error behavior. The frontend was outside this implementation authorization.
- Run actual email delivery/code/recovery/change and real Storage round trips with controlled accounts/files. SMTP and complete provider flows were not certified by the current tests.
- Run cross-connection concurrency/race tests, workload/relevance benchmarks, hosted worker scheduling, recovery/backup exercises and role-specific acceptance scenarios. The current suite is targeted verification.
- Configure a dedicated least-privilege deployment database login and independent audit checkpoints. The outbox table is support infrastructure; no general background email dispatcher is claimed.
- Confirm final public policy/retention details, provisional age policy and missing official catalog/location resources; implementation does not settle publication/adviser decisions.

Supabase security review reports intentional **RLS-without-policy INFO** entries because direct client access is denied. Its remaining Auth warning is [disabled leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection). Two [duplicate-index warnings](https://supabase.com/docs/guides/database/database-linter?lint=0009_duplicate_index) are recorded for challenge/session lookups; no index was dropped under the no-deletion instruction. Empty-development-database unused-index INFO entries are not performance measurements.

## 5. How to run the implementation

From `canvas/api`, with private `.env` and the existing CA certificate configured:

```powershell
npm run typecheck
npm test
npm run build
npm run dev
npm run worker            # one sweep
npm run worker:watch      # a separate process, 30-second cadence
npm run audit:verify
npm run test:live         # explicitly targets canvas-dev; retains provider fixtures
```

`storage:configure` reapplies the existing bucket limits; it does not create/delete buckets or objects. `CANVAS_CODE_SECRET` was generated only in the ignored local environment; no credential value is included in this report or committed source. See [backend-api-contract.md](backend-api-contract.md) for request conventions and integration contracts.

## 6. Feature-by-feature implementation map

The following table and the dated sections in the six documents of every feature record the implementation ownership and its verification boundary. “Added” means code/database support exists; it does not mean frontend integration or complete acceptance has passed.

<!-- feature-map-generated -->

| Feature | Scope | Runtime files (routes/services under api/src; tests under api/tests) | Actual verification boundary |
|---|---|---|---|
| [B1.1](../specs/B1.1-buyer-registration/verification.md) | buyer registration | `routes/accounts.ts`, `services/challenges.ts` | Validator tests and live role exclusivity passed. Registration/SMTP/provider end-to-end checks remain open. |
| [B1.2](../specs/B1.2-login-and-email-code-verification/verification.md) | login and email code verification | `app.ts`, `core/security.ts`, `services/challenges.ts` | Code-digest and HTTP access-denial tests passed. Actual delivery, attempt/cooldown/session integration remains open. |
| [B1.3](../specs/B1.3-forgot-and-reset-password/verification.md) | forgot and reset password | `routes/account-security.ts` | Typechecked. Full generic recovery, capability use and provider-session scenario checks remain open. |
| [B1.4](../specs/B1.4-logout/verification.md) | logout | `app.ts`, `core/security.ts` | Typechecked. Repeated logout/provider revocation and device-state clearing integration remain open. |
| [B1.5](../specs/B1.5-profile-addresses-and-password-changes/verification.md) | profile addresses and password changes | `routes/accounts.ts`, `routes/settings.ts`, `routes/account-security.ts`, `services/datasets.ts` | Shared validators and identity constraints passed. Full owner CRUD/new-email/password/provider checks remain open. |
| [B2.1](../specs/B2.1-product-search-and-browsing/verification.md) | product search and browsing | `routes/marketplace.ts`, `services/search.ts`, `core/pagination.ts` | Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open. |
| [B2.2](../specs/B2.2-product-filtering-and-sorting/verification.md) | product filtering and sorting | `routes/marketplace.ts`, `services/search.ts`, `core/pagination.ts` | Search ranking and bound/tampered cursor unit tests passed. SQL search/filter/benchmark acceptance remains open. |
| [B2.3](../specs/B2.3-supplier-store-browsing/verification.md) | supplier store browsing | `routes/marketplace.ts` | Typechecked; private permit fields are excluded by the public Store query. Successful catalog HTTP projections remain open. |
| [B3.1](../specs/B3.1-product-details-price-and-availability/verification.md) | product details price and availability | `routes/marketplace.ts` | Typechecked; private permit fields are excluded by the public Store query. Successful catalog HTTP projections remain open. |
| [B4.1](../specs/B4.1-add-product-and-view-cart/verification.md) | add product and view cart | `routes/marketplace.ts`, `routes/feature-contracts.ts` | Typechecked. Cart grouping/add-versus-replace/removal/choice HTTP scenarios remain open. |
| [B4.2](../specs/B4.2-quantity-removal-and-fulfillment-choice/verification.md) | quantity removal and fulfillment choice | `routes/marketplace.ts`, `routes/feature-contracts.ts` | Typechecked. Cart grouping/add-versus-replace/removal/choice HTTP scenarios remain open. |
| [B4.3](../specs/B4.3-delivery-information/verification.md) | delivery information | `routes/checkout.ts`, `services/quotes.ts`, `services/datasets.ts` | Actual delivery placement exercised address/fee handling; quote HTTP and address ownership edge checks remain open. |
| [B4.4](../specs/B4.4-review-confirm-and-place-orders/verification.md) | review confirm and place orders | `routes/commerce.ts`, `services/commerce.ts`, `services/quotes.ts` | Live checkout replay, changed-payload rejection, no placement deduction, atomic multi-Store rollback and integrity checks passed. |
| [B4.5](../specs/B4.5-cash-payment/verification.md) | cash payment | `services/commerce.ts`, `core/money.ts` | Live placement/cash integrity and exact-cash unit checks passed. No independent payment-settings mutation is created. |
| [B4.6](../specs/B4.6-order-confirmation/verification.md) | order confirmation | `routes/checkout.ts` | Live checkout identity/replay passed through the placement service. Confirmation HTTP projection/frontend acceptance remains open. |
| [B5.1](../specs/B5.1-order-and-payment-status/verification.md) | order and payment status | `routes/commerce.ts`, `services/order-view.ts`, `services/commerce.ts` | Action projection/privacy unit tests and terminal Supplier replay passed. Complete read authorization/pagination scenarios remain open. |
| [B5.2](../specs/B5.2-cancellation/verification.md) | cancellation | `services/commerce.ts`, `services/deadlines.ts` | Live cancellation decline/resumption, silence restoration and double-restock prevention passed. Full races/direct-cancel/manual-answer matrix remains open. |
| [B5.3](../specs/B5.3-receipt-confirmation-and-automatic-completion/verification.md) | receipt confirmation and automatic completion | `services/commerce.ts`, `services/deadlines.ts`, `workers/deadlines.ts` | Live Buyer confirmation and qualifying-report 72/168-hour completion passed; pure deadline equality tests passed. |
| [B5.4](../specs/B5.4-fulfillment-updates-and-exceptions/verification.md) | fulfillment updates and exceptions | `routes/commerce.ts`, `services/commerce.ts`, `services/order-view.ts` | Live Ready/dispatch/failure transitions, terminal masking and pure clock-origin tests passed. |
| [B5.5](../specs/B5.5-order-history/verification.md) | order history | `routes/commerce.ts`, `services/order-view.ts` | Live snapshot immutability and terminal replay privacy passed. Complete history/pagination HTTP checks remain open. |
| [B6.1](../specs/B6.1-buyer-notifications/verification.md) | buyer notifications | `routes/accounts.ts`, `services/commerce.ts`, `workers/deadlines.ts` | Transactional notice writes participated in live actions. Recipient reads, permit/reminder timing and complete deduplication checks remain open. |
| [B7.1](../specs/B7.1-problem-report-submission-and-viewing/verification.md) | problem report submission and viewing | `routes/reports.ts`, `services/deadlines.ts`, `services/files.ts` | Live cross-order report-line rejection and report completion extension passed. Submission/view/private-photo HTTP matrix remains open. |
| [S1.1](../specs/S1.1-supplier-registration/verification.md) | supplier registration | `routes/supplier-registration.ts`, `services/files.ts`, `services/challenges.ts` | Live role exclusivity and file-boundary unit checks passed. Staged permit/provider/mail end-to-end checks remain open. |
| [S1.2](../specs/S1.2-login-and-email-code-verification/verification.md) | login and email code verification | `app.ts`, `core/security.ts`, `services/challenges.ts` | Code-digest and HTTP access-denial tests passed. Actual delivery, attempt/cooldown/session integration remains open. |
| [S1.3](../specs/S1.3-forgot-and-reset-password/verification.md) | forgot and reset password | `routes/account-security.ts` | Typechecked. Full generic recovery, capability use and provider-session scenario checks remain open. |
| [S1.4](../specs/S1.4-logout/verification.md) | logout | `app.ts`, `core/security.ts` | Typechecked. Repeated logout/provider revocation and device-state clearing integration remain open. |
| [S1.5](../specs/S1.5-profile-and-password-changes/verification.md) | profile and password changes | `routes/accounts.ts`, `routes/settings.ts`, `routes/account-security.ts`, `services/datasets.ts` | Shared validators and identity constraints passed. Full owner CRUD/new-email/password/provider checks remain open. |
| [S2.1](../specs/S2.1-store-setup-and-publication/verification.md) | store setup and publication | `routes/marketplace.ts`, `routes/settings.ts`, `routes/feature-contracts.ts` | Typechecked; schema permits only one Store/current permit and retains histories. Publication/replacement HTTP acceptance remains open. |
| [S2.2](../specs/S2.2-cash-payment-settings/verification.md) | cash payment settings | `routes/feature-contracts.ts`, `services/commerce.ts` | Live cash-method/order consistency was exercised; fulfillment-derived method projection is implemented. |
| [S3.1](../specs/S3.1-delivery-setting-and-capacity/verification.md) | delivery setting and capacity | `routes/marketplace.ts`, `routes/feature-contracts.ts` | Typechecked; delivery fee path exercised in live placement. Full zone overlap/coverage/settings HTTP tests remain open. |
| [S4.1](../specs/S4.1-categories-and-specification/verification.md) | categories and specification | `routes/feature-contracts.ts`, `services/datasets.ts` | Typechecked. Definition/range/origin/suggestion scenarios await official dataset fixtures. |
| [S4.2](../specs/S4.2-product-creation-and-images/verification.md) | product creation and images | `routes/marketplace.ts`, `routes/files.ts`, `services/datasets.ts` | File signature/size unit checks passed. Product creation and real file/database staged failure scenarios remain open. |
| [S4.3](../specs/S4.3-product-changes-and-removal/verification.md) | product changes and removal | `routes/marketplace.ts`, `routes/feature-contracts.ts` | Live immutable order snapshots passed. Owner edit/logical removal HTTP scenarios remain open. |
| [S4.4](../specs/S4.4-price-inventory-and-availability/verification.md) | price inventory and availability | `routes/feature-contracts.ts`, `services/commerce.ts` | Live exact-once acceptance/restock exercised inventory locking/ledger. Direct adjustment/price bounds and concurrent overwrite tests remain open. |
| [S5.1](../specs/S5.1-order-visibility/verification.md) | order visibility | `routes/commerce.ts`, `services/order-view.ts`, `services/commerce.ts` | Action projection/privacy unit tests and terminal Supplier replay passed. Complete read authorization/pagination scenarios remain open. |
| [S5.2](../specs/S5.2-acceptance-and-decline/verification.md) | acceptance and decline | `services/commerce.ts`, `routes/commerce.ts` | Live exact-once whole-order deduction/replay passed. Insufficient multi-line stock/decline correction/concurrency matrix remains open. |
| [S5.3](../specs/S5.3-cancellation-request/verification.md) | cancellation request | `services/commerce.ts`, `services/deadlines.ts` | Live cancellation decline/resumption, silence restoration and double-restock prevention passed. Full races/direct-cancel/manual-answer matrix remains open. |
| [S5.4](../specs/S5.4-preparation-and-ready-status/verification.md) | preparation and ready status | `services/commerce.ts`, `services/deadlines.ts`, `workers/deadlines.ts` | Live Ready branches and pure deadline/cancellation-priority checks passed. Preparation expiry/race/reminder matrix remains open. |
| [S5.5](../specs/S5.5-supplier-failure-records/verification.md) | supplier failure records | `routes/reports.ts`, `services/commerce.ts` | Live second-delivery-failure final attribution passed. Failure-record listing and complete attribution matrix remain open. |
| [S6.1](../specs/S6.1-dispatch-delivery-and-privacy/verification.md) | dispatch delivery and privacy | `routes/commerce.ts`, `services/commerce.ts`, `services/order-view.ts` | Live Ready/dispatch/failure transitions, terminal masking and pure clock-origin tests passed. |
| [S6.2](../specs/S6.2-failed-delivery-and-redelivery/verification.md) | failed delivery and redelivery | `services/commerce.ts`, `services/deadlines.ts` | Live first/second delivery failure and explicit exact manual restoration passed. Retry-deadline races/refusal matrix remains open. |
| [S6.3](../specs/S6.3-cash-collection/verification.md) | cash collection | `services/commerce.ts`, `core/money.ts` | Live cash/payment/handover atomicity, short-cash nonpayment and deferred invalid-Paid rejection passed. |
| [S6.4](../specs/S6.4-pickup-handover-and-expiry/verification.md) | pickup handover and expiry | `services/commerce.ts`, `services/deadlines.ts` | Live pickup cash shortage and successful handover passed; 168-hour pickup deadline unit test passed. |
| [S7.1](../specs/S7.1-completed-and-previous-orders/verification.md) | completed and previous orders | `routes/commerce.ts`, `services/order-view.ts` | Live snapshot immutability and terminal replay privacy passed. Complete history/pagination HTTP checks remain open. |
| [S7.2](../specs/S7.2-timer-testing/verification.md) | timer testing | `routes/testing.ts`, `services/deadlines.ts`, `tests/live-database.ts` | Normal server test routes return 404. Injected-clock pure/live fixture checks passed; complete harness HTTP operator checks remain open. |
| [S8.1](../specs/S8.1-supplier-notifications/verification.md) | supplier notifications | `routes/accounts.ts`, `services/commerce.ts`, `workers/deadlines.ts` | Transactional notice writes participated in live actions. Recipient reads, permit/reminder timing and complete deduplication checks remain open. |
| [S9.1](../specs/S9.1-view-a-problem-report/verification.md) | view a problem report | `routes/reports.ts`, `services/deadlines.ts`, `services/files.ts` | Live cross-order report-line rejection and report completion extension passed. Submission/view/private-photo HTTP matrix remains open. |


## 7. Supporting files and handoff

`api/tsconfig.json` checks source, scripts and tests; `tsconfig.build.json` builds runtime/scripts separately. `vitest.config.mts` discovers source tests only, preserving generated output without executing compiled test duplicates. `package.json` provides dev/start/build/test/live-test/worker/audit/storage commands. `.env.example` lists required configuration without credentials; `.gitignore` protects local secrets, certificates, generated output and fixture identity cache.

`routes/aliases.ts` delegates the approved catalog/report/fulfillment/account-change paths to shared controllers. `services/agreements.ts` blocks new trade until current Supplier acceptances exist while retaining access to existing obligations. `scripts/update-feature-records.cjs` maps all 47 existing folders and updates only their six backend/database records, retaining every design specification. The JSON feature map and migration manifest make that ownership/version history machine-readable.

Evidence files: [unit and HTTP output](verification/backend-unit-2026-11-18.txt), [live SQL output](verification/backend-live-2026-11-18.txt). Feature-specific remaining work is recorded in each verification.md/tasks.md; none is marked fully accepted solely by these global checks.
