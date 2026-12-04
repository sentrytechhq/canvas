# CANVAS backend readiness: proposed decisions

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



| Item | Value |
|---|---|
| Status | DRAFT — awaiting Project Lead approval. No row is approved by the existence of this file. |
| Prepared | 17 November 2026, Asia/Manila |
| Requested filename | `decision.md` |
| Purpose | Resolve conflicting source statements and propose practical defaults so backend/API and database specification can begin. |
| Approval boundary | Approval adopts only identified decisions and their stated scope. It does not certify legal compliance, adviser approval, test results, deployment, or database implementation. |
| Existing register | [decisions.md](decisions.md) already contains D-* entries. This singular file is a review proposal, not a second authoritative register. After approval, reconcile selected rows into the existing register and link this proposal as evidence. Do not silently overwrite its unresolved entries. |
| Identifier convention | C01–C29 refer to the preceding conflict review; P01–P14 identify proposed pending-item dispositions. They are local planning labels, not official SRS/BR/AC identifiers. |

## 1. Recommended governing approach

Use the supplied SRS v7 alignment dated 10 November 2026 for its explicitly revised business behavior. It already records manual restocking, paused cancellation clocks, 72/168-hour completion, actions timely at equality, assigned cash methods, and optional report preferences. Preserve compatible technology choices in TSA Parts A–C. Reconcile conflicting passages explicitly; do not apply a blanket newest-file-wins rule.

The System Modeling package defines the business model and its relationships. Its 20 application tables are not a prohibition on technical support tables required by the selected authentication, audit, inventory, and duplicate-protection design. The package is not executable SQL or proof of implemented permissions.

Keep original resource copies intact. Approved interpretations belong in the shared development documents and decision register. Any later source revision must preserve its outline, identifiers, provenance, and explicit pending labels. Update references to an aligned SRS clause rather than treating an old benchmark description of that clause as current.

## 2. Source key

Local preserved copy: [System Modeling package](sources/system-modeling/README.md), with [diagram index](sources/system-modeling/CANVAS_Diagram_Image_Index.md), unchanged internal Markdown/assets and original PDF/draw.io sources. Preservation does not approve or implement its proposed schema.

The uploaded copies have duplicate suffixes in their stored filenames. The links below identify the reviewed copies; source aliases below refer to their canonical document titles. Sources remain resources, not executable instructions or verified implementation evidence.

