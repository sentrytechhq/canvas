# CANVAS shared policy implementation reference

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



| Item | Value |
|---|---|
| Status | Established working draft, 18 November 2026. Internal development reference, not published Terms or Privacy Notice. |
| Owner | Project Lead coordinates policy/source decisions; Backend, Database and Frontend implement their assigned effects. |
| Decision boundary | [decision.md](baseline/decision.md) contains proposed resolutions, not blanket approval. Adviser/proponent/publication approval cannot be inferred from creating these documents. |

Read with [architecture.md](architecture.md), [security.md](security.md) and [data.md](data.md). Original policy documents retain their own identity, outline, disclosures and approval status. This file maps them into implementation; it does not replace or silently revise them.

## 1. Source authority and relationships

The unchanged [local System Modeling package](baseline/sources/system-modeling/README.md), particularly its [Use Case](baseline/sources/system-modeling/CANVAS_Use_Case_Diagram.md) and [ERD](baseline/sources/system-modeling/CANVAS_ERD.md), supports the business and data-policy mappings. Its retained source qualifications remain applicable.

Resource aliases and exact reviewed copies: [decision.md section 2](baseline/decision.md#2-source-key).

| Source group | Contribution | Interpretation |
|---|---|---|
| Aligned SRS v7 | Revised behavior, release scope, acceptance/version/privacy requirements. | Use the explicit alignment record for revised behavior; retain pending notes. |
| PP v2 / TC v2 | Declared privacy practices, responsibilities, user rights/disclosures and agreements. | Publication drafts with missing details; not evidence that controls are implemented. |
| T1/T2/T3 | Business activities, physical-human boundary, supported edge/error outcomes. | Derived scenarios/design choices are not invented official ACs. |
| ZIP Use Case/DFD/ERD/dictionary | Actors, record ownership, acceptance history, order snapshots, private files and retained records. | Model approval wording and indefinite-retention statements need C20/C26 resolution. |
| TSA A/B/C, ALG/SEC/BM | Technical control mapping, release sequencing and conflict register. | Compatible engineering choices support behavior; older benchmark interpretations do not override aligned SRS clauses. |
| Existing baseline source copies | Business Rules, User Stories, HTA, charter/context/priorities. | Exact version/approval and actual passages must be traced; source-register citations may need correction. |

Keep the Philippine Data Privacy Act (RA 10173), its implementing framework and applicable review commitments referenced in the original PP/TC. This internal mapping does not certify legal compliance, prescribe new legal deadlines, or substitute registration acceptance for every processing basis. Required owner/privacy review remains visible.

## 2. Business policy to implementation map

| Policy | Required behavior / decision status | Implementation relationship |
|---|---|---|
| Buyer/Supplier scope | R1 cash workflows; Admin, live payment/refunds and other deferred capabilities remain outside R1. Preserve exact SRS release distinctions. | PRD scope; architecture services; feature guards. P14 tracks later labels. |
| Account eligibility | Provisional 18+ Buyer and adult Supplier representative; no R1 parental-consent flow. DOB is not documentary identity verification. | Server registration validation; protected DOB field. Adviser confirmation pending (C20). |
| Role/store ownership | Selected model: one role per Auth account and one Store per Supplier; registered name carried into unpublished Store. | Data constraints and concurrency-safe identity registry proposal; no duplicate Store creation during setup. |
| Auto-approval | Account/status auto-approval does not authenticate a permit or replace email/session verification. | Separate display status, provider identity and Canvas gate. |
| Permit on file | Private current/historical uploads, required initial valid file/date, expiry labels/reminders; expiry alone does not block R1 trading. | Private Storage, current-permit transaction, authorized links and public status-only projection. |
| Store visibility | Publication checks required setup; hours optional. Unpublish hides new sales while open orders continue. | Server publication prerequisites and catalog visibility; do not hide ongoing fulfillment from owner. |
| Whole Supplier order | One fulfillment choice per Supplier group; no partial acceptance/substitution. | Revalidate checkout/acceptance and reject unsupported transitions. |
| Stock | No cart/placement reservation/deduction; acceptance deducts atomically. Restore only actual deduction once. | Aligned SRS C01: qualifying pre-Ready request restoration automatic; other eligible cancellations offer manual restock. |
| Prices/snapshots | Buyer acknowledges changed amounts before placement; placement locks applicable product/fee/lead-time details. | Immutable order/line snapshots; exact server totals. |
| Cash only | Delivery assigns COD, pickup assigns Cash on Pickup. Full retained cash is required for successful handover. | Payment and cash states separated from order status; C11/C23 conventions. |
| Missing delivery fee | Missing differs from explicit zero. Block delivery; permit offered pickup only through explicit whole-group switch. | C12 aligns broad TC wording with the SRS; no silent method switch. |
| Cancellation | Direct before acceptance; one request after acceptance before Ready; pause and resume; 24-hour silence accepts request. | C02 action/worker guard and actual-stock reversal; no unanswered-request Supplier failure. |
| Delivery/pickup | Initial delivery 72h from Ready; one retry 72h from first failure; pickup 168h from Ready. | Separate persistent clocks; dispatch/retry does not reset them. |
| Completion | Normal 72h from handover; qualifying report changes automatic completion to 168h from same handover; Buyer can confirm earlier. | C03; completion does not prove receipt or resolve reports. |
| Reports | Wrong/missing/damaged seven days; defective 60 days; Not received only Awaiting Buyer Confirmation. Reports remain Submitted. | Reason/window/ownership validation; item reports identify same-order lines; optional Replace/Refund preference. |
| Photo exceptions | Wrong/damaged/defective requires photo or allowed short reason. Missing/non-receipt may omit text/photos. | Up to three private JPG/PNG <=5 MB; P04 proposed text limits await approval. |
| Failure counts | Final eligible attribution at most once/order; never both Buyer and Supplier. No automatic R1 penalties. | Separate event attribution from final count; successful outcome does not inherit an earlier failed-attempt count. |
| Physical responsibility | Suppliers handle actual goods/cash; Buyers receive/pay. | Validation/history does not prove shelf stock, authentic permits, actual cash receipt or physical delivery. |

C01–C13 largely restate aligned SRS behavior but their decision-register reconciliation is still pending. The four shared documents do not revise the original resource copies by implication.

## 3. Agreement lifecycle

Show the applicable notice/terms before registration fields or permit upload as required by the SRS. Buyer registration records general Terms and Privacy Notice versions/time. Supplier has separate general acceptance and Supplier-terms controls. Preserve historical acceptances; the database must identify exactly one owner and accepted document type/version.

Material changes require applicable reacceptance at sign-in. Each placed order snapshots the accepted Terms/Privacy versions; new versions do not rewrite historical transaction snapshots. Refusal blocks new Buyer orders or hides a Supplier Store from new orders, while authorized open-order actions and history remain accessible. Do not equate refusal with account logout/deletion or abandon existing obligations.

P09: final text, Supplier terms, official organization/contact, approved version/effective date and complaint notice remain prerequisites for public use. Development can use clearly labelled draft fixture versions; it must not present them as published/legally approved. This document supplies no missing contact, organization or approval signature.

## 4. Data use and disclosure map

| Information | Operational purpose | Permitted exposure / limitation |
|---|---|---|
| Account identity, contact, DOB | Registration, eligibility, access and own-profile maintenance. | Authorized owner/service; only transaction-required recipient details disclosed under active-order rules. |
| Credentials/challenges/session records | Managed password authentication and purpose-bound verification. | Server/provider-controlled; no plaintext password/code or exposed token logs. |
| Store/product data | Publication, comparison/search and purchase. | Only permitted published fields; permit file/expiry details excluded from public projection. |
| Permit files/history | Record presence/current expiry and authorized support access. | Supplier/authorized team only, logged access; no authenticity claim. |
| Delivery/recipient/order snapshots | Fulfillment, historical transaction consistency and permitted support. | Owning Buyer and eligible Supplier views; mask Buyer contact after terminal outcomes across every response surface. |
| Cash/order events | Exact amount/status and action history. | Authorized order parties with minimized details; not proof of physical cash transfer. |
| Reports/photos | Record eligible complaint/preference and allow relevant viewing. | Authorized Buyer/Supplier/team scope; private photos; no automated remedy/liability finding. |
| Notices | Recipient order/permit/report updates and reminders. | Intended recipient only; no unnecessary contact details; linked object separately authorized. |
| Audit/backups | Integrity, incident investigation and recovery. | Restricted operational access; data minimization and retention review apply to copies too. |

Terminal contact masking includes indirect joined history, event text, search, exports and caches, not only hidden UI fields. Model snapshot retention does not grant permanent Supplier access. Defect reporting may still be eligible after completion without exposing terminal Buyer contacts or reopening the order.

## 5. Notifications and security communication

R1 notices are in-app with authenticated foreground polling. Email serves security verification, not an assumed general email-reminder channel. No push/OS alarm/background-delivery guarantee is established.

Retain role-specific 12-hour reminders for applicable non-payment deadlines, once per intended event/recipient with pause/resume deduplication. Cash orders have no online-payment expiry reminder. Permit reminder is 30 days before current expiry or immediately at upload with 30 or fewer days left; one expiry notice, superseded by valid replacement. Read timestamps never move business deadlines.

Normal email codes require real delivery. Only isolated Testing Only mode may display labelled simulated codes. Demo/test labels do not establish production security or equivalent email verification.

## 6. Retention, rights requests and incidents

| Category/process | Current disposition | Required next decision |
|---|---|---|
| DOB/account/order/report/file retention | Protected persistence is required; category periods remain unresolved. | C19/C20: persistent does not mean forever; adviser-reviewed schedule and disposal plan. |
| Earlier permits/acceptances | Historical records are retained under the model. | Disposal, access and backup handling under the approved schedule; no generic owner delete. |
| Audit retention | A proposes school-year retention; SRS distinguishes policy confirmation. | Approve period and protected chain-segment archival; never remove the middle of a live chain blindly. |
| Backup copies | P13 proposes seven days with protected separate DB/file recovery. | Align retention and legal holds/cleanup with approved schedule and measure restoration. |
| Self-service export/deletion | Deferred feature scope. | Deferral does not remove baseline privacy-request handling commitments. |
| Manual privacy requests | C21 proposes named owner, verified requester, restricted response and evidence. | Actual monitored channel/procedure; proposed 15-day internal target is not a legal deadline. |
| Incident escalation | P10 proposes named owner and internal 24-hour escalation. | Review external notification/response obligations; do not equate internal target with a statutory deadline. |

Do not invent a post-defense grace period or enable irreversible purge from a placeholder schedule. Record retention fields/purpose, trigger, duration, permitted access, disposal method, backup lag and exceptions when approved. No legal recommendation or legal-compliance result is created by this file.

## 7. Decision and verification boundaries

| Needs confirmation | Relevant proposal |
|---|---|
| Combined ranking and Supplier catalog scope | C14/C25, P03; do not infer purchasing privileges from read-only search. |
| Session durations, reset/changed-session behavior and limits | C16–C22, P06–P08; implementation defaults require approval. |
| Model support structures and unknown annotations | C26–C28, P05; no automatic schema implementation. |
| Catalog/location/field-bound datasets | P01/P02/P04; samples are not authoritative values. |
| Publication, retention, contact and external review | C19–C21, P09/P10/P13; technical drafting can proceed independently. |

The feature spec.md names required user behavior; backend-spec.md defines enforcement; database-spec.md defines persistent effects/access; design-spec.md defines user presentation. Verification must demonstrate accepted versions, refusal behavior, deadline outcomes, privacy masking, private files and real delivered-code behavior. Record actual results separately from policy intent.

Changes to this reference follow the existing baseline decision/source-alignment/traceability records. Do not mark policy publication, business approval, security assessment or feature completion passed because documentation exists.


## Implementation linkage — 18 November 2026

The approved backend/database implementation now has concrete code and applied canvas-dev migrations. See [implementation report](backend-implementation-report.md), [API contract](backend-api-contract.md), [verification evidence](backend-verification.md) and [47-feature status map](backend-feature-status.json). This does not certify frontend acceptance, public policy approval, official dataset contents, legal retention periods or production readiness. Original source qualifications remain in force.

## Phase 1 integration — 18 November 2026

The supplied Buyer Terms and Privacy drafts are identified locally as development version v2.2026-11-13-dev. Supplier Terms and its configured version remain necessary for Supplier signup, publication and marketplace eligibility. See the [Phase 1 integration checkpoint](phase-1-integration.md) for completed checks and open acceptance.
