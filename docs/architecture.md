# CANVAS shared architecture

| Item | Value |
|---|---|
| Status | Established working draft, 18 November 2026. Documentation only; implementation and decision approval are separate. |
| Owner | Backend Developer; Frontend and Database Developers review their interfaces; Project Lead coordinates. |
| Scope | Release 1 Buyer/Supplier application in the existing mobile/, api/ and supabase/ projects. |
| Decision reference | [Backend readiness proposal](baseline/decision.md). C/P entries remain Proposed until explicitly approved. |

Read with [security.md](security.md), [data.md](data.md), [policy.md](policy.md), [PRD.md](PRD.md) and [constitution.md](constitution.md). The constitution's frontend-only assignment and combined tech-spec wording are historical context requiring a later aligned update; this document follows the user's separate backend-spec.md/database-spec.md workflow. Existing screens, components and feature folders are retained.

## 1. Evidence and source use

The preserved local [System Modeling package](baseline/sources/system-modeling/README.md) includes the [diagram index](baseline/sources/system-modeling/CANVAS_Diagram_Image_Index.md), [Use Case](baseline/sources/system-modeling/CANVAS_Use_Case_Diagram.md), and [DFD](baseline/sources/system-modeling/CANVAS_DFD.md). Its original files remain unchanged; decision proposals do not silently amend the model.

