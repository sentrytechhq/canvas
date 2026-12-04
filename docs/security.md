# CANVAS shared security specification

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



| Item | Value |
|---|---|
| Status | Established working draft, 18 November 2026; controls are requirements/design, not evidence of deployment or passing tests. |
| Owner | Backend Developer with Database input; each developer implements assigned layer controls. |
| Decision status | [decision.md](baseline/decision.md) C/P recommendations remain Proposed. Creating this file does not approve them. |

Read with [architecture.md](architecture.md), [data.md](data.md) and [policy.md](policy.md). Source aliases/links are in [decision.md section 2](baseline/decision.md#2-source-key). SRS NFRS-041–105 and account requirements establish the control baseline; A/B/SEC supply technical mappings, ALG supplies cryptographic methods, T3 supplies denied/boundary scenarios, and ZIP ownership/file relationships inform enforcement. PP/TC provide declared practices. BM is supporting mapping with known older descriptions, not authority to undo aligned SRS rules.

## 1. Protected-request decision

Local model references: [Use Case](baseline/sources/system-modeling/CANVAS_Use_Case_Diagram.md), [DFD](baseline/sources/system-modeling/CANVAS_DFD.md), [ERD](baseline/sources/system-modeling/CANVAS_ERD.md), and [Data Dictionary](baseline/sources/system-modeling/CANVAS_Data_Dictionary.md). Interpret source ownership alongside the explicit security contracts and pending decisions.

For every protected operation verify, in order appropriate to the route:

1. Valid provider identity/token signature, expiry and intended project.
2. Active, non-revoked session and eligible application account.
3. Successful Canvas verification for this account/session and required purpose.
4. Trusted role and permitted action.
5. Ownership/current related-record access and state/time eligibility.

Deny by default. A hidden button, account auto-approval, email_confirmed_at or knowledge of an identifier grants no business authorization. Pre-verification routes are an explicit allowlist for registration/auth/challenge/recovery; they cannot retrieve private account/order files. Wrong-role/cross-owner denial must not expose whether a protected object exists. Specify consistent 401/403/404 mapping per endpoint without leaking private records.

| Action/data | Authorized party and checks |
|---|---|
| Own profile, addresses, cart, checkout | Owning Buyer, applicable session gate; derive buyer ID server-side. |
| Store/products/settings/stock | Owning Supplier through supplier -> store -> record. |
| Accept/decline/Ready/dispatch/cash | Owning Supplier order, valid transition and deadline; exact cash rules still apply. |
| Cancel/request/confirm/report | Owning Buyer order, eligible state/window; report lines must belong to the same order. |
| Order/report read | Authorized order parties, with terminal contact masking and private attachments separately checked. |
| Permit file/history | Owning Supplier and explicitly authorized named team personnel; never Buyer/public file access. |
| Notification | Exactly its recipient, plus independent authorization for the linked order/report/permit. |
| Catalog search | Buyer scope established by SRS. C25 proposes verified Supplier read-only access; no Supplier cart/checkout rights. |
| System deadline/audit job | Restricted service authority, assigned operation and current-state guard; not an unrestricted user route. |

Authorized team support is not an implemented R1 Admin application. Do not create an all-powerful application role to avoid defining operational access.

## 2. Identity, passwords and verification

Supabase Auth is the only password store. No plaintext storage/logging or application-maintained hash/history database. Source rule: 8–72 characters with a letter and a number, matching confirmation. C18 proposes additionally <=72 UTF-8 bytes without trimming/truncation, plus current-password inequality; test provider behavior before finalizing dependent validation.

The custom code service selected in A/B stores keyed digests, not raw codes. Use cryptographically secure random generation. Separate login/session challenges from pre-login recovery and pending email-change contexts. Verification cannot transfer between sessions or purposes.

| Code control | Source-selected behavior |
|---|---|
| Format/validity | Six digits, five-minute code expiry. |
| Resend | Wait 60 seconds; three sends/account/15 minutes including initial send. |
| Failed verification | Five failed attempts/challenge, 15-minute cooldown. |
| Replacement | New challenge invalidates the previous applicable code. |
| Consumption | Atomic single use, including concurrent submissions. |
| Business access | Password authentication alone is insufficient. |
| Delivery | Normal codes through server email; no code in normal API output or logs. |

Use a keyed digest secret stored privately with an explicit rotation/version strategy in the feature contract. Compare safely, enforce expiry/attempts atomically and invalidate related verification on logout/revocation. Code expiry and failure accounting semantics must be specified at their exact boundaries; business-deadline equality does not automatically define authentication-code expiry.

Recovery follows SRS: generic response, purpose-bound code, authorized managed password update, prior-session revocation and fresh sign-in. C16 proposes a five-minute single-use reset capability after code verification. C17's replacement current session for email/password changes remains proposed. Do not expose a second recovery route that bypasses the custom controls.

## 3. Pending session and abuse settings

These are proposals, not silently adopted production settings:

| Decision | Proposed setting | Verification needed |
|---|---|---|
| P06 | Buyer/Supplier idle 30 minutes; absolute 8 hours. Poll/refresh does not extend activity. | Server timeout, revocation and concurrent device tests. |
| P07 | Five consecutive password failures/account -> five-minute cooldown. | Distinct from OTP cooldown, unknown identifier handling and post-success reset. |
| C22 | General 100/minute/IP plus account where applicable; auth 10/15 minutes/IP and account+IP. | Shared-IP impact, account rotation, proxy handling and concurrent increments. |
| C22 | Keep IP/general/send limits on success; reset only appropriate password failure count. | Success does not erase broad abuse budgets. |
| C22 | Persistent/shared enforcement before demonstration. | Restart/instance changes cannot reset protected budgets. |

The SRS baseline 10/15-minute auth and 100/minute other-route limits and independent stricter OTP sends remain traceable even while counting scope awaits approval. Do not assume that installed express-rate-limit supplies shared persistence. Define trusted proxy/IP handling from the actual deployment configuration; never trust arbitrary forwarded headers.

Registration duplicate-contact feedback is the SRS's known account-enumeration limitation. Login/recovery use non-specific responses. Do not claim generic login messages eliminate registration enumeration.

## 4. Validation, files and secrets

- Validate server-side types, bounds, required fields, normalized identifiers and unknown fields with explicit schemas. Use parameterized queries and allowlisted sorts/fields; do not concatenate user SQL fragments.
- Ordinary JSON has the selected 1 MB cap; upload routes use separate limits so valid 10 MB permits are not blocked accidentally. Bounded timeouts, page sizes and search workloads belong in endpoint contracts.
- Permit: PDF/PNG/JPEG <=10 MB. Product: 1–9 JPG/PNG <=5 MB each. Report: up to three <=5 MB with the reason rules in policy.md. Inspect content/type, not just extension; constrain path ownership and prohibit public access to private objects.
- Private permits/report photos use nonpublic buckets and separately authorized five-minute links. Bearer links may remain usable until expiry; do not promise immediate revocation, log full URLs or include private paths in public listing/notice responses.
- Retain historical permits; generic Supplier deletion must not remove required history. Define staging/cleanup, replacement and object/record failure recovery in database-spec.md (C24).
- Secrets/admin keys stay in server/CI private configuration. Mobile public variables contain no SMTP key, privileged API key or DB password. Exclude actual .env files from Git; example files contain names/non-secret placeholders only.
- Use HTTPS for network-accessible application traffic, validated database TLS and protected provider storage. Document local device testing separately; do not label ordinary HTTP development traffic encrypted. No end-to-end-encryption claim.
- Protect sensitive device session material with the selected platform-appropriate secure storage; clear protected local state on logout and account changes. Specify web storage behavior separately if web becomes a supported target.

## 5. Database enforcement and business integrity

RLS is one layer, not protection against a privileged server role that bypasses it. database-spec.md must state actual execution roles, grants, policy tests, function privileges and any SECURITY DEFINER search-path/permission safeguards. Ordinary client access cannot bypass Canvas verification. Never expose privileged service credentials to Expo.

Require transactions and record locking for acceptance/cancel, report/complete, cash/handover, restock and final failure attribution. Recheck all lines, ownership, status and deadline under the same protected operation. Enforce idempotency for repeat requests and worker retries; C/P payload/lifetime proposals must be approved before dependent checkout behavior is finalized.

Apply terminal contact masking across API projections, joined lists, history, exports, notices, local caches and errors. Retaining an order snapshot does not authorize Supplier access to it forever. This includes indirect exposure through event text and attachments; minimize personal data in those records.

## 6. Audit and operations

SRS NFRS-076–080 requires tamper-evident logging and checkpoint-supported verification. Record actor/system identity, action, safe object reference, server time and permitted outcome. Cover acceptance, security events, stock/order/cash/report mutations, and authorized sensitive team views/downloads. Never copy passwords, codes, tokens, full signed URLs or unnecessary personal content.

order_event is operational history, not automatically the security chain. A selected SHA-256 design requires canonical encoding, serialized append, restricted modification, an independent checkpoint and verifier. Business DB writes and required audit append must be transactionally consistent. A plain hash column does not establish tamper detection. Test changed/deleted/reordered records and truncation against a protected checkpoint.

P13 proposes nightly separate database AND actual Storage backups, seven-day retention, <=24-hour data-loss target and <=4-hour restore target. Measure a full restore before claiming readiness. Keep access restricted, test job failures and reconcile retention with policy.md. No backups or jobs are created by this document.

Incident owner, monitored contact, response permissions and disposal schedule remain pending. P10's 24-hour internal escalation and C21's 15-day request-response target are proposals, not legal notification deadlines. Preserve evidence safely and refer external obligations for appropriate review.

## 7. Feature verification contract

| Family | Required evidence |
|---|---|
| Identity | Wrong/expired/replaced/consumed/cross-purpose code; denied pre-verification request; revoked session; safe recovery. |
| Authorization | Wrong role/owner, manipulated IDs, linked-record/attachment denial and direct database/Storage bypass attempts. |
| Data integrity | Duplicate placement, same-key changed payload, acceptance races, partial stock shortage, repeat restock, cash mismatch and atomic rollback. |
| Time | Before/equal/after business deadline, paused request, stale worker, restart and concurrent report/completion. |
| Input/privacy | File content/size/path, SQL input/sort bounds, terminal masking, safe errors and log redaction. |
| Operations | Audit corruption/truncation detection, independent checkpoint, real mail delivery and full restore. |

Record owner, requirement/decision, build/environment, expected/actual outcome and evidence in the feature verification.md. Distinguish Planned/Passed/Failed/Blocked/Not applicable. Source-selected ASVS Level 1/OWASP Top 10 application checks remain subject to instructor alignment; OWASP agent-skill risks and the selected Cloudflare review are separate supporting assessments, not proof of compliance.


## Implementation linkage — 18 November 2026

The approved backend/database implementation now has concrete code and applied canvas-dev migrations. See [implementation report](backend-implementation-report.md), [API contract](backend-api-contract.md), [verification evidence](backend-verification.md) and [47-feature status map](backend-feature-status.json). This does not certify frontend acceptance, public policy approval, official dataset contents, legal retention periods or production readiness. Original source qualifications remain in force.

## Phase 1 integration — 18 November 2026

Mobile tokens stay in memory for the session and use SecureStore on supported devices when Remember me is enabled. Protected API calls enforce Canvas session, role and ownership checks. Supplier permits and report photos use private Storage. Report viewing requests short-lived signed URLs. See the [Phase 1 integration checkpoint](phase-1-integration.md) for completed checks and open acceptance.