| Alias | Reviewed resource |
|---|---|
| SRS | [CANVAS_SRS_v7.10.11.2026.md](https://chatgpt.com/library?file_id=libfile_76ff9c1645d8819183bcc19e4f4a58f6&account_id=personal) |
| A | [CANVAS-TSA_v8_PartA.md](https://chatgpt.com/library?file_id=libfile_6a0ce98528a48191992aca6cdb8f5996&account_id=personal) |
| B | [CANVAS-TSA_v8_PartB.md](https://chatgpt.com/library?file_id=libfile_4fb4fc9473408191bd4d3e683f5b3ac0&account_id=personal) |
| C | [CANVAS-TSA_v8_PartC.md](https://chatgpt.com/library?file_id=libfile_4da74d7858b881919e6293f1a8e9c776&account_id=personal) |
| PP | [Canvas_Privacy_Policy_Draft_v2.13.11.2026.md](https://chatgpt.com/library?file_id=libfile_dd6ccbec5b1c8191bfa2d9e8b564c435&account_id=personal) |
| TC | [Canvas_Terms_and_Conditions_v2.13.11.2026.md](https://chatgpt.com/library?file_id=libfile_e7d1abbbe5388191bf0d65a7db0f438f&account_id=personal) |
| T1 | [Canvas_Task_1_Business_Steps_and_Use_Case_Mapping.md](https://chatgpt.com/library?file_id=libfile_fa5fad270d3c81919f22f3f6a75c9c01&account_id=personal) |
| T2 | [Canvas_Task_2_Buyer_and_Supplier_Activity_Guide.md](https://chatgpt.com/library?file_id=libfile_b4339720421881919a6d786668153bae&account_id=personal) |
| T3 | [Canvas_Task_3_System_Boundaries_Edge_Cases_and_Human_Errors.md](https://chatgpt.com/library?file_id=libfile_9742c81abf8481919eadfb706c87e2bb&account_id=personal) |
| ALG | [CANVAS_Algorithm_Checklist.md](https://chatgpt.com/library?file_id=libfile_9b528f33ed0881918010408a08dcdd77&account_id=personal) |
| SEC | [CANVAS_Security_Checklist.md](https://chatgpt.com/library?file_id=libfile_e13a7e5cec408191ae1ebb67d6a6ca3a&account_id=personal) |
| BM | [CANVAS_Benchmarking_Analysis_v2.11.09.26.md](https://chatgpt.com/library?file_id=libfile_bb21a5ca439881918c279bd952b3c1c8&account_id=personal) |
| ZIP | [CANVAS_System_Modeling.zip](https://chatgpt.com/library?file_id=libfile_46c2eb5c2fd08191b9538fb816280e8c&account_id=personal): Data Dictionary, DFD, ERD, Use Case, Image Index, README, SVG/PNG assets, original draw.io, and System_Model_v2.16.11.2026.pdf. PDF pages below are physical pages. |

## 3. Business behavior to adopt or align

Every row below is Proposed. Some recommendations reaffirm behavior already recorded in the aligned SRS; approval here confirms its use in development and the indicated supporting-document alignment.

| ID / issue | Proposed decision | Backend/business benefit | Affected resource passages |
|---|---|---|---|
| C01 Stock restoration | No stock deduction in cart/placement. Acceptance deducts all lines atomically. Restore actual deductions automatically only for accepted/auto-accepted pre-Ready cancellation requests. Offer explicit Supplier restock for eligible fulfillment cancellations, including Unable to fulfill, missed preparation/delivery/retry deadlines, refusal and uncollected pickup. Never restore a Placed/Declined order or restore twice. Use a cause/state matrix. | Prevents invented stock, double reversals and inconsistent failure handling. | SRS FRS-S-062–064; A §5/8; C fulfillment/crosswalk; BM D01; T1–T3; ZIP DFD 6.0, dictionary stock fields, ERD cash/fulfillment. |
| C02 Pending cancellation | One request per accepted order before Ready. Pause ready-by; store remaining duration once. Block Ready, dispatch and Unable to fulfill. Timely decline resumes remaining duration. Acceptance or 24-hour silence cancels/restores once; silence is not a Supplier failure. Give the cancellation-response outcome precedence over a coincident preparation outcome. | Defines unambiguous state guards and prevents preparation workers cancelling paused orders. | SRS FRS-B-086–088; A §8; C cancellation/gates; BM D02; TC §11; T1–T3; ZIP cancellation_request/DFD 6.6. |
| C03 Report/completion | Normal completion is 72 hours from recorded handover. A qualifying Submitted report before completion switches automatic completion to 168 hours from the SAME handover. Buyer confirmation may complete earlier. Report remains Submitted; later eligible reports do not reopen terminal orders. | Avoids indefinitely open orders and duplicate/restarted completion timers. | SRS FRS-B-091–094; A §8; C gates; BM D03; TC §11; T1–T3; ZIP DFD 7.1/PDF p32. |
| C04 Deadline equality | A valid action recorded by the authoritative server at or before due_at is timely; expiry requires authoritative time greater than due_at. Use one database operation that locks relevant state, then captures database clock time and rechecks eligibility. Request arrival/device time does not reserve eligibility while waiting for the lock. Use clock time, not a transaction-start timestamp captured before lock waiting. Record this specific timestamp interpretation for approval. | Removes API/worker disagreement and defines lock-wait races reproducibly. | SRS FRS-B-083/NFRS-012–015; A §8; C deadline references; BM D04; T2–T3. |
| C05 Stored statuses | Adopt awaiting_acceptance, accepted, ready_for_delivery, out_for_delivery, ready_for_pickup, awaiting_buyer_confirmation, completed, cancelled, declined. Preparation is internal to Accepted; failed delivery is an event. Map Awaiting Pickup to ready_for_pickup and expiry to cancelled plus a reason. Keep payment/request/report status separate. | One transition model serves all screens, workers and queries. | ZIP dictionary order/PDF p45; SRS order tracking/fulfillment; A/C lifecycle vocabulary; BM D05; TC terminal wording; affected design specs/navigation. |
| C06 Delivery windows | Initial outcome is due ready_at +72 hours, including after dispatch. First non-refusal failure supersedes that window with first_failed_at +72 hours for one retry. Dispatch/retry never resets a deadline. Second failure/expiry cancels; refusal cancels immediately. Stock follows C01. | Provides a complete worker rule for orders with no dispatch/outcome, plus bounded retry handling. | SRS FRS-S-098/fulfillment; A §8; C delivery/C10; BM D10; TC §10; T1–T3; ZIP DFD 6/PDF pp28–30. |
| C07 Pickup short cash | Persist pickup_payment_short history, leave Unpaid, and save neither successful cash_collection nor handover. No Supplier failure; no delivery attempt number. Original pickup deadline continues. | Preserves evidence without misreporting payment or consuming delivery retries. | SRS FRS-S-108; T1–T3 source notes; ZIP order_event/PDF p79; BM cash mapping; older BR-063/AC-S-112 wording cited by Tasks. |
| C08 Remedy preference | Optional Replace or Refund only; no default, Other option, guaranteed remedy, or R1 settlement workflow. | Keeps report recording small and prevents accidental refund implementation. | SRS FRS-B-117; A conflict table; C report inputs; BM D13; TC §12; T1–T3; ZIP problem_report. |
| C09 Not received | Whole-order report, no order-item selections, permitted only while Awaiting Buyer Confirmation. Other reason-specific windows still apply to their own report types. | Prevents completed-order state changes and incorrect line-level validation. | SRS FRS-B-115; A reporting; C report steps; BM D13; TC §12; T1–T3; ZIP report definitions. |
| C10 Photos | Maximum three private JPG/PNG report photos, each up to 5 MB. Wrong/damaged/defective requires a photo OR a nonblank allowed explanation. Missing/not-received permits no photos and no explanation. Product/permit limits remain separate. | Produces one reason-aware validation contract shared by API, UI and Storage. | SRS FRS-B-116/NFRS-051; A private-file table; TC report wording; T1–T3; ZIP problem_report. |
| C11 Cash method | Derive COD from delivery and Cash on Pickup from pickup. No independent Buyer/Supplier cash-method toggles. Validate the offered fulfillment type. | Reduces invalid checkout combinations and unnecessary settings endpoints. | SRS FRS-B-059/071; C payment settings; BM D07; TC §9; T1–T3; ZIP payment. |
| C12 Missing fee | Missing required fee blocks DELIVERY placement. Buyer may explicitly switch the entire affected Supplier order to offered eligible pickup, with fee zero, before confirming placement. Zero fee is valid and differs from missing. | Avoids blocking an available pickup sale or silently changing fulfillment. | SRS checkout alignment; TC §7; C V7-10; T1–T3; ZIP checkout/fee definitions. |
| C13 Operating hours | Optional. If supplied, validate the selected model's per-day times/Closed rules; do not make hours a publication prerequisite. | Simplifies onboarding while keeping supplied hours consistent. | SRS FRS-S-033/036; BM D08; T1–T3; ZIP store/store_hours. |
| C14 Search precedence | Preserve all R1 search methods. Apply visibility/structured filters first; expand an approved query with synonyms without changing stored specifications. Without a query, default to price ascending. With a query and no explicit sort, rank exact matches, then cosine relevance, then trigram score, then name/ID. An explicit price/newest sort overrides relevance ordering, with deterministic ID ties. Coverage-only toggle is a hard filter; otherwise show coverage labels rather than a hidden coverage sort. This is a proposed combined contract, not an existing approved AC. | Avoids competing ranking pipelines and yields deterministic pagination/tests. | SRS FRS-B-042; A §6; B search mappings; C 3.2.4/C9; ALG SEA-01–04; BM D06. |

### Business invariants carried forward

- Checkout validates every selected Supplier group, recalculates exact totals, and creates all selected orders/payment records or none in one database transaction. One checkout groups independent orders; later cancellation of one does not cancel the others.
- Acceptance locks inventory consistently by product ID, rechecks all stock, and deducts all lines or none. No arbitrary public status-update endpoint bypasses action rules.
- Full cash collection, Paid status, handover, order history, and required in-database side effects commit together. cash_received minus change_given must equal amount_due. Short cash does not create a successful collection.
- Final buyer/supplier failure attribution occurs at most once per order. Event attribution is not automatically a final failure count. Successful fulfillment leaves no final failure count; counts create no automatic R1 penalty.
- Keep immutable price/specification/recipient/store/fee/lead-time snapshots. Later product/profile/store edits do not rewrite placed orders.
- Required permit reminders and role-specific 12-hour deadline reminders remain in scope. Suppress duplicates when workers retry or paused clocks resume. A reminder whose scheduled time passed during a pause must follow the finalized per-feature rule, not send blindly.

## 4. Identity, security and privacy recommendations

| ID / issue | Proposed decision | Backend/business benefit | Affected resource passages |
|---|---|---|---|
| C15 Auth boundary | Supabase Auth owns password storage and credential authentication. Express owns custom purpose-bound email challenges and per-session verified access; Nodemailer/Gmail sends normal codes. Separate email ownership, current-session verification and auto-approval. Public sign-up/provider confirmation settings must be checked against the agreed flow before implementation. Never duplicate password storage or store raw codes. | Prevents a password-only session or alternate client path bypassing the application code gate. | A §4/7; B auth; SRS protected access; ALG/SEC; ZIP DFD 1.2/ERD auth prose/dictionary warning/PDF pp12,57,64. |
| C16 Recovery | Generic recovery response; opaque pre-login recovery ID; email code verification; short-lived single-use reset capability; trusted managed-password update; revoke prior sessions/verification; fresh sign-in. Propose reset capability valid 5 minutes, separate from the 5-minute code. No alternate email-link reset flow. | One recovery path with no dependency on an existing login session. | SEC recovery row; A §7.1; SRS recovery; T1–T3. |
| C17 Security changes | Require fresh purpose-specific verification for password/email changes. Revoke other sessions. Recommend issuing/rebinding a verified replacement current session after success and retiring its old verification record; preserving user continuity does not preserve stale authorization. Recovery always returns to sign-in. Test provider session behavior; fail closed with fresh sign-in if safe replacement cannot be completed. | Reconciles continuity with revocation and session-bound verification. | SRS account/session notes; A §7.1; BM D09; T2–T3. |
| C18 Password encoding | Require 8–72 characters, at least one letter/number, AND at most 72 UTF-8 bytes; never trim or truncate. Propose new password differs from current, no application password-history store. Test multibyte boundaries and provider behavior. Existing supplied pending labels are not erased by a technical recommendation. | Prevents differing UI/API/hash interpretations and avoids another password store. | SRS registration notes/NFRS-064–066; A §7; C password forms; ALG; T3 boundary tests. |
| C19 Retention | Use a category-specific approved schedule, not a blanket account-active-plus-one-year rule. Recommend lifecycle-based prototype retention, with disposal after final defense plus an adviser-confirmed grace period. No grace-period number is selected here. Keep 7-day backup and school-year audit periods as proposed operational values pending policy confirmation. No automated permanent purge until the schedule is approved. | Avoids destructive assumptions while making the remaining dependency visible. | A §7/9; B privacy/audit; SRS retention notes; PP §9; BM D09; ZIP retention wording. |
| C20 DOB and eligibility | Retain DOB as a protected profile field in the selected model, subject to C19. Replace indefinite-retention interpretation with persistent profile storage during the approved lifecycle. Keep 18+ Buyer/adult Supplier representative as the provisional R1 eligibility rule pending adviser confirmation. Do not claim that DOB input verifies identity or age documents. | Separates a database field decision from a legal/policy-retention decision. | SRS registration; PP/TC eligibility; T1–T3; ZIP ERD/PDF p66 and dictionary. |
| C21 Privacy requests | Propose a monitored manual R1 request process: named owner, requester identity check, logged request, restricted response, escalation and completion evidence. Use 15 days only as a proposed internal response target; do not publish it as an approved legal deadline. Official contact/organization and final wording must be supplied before public use. | Allows documented support handling without introducing deferred self-service export/deletion APIs. | A privacy procedure; B privacy status; PP §9/contact checklist; TC publication placeholders; SRS policy notes. |
| C22 Abuse counters | Propose general limit 100 requests/minute/IP plus 100/minute/authenticated account where applicable; auth routes 10/15 minutes/IP and 10/15 minutes/account+IP. Enforce OTP send/challenge limits independently. Do not reset general/IP/send budgets after success. Reset only the consecutive failed-password counter after successful password authentication; an active cooldown is not bypassed by more requests. Use shared persistent counters for security budgets before demonstration, not restart-reset in-memory counters alone. | Avoids IP rotation/account abuse bypasses and reconciles incompatible reset/scoping descriptions. | SRS NFRS-081–085/notes; A middleware limits; B/SEC; BM D09. |
| C23 Money | Keep the model's NUMERIC(scale 2) database fields. API monetary values use decimal strings with two fractional digits. Service arithmetic uses integer centavos or a selected decimal library with explicit conversion; never binary floating-point arithmetic. Reject excessive decimals rather than silently rounding input. | Matches the dictionary while preserving exact checkout/cash calculations. | ZIP dictionary/payment/cash; SEC money rows; BM CART/ORD. |
| C24 Retained uploads | Private permit replacement creates a new version and switches the current flag transactionally; it does not delete old permits. Scope Supplier deletion to eligible uncommitted/temporary objects or explicitly removable assets. Cleanup of retained permits/reports follows C19 and authorized procedures. | Prevents a generic delete endpoint removing required history. | SEC upload/delete wording; SRS permit retention; PP/TC; ZIP business_permit. |
| C25 Catalog role scope | Recommend preserving Part A's Buyer/Supplier browse/search access as read-only for published catalog records. Supplier specification suggestions remain a separate operation; Buyer-only cart/checkout/order ownership stays enforced. Add an explicit scope note to use-case/Task mappings instead of inferring denial from an omitted association. Public unauthenticated access is NOT approved by this decision. | Uses one catalog service without accidentally granting Suppliers purchasing privileges. | A permission matrix; T1–T3; ZIP Use Case/DFD actor scope; SRS role-specific browsing. |

**C25 correction to the earlier conversational suggestion:** this proposal keeps the existing Part A read-only permission instead of recommending Buyer-only catalog reads. Approve this row explicitly; no earlier alternative is silently treated as accepted.

### Security baseline retained

- Protected requests validate trusted identity, active/revoked session, Canvas verification, eligibility, role and ownership. Express is the protected business/private-file gateway. SQL grants, RLS and Storage policies must prevent direct-client bypass; privileged server credentials require explicit server checks.
- OTP: secure random six digits; keyed digest; 5-minute expiry; 60-second resend; maximum three sends/account/15 minutes including initial send; five failed attempts/challenge and 15-minute code cooldown. Bind login codes to account/session/purpose; recovery uses its approved recovery context. Atomically invalidate superseded and consumed codes.
- Keep 1 MB ordinary JSON limit and separately authorized upload limits. Permit 10 MB PDF/PNG/JPEG; product images 1–9 JPG/PNG at 5 MB each; reports follow C10. Validate content, path and ownership server-side.
- Private links expire after five minutes; they remain bearer links until expiry. Authorize issuance, avoid logging full URLs, and do not claim immediate link revocation. Cache controls and API projections must also mask protected terminal-order contact fields.
- Store/permit expiry does not imply permit authentication. Normal codes are never returned to the app or logs. Testing Only code display and timer tools require isolated, explicitly gated test environments.
- Email delivery is outside a database transaction. Persist delivery intent and retry state using an outbox or equivalent durable mechanism; do not hold business locks while SMTP is running. Sending failure cannot grant verified access.
- Auth user creation, Storage uploads and PostgreSQL business writes do not share one atomic transaction. Registration specifications must define idempotent retries, restricted staging and cleanup/compensation for incomplete registrations before accounts can become usable.

## 5. Model and source governance

| ID / issue | Proposed decision | Backend/business benefit | Affected resources |
|---|---|---|---|
| C26 order_event | Confirm separate order_event table. UNIQUE(order_id,event_key) deduplicates the same action; new attempts use new keys. Keep delivery attempt numbering separate from pickup shortages. Save event/state changes atomically. Distinguish operational history from the system security audit chain. | Supplies reliable history and avoids implementing inconsistent event storage twice. | ZIP ERD/PDF p62 vs pp78–79; T1–T3; A/B/ALG/SEC audit mappings. |
| C27 Physical schema | Preserve the 20-table business model by explicit mapping. Propose physical `orders` for source `order`; retain singular names for other source tables unless a documented naming decision changes them. Keep one cancellation_request table. Add inventory_movements, request_idempotency, email_challenges, verified_sessions, trusted account-identity/mobile registry, and security-audit/outbox support only through reviewed feature/database specifications. Exact columns are not approved here. Do not modify managed auth.users internals. | Avoids SQL keyword mistakes, duplicate tables and unsupported claims that 20 tables cover technical infrastructure. | A older physical baseline; ZIP dictionary/ERD; SRS shared integrity/security; all later database-specs. |
| C28 Source references | Register exact filenames/dates/versions. Treat ZIP's SRS-v3 reference and Tasks' older 101-page model references as stale citations needing explicit cross-check against supplied SRS-v7 and 84-page model. Match Supplier IDs by title/content after renumbering, not number alone. | Prevents tests and migrations implementing the wrong clause. | ZIP PDF p83/ERD; T1–T3 reference sections; A–C; BM/ALG/SEC traceability. |
| C29 Precedence/status | Record use of aligned SRS revisions as the development behavior baseline, subject to exact pending labels. Compatible A–C engineering choices remain selected designs, not passed tests. Policy drafts remain unpublished until their owner approves. Reconcile existing D-* decisions rather than declaring them all closed. | Gives developers a clear conflict resolution rule without fabricating stakeholder approval. | All sources; docs/constitution.md; baseline records; both SDD guides. |

Supporting-schema safeguards to carry into database specifications:

1. Enforce one role/Auth identity and normalized mobile uniqueness across Buyer/Supplier through a trusted identity registry or equivalent concurrency-safe database mechanism. Preflight SELECT checks alone are insufficient.
2. Enforce report-line same-order ownership, exactly one acceptance/notification recipient, one current permit, and one successful cash record with database constraints plus transaction-level checks where needed.
3. Use fixed lock ordering across orders, products and audit chain head; bounded retries must not extend deadlines or repeat stock/cash/notices.
4. Identify indexed query paths for deadlines, ownership and catalog search. Background processing must recover overdue eligible work after restart and reject stale scheduled work after a pause/state change.
5. A security audit chain needs canonical event encoding, serialized append, restricted write/delete permissions, verifier and independent checkpoints. order_event is not automatically that chain.

## 6. Pending items: recommended disposition

Every value newly proposed here requires approval. External adviser/instructor/contact/dataset answers remain external dependencies even if the team approves the engineering direction.

| ID | Pending item / recommended disposition | Backend benefit and start gate | Affected files/resources |
|---|---|---|---|
| P01 Catalog dataset/count | Freeze one versioned actual sellable seed with owner/date/provenance. Do not hard-code 11 or 12 categories from conflicting claims; count the accepted seed. Exclude out-of-scope materials. Validate per-item specification units/ranges from that seed. | Auth can start; listing/search fixture tests can use explicitly synthetic fixtures, but real listing validation requires the accepted seed. | SRS catalog notes; BM D11; C scope; ZIP product dictionary; docs/data.md; S4.1/S4.2 specs. |
| P02 Locations | Select a versioned authoritative Philippine location hierarchy and explicit test service area. Record retrieval/version and stable IDs; do not silently use sample Cavite values as the approved dataset. Maintain compatible snapshots/display values. | Auth core independent; address/zone/checkout integration waits for configured actual areas. | SRS location notes; BM D11; T3 P05; ZIP store/address/zone; docs/data.md; B1.5/B4.3/S3.1 specs. |
| P03 Search dictionary/acceptance | Curate and version the Filipino/English construction dictionary; do not add excluded sellable categories through synonyms. Define a reviewed query/result set and relevance judgments, plus exact-match, typo threshold, filtering and explicit-sort scenarios. Keep all search methods in R1. | Turns C14 into testable behavior; basic search sequencing does not defer R1 enhancements. | A §6; B; C C9; ALG; BM D06; SRS FRS-B-042; B2.1/B2.2/S4.1 specs. |
| P04 Undefined field limits | Propose max_deliverable_qty 0–100000 whole sale units, matching the existing stock upper bound; 0 means pickup-only, and the cap is independent of current stock. Propose report description 0–1000 characters; no-photo explanation 1–200 after whitespace-only rejection, without requiring 10 characters. These are new technical choices, not existing approved ACs. | Gives validators/columns explicit bounds. These feature validators wait for approval; unrelated auth work need not wait. | ZIP dictionary pending items; T3 P05/P07; SRS supplier/report notes; docs/data.md; B7.1/S4.4 specs. |
| P05 Annotation [P] | Preserve the original marker in source copies; do not guess its expansion. Translate each annotated item into a named Proposed/Approved/Blocked entry in data.md and database-spec.md. | No unknown annotation becomes SQL or an approval flag. Only affected constraints wait. | ZIP dictionary/ERD; docs/data.md; baseline/source-alignment.md. |
| P06 Session duration | Propose Buyer/Supplier idle 30 minutes and absolute 8 hours, server enforced. Polling/refresh/background work does not extend idle time. Explicit user actions can update activity subject to the absolute cap. Admin settings stay outside R1. | Allows implementable session middleware after approval. | SRS session notes; T3 P04; BM D09; docs/security.md; B1.2/S1.2 specs. |
| P07 Password failures | Propose five consecutive failed passwords/account → five-minute cooldown, independent of OTP cooldown and C22 abuse budgets. Use generic login/recovery responses and comparable handling for unknown identifiers. Registration duplicate-contact messages remain the documented SRS enumeration limitation; do not claim all account discovery is eliminated. | Defines predictable login abuse tests without conflating code and password budgets. | SRS login notes/FRS-B-008; A/B; SEC; T3 P04; docs/security.md. |
| P08 Idempotency | Propose 24-hour request-key replay retention, bound to caller/operation and a canonical payload digest. Same key/same payload returns original result; different payload returns 409. Reject expired key reuse rather than allowing duplicate placement; document an enforceable key issue-time/reuse policy in the feature specification. Retain stable business uniqueness after replay cache cleanup. | Prevents an expired cache or changed multi-Store payload creating duplicate orders. Checkout specification must settle key lifecycle before implementation. | SRS idempotency notes; ZIP order keys; A; BM SYS-02/D09; T3 P03; B4.4 specs. |
| P09 Agreement/contact readiness | Preserve version/time acceptances and order version snapshots. Prepare technical support now. Obtain final Terms/Privacy/Supplier-terms versions, official organization, monitored contact and complaint notice before real onboarding. Test-only draft versions must be visibly labelled and never misrepresented as published policies. Refusal blocks new transactions while preserving authorized open-order/history actions. | Separates implementable acceptance mechanics from publication approval. | PP/TC; SRS registration/agreement/report notice; T3 P06; ZIP terms_acceptance/order; docs/policy.md. |
| P10 Incident/retention approval | Prepare named incident owner, restricted log/evidence procedure and a proposed 24-hour internal escalation target. Adviser/privacy reviewer confirms disclosure, retention and external notification procedure; no legal deadline is inferred here. Do not publish or automate unresolved disposal. | Supports controlled prototype work while identifying what blocks real personal-data use/public release. | SRS/PP pending policy notes; A privacy/audit; docs/policy.md/security.md. |
| P11 Hosting/email | Continue local feature development against canvas-dev. Reuse existing SMTP configuration and test real delivery; do not create duplicate transport. Keep provider choice behind one sendEmail service. Budget, SMTP quotas, production availability and operational owner must be confirmed before hosted readiness; no paid plan or new subscription authorized. | Removes deployment purchasing from the immediate coding path without claiming readiness. | A §9; B/C dependencies; SRS/T3 sender readiness; architecture.md; hosting/env docs. |
| P12 Workers/performance | Propose persistent due-time queries with 30-second worker cadence for the controlled prototype; API action checks enforce current deadlines even between ticks. Record processing lag separately from eligibility time. Use existing SRS performance targets where defined; workload-specific additions remain explicit proposals. Foreground 15-second notice polling is retained. | Simple durable processing without custom min-heap; starts with realistic timing/recovery tests. | ALG SYS-01; A §8; SRS NFRS-012–015/notifications; T3; architecture.md; lifecycle verification. |
| P13 Backups/security evidence | Propose nightly DB AND Storage backups, 7-day protected backup retention, 24-hour recovery-point target and 4-hour recovery-time target for the controlled prototype, subject to retention approval and measured restore. Inventory school-year audit retention as proposed. Use the source-selected ASVS/Top-10 application checklist provisionally until instructor confirmation; agent-skill review is separate. | Produces concrete operational checks without claiming a restore/security pass from document existence. | A §9/10; B evidence; SRS security/backup notes; ALG/SEC; security.md/data.md; verification.md. |
| P14 Future scope | Keep Admin/OCR/Isolation Forest in their stated later scope; preserve SRS distinctions between second-semester planned work, Future Build, Future Release and Live Payment. No R1 messaging, reviews, flagging, export/deletion screens, live payments/refunds, or in-app report remedies. Cash reports may still record C08 preference. | Prevents time pressure or broad R2 labels pulling unrelated workflows into the backend. | SRS release legend; A–C; BM/ALG/SEC release mappings; PP/TC; PRD/constitution/navigation/design specs. |

## 7. Affected project files and change boundaries

Only this proposed decision.md is created by the current task. The following are intended follow-up changes after approval, not edits already performed.

### Shared development files

| Path | Intended follow-up |
|---|---|
| docs/baseline/decisions.md | Reconcile selected C/P decisions with existing D-* entries; record approver/date/exact scope, superseded statements and unresolved external dependencies. Preserve history. |
| docs/baseline/sources.md | Register the 12 Markdown resources and ZIP with exact reviewed copies, versions, status and source locations. |
| docs/baseline/source-alignment.md | Map individual approved decisions and passages into shared/feature docs; distinguish stale citations from conflicting behavior. |
| docs/baseline/traceability.md | Link SRS/BR/AC references by actual meaning to feature contracts/tasks and verification; correct shifted Supplier references. |
| docs/architecture.md (new) | Auth/API/Supabase/Storage boundaries; clients; jobs/outbox; money/API convention; layers and environments. |
| docs/security.md (new) | Verified-session gate, purpose-bound recovery, role/access matrix, C22 counters, secrets/files, audit, incident/backup controls. |
| docs/data.md (new) | Business-schema map; deliberate support-schema additions; types/constraints; exact money; inventory transactions; indexes; migration workflow. |
| docs/policy.md (new) | Source-derived business/privacy policies; agreement lifecycle; masking; provisional age/retention/contact decisions; published versus draft status. |
| docs/constitution.md | Replace outdated frontend-only/combined tech-spec wording with agreed role ownership and separate backend-spec/database-spec convention. Link policy.md and decision evidence. |
| docs/PRD.md | Align approved R1 scope, reports and deferred scope; preserve formal approval status separately from Git status. |
| docs/navigation.md and docs/style-guide.md | Update only affected status/action/error references and approved contract mappings; preserve current screens/components and visual decisions. |
| CANVAS_v9_SDD_Main_Guide.md and CANVAS_v9_SDD_Backend_Database_Focus_Guide.md | Add policy.md and approved source/decision references; retain existing feature folders and separate API/data specs. These are named reference documents, not confirmed local repository files. |

### Feature documentation

Retain each existing design-spec.md. Add spec.md, backend-spec.md, database-spec.md, plan.md, tasks.md and verification.md to the selected existing specs folder as that feature is prepared. Do not mass-generate empty contracts for all 47 features.

| Existing specs folders / area | Decisions primarily affecting them |
|---|---|
| B1.1, B1.2, B1.3, B1.4; S1.1, S1.2, S1.3, S1.4 | C15–C22/C24/C27; P06–P11: registration, code/recovery, session access/logout, permits/agreements. |
| B1.5; S1.5 | C17–C21/C23; P02/P06/P09: security changes, profile/address and privacy. |
| B2.1, B2.2, B2.3, B3.1; S2.1, S2.2, S3.1; S4.1–S4.4 | C11–C15/C23–C25/C27; P01–P05: catalog/store/settings/products/search. |
| B4.1–B4.6 | C01/C04/C11–C12/C23/C27; P08/P09: cart, grouped checkout, exact cash method and snapshots. |
| B5.1–B5.5; S5.1–S5.5; S6.1–S6.4; S7.1/S7.2 | C01–C07/C23/C26; P12: state guards, timers, retries, cash, restock/history and isolated timer tests. |
| B6.1; S8.1 | C02–C06/C15/C26; P12: authorized notices, deduplication and resumed reminders. |
| B7.1; S9.1 | C03/C08–C10/C19/C23–C24/C26; P04/P09: report recording, private photos and completion. |

Feature prefixes refer to existing B*/S* folder names; exact target paths must be recorded in each plan.md before editing. A shared authentication service can support both roles while each feature retains its own acceptance criteria.

### Implementation paths (later, through feature plans)

- api/src/server.ts and proposed assigned routes/middleware/services/data-access files: extend the existing server; no duplicate API project.
- supabase/migrations/: versioned reviewed SQL only; reconcile repository and hosted migration history before application to canvas-dev.
- mobile/src/features/ and matching mobile/src/app/ routes: replace mocks only for the approved feature after real API/database verification. Preserve components and existing folder names.
- api/.env.example and mobile/.env.example: variable names/non-secret examples only when needed. Actual secrets never enter Git or this proposal.
- CI/backup/verifier configuration: add only in its assigned readiness tasks; no paid services, production deployment, commit or push is authorized by this draft.

### Original resource revisions

If source editing is separately authorized, update only the affected passages listed in sections 3–6. For ZIP revisions, change the corresponding Markdown AND original draw.io/PDF/asset labels when necessary, update the image index, and repackage with intact relative paths. Merely updating this decision record does not update those source files. Do not independently revise old Word/PDF copies without explicit scope.

## 8. Practical start order under the time constraint

1. Approve the governing interpretation and auth/security defaults needed for the first feature. Record exact accepted IDs; defer unresolved external choices visibly.
2. Establish the four shared docs using those decisions, and update source/decision links. Keep source drafts and proposed settings labelled.
3. Specify Buyer registration B1.1 first, together with the shared identity/challenge contracts used by B1.2 and Supplier S1.1/S1.2. Supplier registration must include private permit staging and draft Store creation when its specification is prepared.
4. Implement a small verified path: registration -> actual email verification -> sign-in gate -> authorized own-profile access -> logout. Use real database operations for final verification. Verify duplicate contacts, wrong role/owner, pre-code denial, expiry/resend/replay and incomplete-registration recovery.
5. Extend Supplier/store/catalog, cart/checkout, acceptance and cash handover. Add lifecycle exceptions/workers and reports with the same contracts. Required search enhancements, security audit and restore evidence remain R1 obligations; they are sequenced, not removed.
6. Connect each existing frontend feature after its required API/data contract works. Record planned versus actual outcomes in verification.md. Do not count a mock, health response or installed package as a completed feature.

### What can proceed while external answers are pending?

| Can proceed after the relevant engineering decisions are approved | Must wait for its specific missing input |
|---|---|
| Shared architecture, module boundaries, development fixtures, auth middleware/contracts, exact-money utility, controlled database migrations and feature-level tests. | Real-user onboarding/public policy publication needs final agreement/contact/handling readiness. |
| Registration/sign-in in controlled development with clearly labelled test accounts and approved test handling. | Actual catalog/location validation needs accepted datasets; do not call synthetic data authoritative. |
| Durable job interfaces and controlled timer tests. | Public operational readiness needs real email/hosting availability and measured backup/security evidence. |
| Independent feature work unrelated to a pending value. | Irreversible purge/deletion and unresolved data-lifecycle actions need approved category-specific retention. |

## 9. Approval record

All decisions currently remain Proposed. The Project Lead may approve selected rows, approve with amendments, or defer individual rows. External approvals cannot be inferred from team approval.

| Decision IDs | Status | Approver/date | Amendments / external dependency | Evidence |
|---|---|---|---|---|
| C01–C14 | Proposed | Awaiting | Business alignment and combined search contract | No approval yet |
| C15–C25 | Proposed | Awaiting | Engineering/security/privacy directions; external dependencies retained | No approval yet |
| C26–C29 | Proposed | Awaiting | Model/governance/naming and source reconciliation | No approval yet |
| P01–P14 | Proposed | Awaiting | Proposed values and explicit defer/block dispositions | No approval yet |

Approval of recommendations is not evidence that code, migrations, RLS, SMTP, backup, or verification already exists. Record those outcomes separately after execution.


## Implementation linkage — 18 November 2026

The Project Lead authorized the backend/database implementation in this session. Engineering choices have been made concrete in [the implementation report](../backend-implementation-report.md) and [API contract](../backend-api-contract.md): managed credential login with restricted bearer sessions, trusted role registry, default-deny direct table access, 30-minute idle/eight-hour absolute sessions, 24-hour replay keys with retained business uniqueness, exact decimal money, adopted bounds, staged private permits, stable product locking/expectedStock checks and a 30-second optional worker process. These are development choices under the approved proposal, not publication/adviser/legal approval of missing policy text or authoritative datasets.

Eight additive migrations were applied to canvas-dev; corrections are retained in history. External policy/contact/retention/age/catalog/location/synonym decisions and full feature acceptance remain explicitly pending. No existing source document was silently revised to imply those approvals.