Exact reviewed resource links and aliases are in [decision.md section 2](baseline/decision.md#2-source-key). Do not interpret a design selection as an implemented or tested feature.

| Resource | Use here |
|---|---|
| SRS v7 alignment, 10 November 2026 | Required behaviors, release boundaries, authentication gate and revised lifecycle rules. |
| TSA A / B / C | Selected technologies, component responsibility, service connections, algorithm placement and implementation sequencing. |
| T1 / T2 / T3 | Actor activities, system/human boundary, exceptional flows and checks. |
| ZIP Use Case / DFD / Image Index | Buyer/Supplier actors; seven parent processes and 37 Level 2 subprocesses; identifiable diagrams and flows. |
| ZIP ERD / Data Dictionary | Business persistence and operation dependencies, linked through data.md. |
| ALG / SEC / BM | Search, scheduler, audit and security implementation mappings; older benchmark descriptions are reconciled against actual SRS clauses. |
| PP / TC | Processing and agreement obligations, linked through policy.md. |

Repository inspection in this conversation found an Expo frontend with 47 design-spec folders, an Express health endpoint, database diagnostics and Supabase configuration. Feature screens include simulated/local behavior. This is not evidence of completed backend integration. A prior Supabase metadata check found canvas-dev healthy with no public application tables; recheck live schema and migration history before implementation. No live state is asserted by this file.

## 2. Components and responsibility

| Component | Responsibility | Trust boundary |
|---|---|---|
| Expo/React Native, mobile/src/ | Screens, forms, navigation, non-authoritative UI validation, permitted session storage, API requests and response mapping. | Device input, prices, role claims and clocks are untrusted. |
| Express, api/src/ | Validate requests; verify identity/session/Canvas code gate; authorize role/ownership; run business services; format permitted responses. | Only trusted server code may use privileged credentials. |
| Supabase Auth | Managed credentials/password hashes, identity and provider sessions. | Provider identity is necessary but not sufficient for Canvas business authorization. |
| Supabase PostgreSQL | Business/support records, constraints, atomic operations, locks, indexes and access policies. | Client requests cannot directly bypass protected operations. |
| Supabase Storage | Public listing/branding objects where permitted, private permits/report photos. | A path or object ID is not authorization. |
| Email adapter | Custom Canvas security email through Nodemailer/Gmail, using the existing configuration where applicable. | Delivery is an external side effect and not a database commit. |
| Deadline worker | Persistent due-time processing, state recheck, deduplicated outcomes and recovery after interruption. | Worker uses explicit system authority, never a client-supplied actor. |
| Audit verifier/backup job | Verify security-chain checkpoints and exercise protected recovery. | Separate operational access and evidence; no user-facing Admin module in R1. |

Frontend -> Express -> authorized service -> database operation is the protected business path. Express also mediates private-file authorization and calls managed Auth/email services through adapters. Any public catalog access must be explicitly specified; C25 proposes verified read-only Supplier catalog access, not public access.

## 3. Existing folder integration and proposed organization

Keep api/src/server.ts as the entry point; preserve /health. Before adding a client, mail transport or connection pool, inspect existing code and scripts. Installed dependencies do not establish a working feature.

| Proposed API area | Purpose |
|---|---|
| routes / controllers | HTTP parsing and responses; no independent inventory/status logic. |
| middleware | Session verification, Canvas gate, role/ownership, request limits, errors and request IDs. |
| services | Account, store, catalog, cart, checkout, order actions, fulfillment, reports and notifications. |
| repositories or data-access adapters | Typed database-operation inputs/results; transaction-aware operations. |
| integrations | Auth, email and Storage adapters; secrets stay server-side. |
| workers | Deadline, notice delivery and maintenance jobs with bounded recovery. |

These are proposed responsibilities, not folders to create automatically. Each feature plan assigns exact target files and owners, including Database-owned data-access files under api/src/. One API serves both roles; authorization separates them.

## 4. Identity and account lifecycle

The source-selected design uses Supabase-managed passwords followed by a custom Express email-code gate (A/B; C15). Code/challenge implementation belongs in technical support records rather than buyer/supplier profiles. Provider email confirmation and Canvas session verification are distinct. Do not infer aal2 or native MFA from the custom gate.

1. Registration validates fields, normalized uniqueness, provisional eligibility, applicable acceptance versions and Supplier permit requirements. Trusted server provisioning creates managed identity plus required application records; Supplier registration carries the name into an unpublished Store.
2. Auth provisioning, SQL writes and Storage uploads are different systems. The feature contract must define a durable registration attempt, idempotent retries and restricted incomplete state. Compensate or clean failed setup without deleting a successfully established account on an ambiguous retry.
3. Successful password authentication permits challenge operations only. Protected data remains unavailable until session-bound verification and eligibility/role/ownership checks pass.
4. Recovery is purpose-isolated and pre-login. C16 proposes an opaque recovery context and single-use reset capability. Its five-minute capability lifetime and C17 session replacement are pending engineering choices.
5. Logout/revocation clears Canvas verification and rejects protected reuse even if an old JWT has not expired.

Provider sign-up/confirmation/mail settings and actual token-revocation behavior must be verified against this flow in the registration/login specifications. No settings are changed by this document.

## 5. Process-to-service mapping

DFD arrows represent information, not a mandatory sequence of independent network calls. Use cases and subprocesses are not automatically endpoints.

| DFD parent | Service responsibility | Main persistence |
|---|---|---|
| 1.0 Accounts/sign-in | Register, challenge, login, recover, profile change, logout. | Managed identity, profiles, acceptances, permits, technical auth records. |
| 2.0 Store/products | Draft/publication, fulfillment settings, listing/stock maintenance. | Store/catalog/settings and inventory history. |
| 3.0 Browse/cart | Address management, eligible search, product/store reads, grouped cart. | Addresses, listings/settings and cart items. |
| 4.0 Checkout | Revalidate every selected group, snapshot, create all Supplier orders or none. | Orders, lines, payment, request idempotency and notices/history. |
| 5.0 Accept/decline | Whole-order decision; atomic stock checks/deduction; no-response timeout. | Order, product/inventory and events. |
| 6.0 Fulfillment | Ready/dispatch, exact cash and handover, failed attempts, cancellation response. | Order/payment/cash, request and event records. |
| 7.0 Tracking/reports/notices | Own-record projections, receipt/completion, reports and authorized notices. | Orders, reports/item links and notifications. |

Physical entities and logical-store crosswalk are maintained in data.md. D8 includes order history for planning; it is not a separate technical audit specification.

## 6. Contracts and atomic operations

- backend-spec.md owns HTTP method/path, caller, input/output/error contract and business sequence. database-spec.md owns typed operation inputs/results, permissions, atomicity and migrations. Link contracts instead of maintaining different copies.
- Server derives actor/role, totals, snapshots, method and time. No general client-controlled status setter. Recheck state in the same operation as its effects.
- One placement transaction creates all selected Supplier orders and associated required records, or none. Acceptance deducts every required line or none. Cash collection, Paid status and handover commit together.
- Acquire locks consistently; define concurrency/idempotency tests. SMTP and external Storage calls do not run while business locks are held. Use persisted delivery intent/outbox or an equivalent reviewed recovery design.
- C23 proposes decimal strings over HTTP, NUMERIC(scale 2) in SQL and exact service arithmetic. C27 proposes orders as the physical name for source order. Both remain labelled proposals until approved.
- Retry behavior must distinguish a known rejection from an unknown commit result. Use an idempotency lookup to recover ambiguous outcomes; never silently create another order.

## 7. Search and scheduled work

All R1 search capabilities remain required: indexed SQL, pg_trgm typo matching at the source-selected 0.3 threshold, TF-IDF/cosine and curated synonym expansion. Structured specification matching excludes free-text descriptions as proof of equivalence. Candidate fields, query expansion, pagination and the combined ordering require a feature contract; C14/P03 propose one, not an approved external AC. Keep the corpus bounded to permitted published records.

Deadlines are persistent server data. Workers recheck current status and cancellation/report guards before effects. Original deadlines survive retries/restarts. Cancellation pause/resume, first delivery versus retry windows, pickup and completion are distinct clocks. The SRS accepts a valid action at equality; C04's post-lock timestamp interpretation remains proposed. P12's 30-second worker cadence is also proposed, not an instant processing guarantee.

Retain authenticated foreground polling at 15 seconds under the supplied SRS/Part A design. Background polling is not user activity. R1 direct Realtime business subscriptions and push notifications are not selected. Do not promise OS background alerts from foreground polling.

## 8. Environments and runtime access

| Area | Convention |
|---|---|
| Local | Reuse existing api/mobile commands and private environment configuration; actual scripts are authoritative. |
| canvas-dev | Agreed development target; inspect metadata/migration history before any authorized application. |
| Demonstration/hosting | Planned platforms in A do not prove a deployed service; budget, availability and email quota remain pending. |
| Git | Migrations and code make changes reproducible; pulling Git does not apply hosted SQL or provide secrets. |
| Supabase plugin | Assistant management access is distinct from application runtime credentials and permission checks. |

Variable names such as EXPO_PUBLIC_API_URL, GMAIL_USER and GMAIL_APP_PASSWORD describe existing conventions only. Inspect examples/code before choosing additional names; never include actual values in documents or public mobile variables. A proposes a session-pooler approach; verify current project endpoint, TLS and limits when connecting. No pricing, capacity or provider behavior is guaranteed here.

## 9. Readiness and handoff

First specify Buyer registration and shared identity/challenge dependencies, then verify registration -> email -> password/code login -> own-profile read -> logout with real database operations. Extend Supplier setup/catalog, checkout, acceptance, fulfillment and exceptions. Required search, audit, private-file and restore work stays in R1.

Architecture is implementation-ready for a selected feature only when its relevant C/P decisions are approved, roles/data contracts agree, target files are assigned and checks are written. Gate dependent work on unresolved behavior, not the whole repository. See decision.md section 8 for independent work and external blockers. This file records no passed implementation checks.


## Implementation linkage — 18 November 2026

The approved backend/database implementation now has concrete code and applied canvas-dev migrations. See [implementation report](backend-implementation-report.md), [API contract](backend-api-contract.md), [verification evidence](backend-verification.md) and [47-feature status map](backend-feature-status.json). This does not certify frontend acceptance, public policy approval, official dataset contents, legal retention periods or production readiness. Original source qualifications remain in force.

## Phase 1 integration — 18 November 2026

Existing mobile routes share an Express client, verified session handling, and a focus-triggered data refresh hook. Checkout forwards per-Store groups to the server for quoting and atomic placement. See the [Phase 1 integration checkpoint](phase-1-integration.md) for completed checks and open acceptance.
