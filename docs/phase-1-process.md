# Phase 1 implementation process

The Project Lead approved all proposed Phase 1 remedies on 18 November 2026 and requested step-by-step progress explanations. Phase 2 sample import and Phase 3 overall testing retain separate approval gates.

| Step | Scope | Current state |
| --- | --- | --- |
| 1 | Agreements and reference inputs | Agreement staging verified. PSGC deferred to Phase 2. Other reference inputs open. |
| 2 | Buyer and Supplier authentication and sessions | In progress |
| 3 | Profiles, addresses, permits, Store and fulfillment | Existing partial integration, acceptance open |
| 4 | Products, images, inventory and search | Existing partial integration, reference inputs open |
| 5 | Cart, checkout and interrupted submissions | Existing partial integration, acceptance open |
| 6 | Orders, reports, notifications and deadline workers | Existing partial integration, acceptance open |
| 7 | Feature acceptance and evidence across 47 folders | Open |

## Step 1 checkpoint

BR-003 explicitly requires Supplier agreement acceptance and describes the obligations. The general Terms acknowledge a Supplier agreement. The existing legal sheet selects the general Terms while changing its heading for Suppliers. A separate Supplier development document is now prepared from BR-003 in [supplier-agreement-development.md](baseline/supplier-agreement-development.md). Its version is `sup-dev-20261118`. Integration into the legal sheet, separate consent, configuration and Supplier registration remains to be done.

Reference inputs need three distinct contracts. Locations require a versioned Philippine province, city/municipality and barangay hierarchy with provenance. Catalog rules require supported categories and item types, required/allowed specifications, fixed units, numeric boundaries, sale units and origins. Search synonyms require curated Filipino/English terms, scope checks and known expected results. The existing dataset tables and validators already support these inputs. Complete installation requires source extraction and validation, followed by a reproducible repository import. No dataset installation is asserted at this checkpoint.

Use [phase-1-integration.md](phase-1-integration.md) for existing checks and feature-level gaps. Each subsequent checkpoint records implementation, validation and outstanding inputs.


## Supplier agreement integration checkpoint — 18 November 2026

The existing Supplier registration screen presents general Terms, Privacy and separate Supplier agreement consent before fields or permit selection. The Supplier account Legal menu also opens the agreement. Version sup-dev-20261118 supersedes the longer initial identifier and satisfies the existing API limit.

Registration selects an actual permit, creates a capability-bound attempt with three acceptance versions, uploads the permit, submits account details and opens verification after a delivered challenge response. Attempts remain in memory for retries. Durable retry and ambiguous upload recovery remain open.

Local ignored API configuration matches the displayed development version. An already running API must reload configuration. Existing tables support this contract.

Mobile TypeScript and targeted ESLint checks passed. Source assertions confirmed displayed acknowledgement paragraphs match the draft and versions match within the API limit. Actual account persistence, private upload, OTP receipt and device acceptance remain pending.

Reference datasets remain open. Phases 2 and 3 retain separate approval gates.


## Reference-data checkpoint — 18 November 2026

Added a provenance-bearing JSON import contract and dry-run/apply command in api/scripts/import-reference-data.ts. Validation and transactional import live in api/src/services/reference-data.ts. Versioned imports preserve prior rows, reuse identical installed content and reject changed database rows under an installed version.

Live verification passed for location, catalog and synonym insertion/replay, changed-version rejection and rollback cleanup against canvas-dev. These checks used isolated temporary transaction rows. No operational reference dataset was installed.

BR-010 numeric precision and positivity are now enforced in runtime product validation, including values that previously passed only a configured range check.

The official PSA page lists a third-quarter 2026 publication. Direct retrieval returned HTTP 403. The workbook and final test area remain required inputs. The supplied SRS leaves final item types/ranges and the abusive-word list pending. Search synonyms require curation with relevance examples.

See [reference-data.md](reference-data.md) for the import contract and exact source requirements. Step 1 remains open on those inputs. Phases 2 and 3 retain their separate approval gates.


## Agreement runtime checkpoint — 18 November 2026

A fresh Express process loaded the configured development agreement versions. POST /v1/auth/suppliers/registration-attempts returned 201 for the displayed general Terms, Privacy Notice and Supplier agreement versions. A separate database connection retrieved exactly the three submitted acceptance values from the staged attempt.

This verifies staging and independent retrieval. Final Supplier terms_acceptance rows still require completed registration. One anonymous attempt was retained with normal expiry. No account, permit or email was created by this check.

The initial stale-version test expected 409 and failed that assertion. The existing error contract maps AGREEMENT_VERSION to 422. A targeted retest checks the actual status and error code. See the subsequent result in this record.

PSA official API documentation was checked as a fallback. It requires an access token. The publication workbook and final test area remain outstanding; no data installation occurred.

Targeted retest passed. A stale Supplier version returned HTTP 422 with AGREEMENT_VERSION. Both the valid staging read-back and stale-version rejection are verified against the actual API and canvas-dev.


## Approved location deferral — 18 November 2026

The Project Lead authorized deferring PSGC acquisition and installation. Phase 2 will supply prototype location data for the Philippines, primarily Metro Manila. Keep its provenance and prototype status visible. Address writes, delivery coverage and full related acceptance remain pending the configured dataset. This scope change permits independent Phase 1 authentication work to continue. Phase 2 import and Phase 3 overall testing still require separate approval.


## Registration upload retry checkpoint — 18 November 2026

The existing registration-attempt API now exposes upload status only when an unexpired attempt and matching capability are supplied. The mobile form checks that status before a retry upload, allowing it to continue after an upload response was lost. Full device interruption testing, competing uploads and recovery across app restarts remain open. Location verification is deferred until Phase 2 prototype data is configured.

Verification passed for API type checking/build, mobile type checking and targeted lint, plus all 35 API regression tests. Actual API-to-canvas-dev checks confirmed upload-status retrieval with a matching capability and a 404 for a wrong capability. One anonymous verification attempt remains until normal expiry. No permit, account or email was created by these checks.


## Authorized mailbox delivery checkpoint — 18 November 2026

The Project Lead supplied a controlled test recipient. A lookup limited to that address found no Auth, Buyer or Supplier account. The configured Gmail/Nodemailer transport submitted a delivery-test message, and SMTP accepted the recipient with zero rejected recipients. Inbox receipt is pending the recipient confirmation. This message carried no verification code. Account registration, OTP issuance/verification and persistence remain pending completion through the app with user-entered details. The recipient address and sender credentials are omitted from this evidence.

Inbox receipt confirmed from the Project Lead screenshot on 18 November 2026. The message subject and displayed content match the authorized CANVAS Phase 1 delivery test. Email transport and inbox receipt are verified. Registration code delivery, expiry and acceptance remain pending the actual registration flow.

Device registration preparation found that the ignored mobile API URL referenced a previous LAN address. Updated it to the current host LAN address and started the local API. Health returned 200. An existing Expo process occupied port 8081, so a fresh development session was requested on 8082. User entry of registration details and device verification remain pending.


## Buyer registration device evidence — 18 November 2026

The Project Lead reported success and supplied screenshots of the registration-success screen followed by Shop. An independent canvas-dev query scoped to the controlled account confirmed a saved Buyer, two agreement acceptances, an unrevoked verified session, and a delivered and consumed registration challenge. This verifies the observed successful registration and code flow with persistence. Duplicate contacts, invalid/expired codes, resend, recovery and logout remain open.

The Shop screenshot shows a loading state. A separate aggregate query found zero products. Final catalog empty/error rendering was not observed and remains open.


## Authentication and loading checkpoint — 18 November 2026

Extended the shared mobile request timeout through response body parsing. Previously it ended after headers arrived. Controlled transport checks passed for empty catalog JSON, preservation of API validation errors, aborted body parsing and 204 logout responses. Mobile TypeScript and targeted lint passed. These transport checks do not establish the cause of the earlier Shop screenshot or prove device logout.

Next device evidence is Account sign-out, return to sign-in, and a fresh password-plus-email-code login. Recovery must be exercised through the app with private user password entry.


## Sign-out connectivity diagnosis — 18 November 2026

The device reported NETWORK while signing out. Both loopback and configured LAN health requests failed with ECONNREFUSED. No API listener was available on port 3000. Restarted the existing built API as an independent hidden background process. Loopback and LAN health then returned 200. An unauthenticated POST to the live logout endpoint returned 204, verifying route reachability and its repeat/no-session contract. Actual Buyer session revocation remains pending the device retry. The previous code/body timeout fix did not establish or correct this server-lifecycle cause.


Buyer logout device retry succeeded per the Project Lead. An independent canvas-dev read of the most recently active session for the controlled account confirmed revoked_at is set and verified_at is cleared. Successful device logout and server revocation are verified. A fresh sign-in and purpose-bound login code remain the next device checks.


## Sign-in latency checkpoint — 18 November 2026

The Project Lead confirmed fresh sign-in and supplied the final empty Shop state. Recent account-scoped challenge metadata showed login issue-to-email-acceptance intervals of 8.19 and 7.87 seconds. A separate database probe measured 1734 ms for its first query and 251, 311 and 223 ms for subsequent queries. These are partial timings, not full end-to-end login measurements.

Verification email now uses a reusable pooled Nodemailer transport with bounded timeouts and requires recipient acceptance before marking delivery. API type checking, build and all 35 regression tests passed. The owned local API was restarted to load the change. Improvement must be measured on subsequent sends; the first connection still incurs setup. Password authentication, verification, rate limits and role/session checks remain enforced.

## Remembered-session and autofill checkpoint - 18 November 2026

Approved session restoration and OS password-autofill support. Launch now retains saved credentials on network/service failures and offers Retry instead of silently redirecting to sign-in. A rejected (401) session clears local tokens and opens sign-in with an explanation. Sign-in email/password inputs expose username/current-password autofill metadata to Android/iOS. No password is stored by CANVAS. Existing verified-session persistence, refresh and explicit logout semantics are retained. Device checks remain pending: checked Remember me across a full app restart, offline launch followed by Retry, explicit logout, and OS password-manager save/fill. Password recovery remains the next Step 2 journey. Sample import and overall testing have not started.

## Remembered sign-in identity checkpoint - 18 November 2026

User approved email/role prefilling after explicit sign-out, with password filling delegated to the OS password manager. Added a separate SecureStore preference containing only the last remembered verified email and backend account role. Successful OTP verification saves/replaces it; token refresh preserves it; session clearing/logout does not remove it. Sign-in loads the email, Buyer/Seller selection and checked Remember me state. Unchecking removes the saved preference; successful unchecked authentication also clears it. Password and consent are not persisted. Existing remembered-session behavior remains supported.

Mobile TypeScript and targeted lint passed. Controlled in-memory SecureStore checks passed for preservation after session clearing, latest-account replacement, refresh preservation, unchecked-authentication removal, explicit forgetting and malformed JSON. These checks use simulated storage; actual device SecureStore and OS autofill verification remain pending. Next device check: sign in with Remember me checked, complete OTP, sign out, confirm email and role prefill, then uncheck and reopen sign-in to confirm forgetting. Password recovery remains open in Phase 1 Step 2. No sample-data import or overall-testing phase was started.

## Development-only email code allowance - 18 November 2026

Approved a higher issuance allowance for two explicitly designated controlled emails. Local ignored api/.env enables the exception with NODE_ENV=development and CANVAS_DEV_CODE_LIMIT_ENABLED=true. CANVAS_DEV_CODE_TEST_EMAILS is an exact normalized allowlist. Matching accounts allow 20 code requests per rolling 15 minutes; all others allow 3. Production, test, staging and unspecified environments ignore the exception. Existing 60-second spacing, incorrect-code cooldown, 5-minute OTP expiry and actual delivery/verification are unchanged. No challenges or counters were deleted. Repository .env.example leaves the exception disabled and contains no user emails.

Typecheck and build passed. Regression run: 35 passed, including 6 new policy cases; 6 HTTP tests failed with local socket EACCES, so the full suite is not marked passed. Compiled-policy evaluation using local configuration returned 20 for both approved emails, 3 for an unlisted email and 3 with production override. Attempted hidden API startup, but local health verification also failed with socket EACCES. Runtime availability and actual code issuance remain unverified; no test emails were sent. Continue authentication device tests after the API is available. Sample-data import and overall testing remain paused.

## Buyer registration validation visibility - 18 November 2026

A device screenshot showed a password below the backend minimum while the form had no visible error in the captured viewport. Source review confirmed the frontend accepted any nonempty password, but the API requires 8–72 characters, ASCII letter plus digit and at most 72 UTF-8 bytes. Aligned Buyer frontend checks with that policy. Added a visible error banner above submission and scroll-to-bottom after validation/submission failure. No account or email was created by this correction. Controlled checks passed for empty/short passwords, missing letters/digits, valid values, length limits and multibyte byte limits. Device retry with private password entry remains pending.

## Approved recovery allowance correction - 18 November 2026

Read-only diagnosis found that /auth/recovery still enforced a separate 3/account and 5/IP budget before the shared code issuance policy. Following explicit approval, it now uses recoveryRequestPolicy: designated development accounts receive 20/account per 15 minutes and a separate shared 40/IP development-test budget. Ordinary recovery traffic retains its existing bucket and 3/account plus 5/IP limits. The exception fails closed outside explicitly opted-in development. No rate-limit or challenge records were cleared. OTP spacing, expiry, incorrect-code cooldown, generic eligibility responses and recovery verify/reset budgets are unchanged.

Typecheck, build and diff whitespace checks passed. Regression run: 36 passed including recovery policy and production guards; 6 HTTP tests blocked by local socket EACCES. Full suite and actual device recovery are not marked passed. The user-owned tsx watch server should reload on source changes; if it does not, restart npm.cmd run dev before retrying. No email was sent by these checks. Password recovery remains the active Phase 1 Step 2 device check.

## Approved Supplier permit upload controls - 18 November 2026

Implemented the explicitly approved upload-control corrections only. Supplier registration now labels the document required, displays PDF/PNG/JPEG and 10 MB guidance, renders missing-file/selection/upload errors through the shared red FieldError, and scrolls to missing-file errors on submission. A selected filename has Replace file and Remove file controls. Removal clears local bytes and the pending attempt, blocks submission and preserves other form values. Replacement resets the pending attempt; cancelled/invalid replacement preserves the previous selected file. File selection, uploading and confirmed upload are shown separately. Registration dependency errors now render in a visible banner rather than remaining in undisplayed state. Controls are disabled while selection/submission is active. Previously staged server objects are not deleted by Remove; they are detached from the local attempt and not reused by a new submission.

Controlled checks passed for PDF/PNG/JPEG signatures, empty and unsupported files, exactly 10 MB and oversized rejection. This is format/size validation only; no OCR, authenticity review or change to Release 1 approval behavior. Document-type persistence and expiry-policy changes were not included in this approval. Device checks for missing-file errors, pick/remove/reselect, picker cancellation and upload retry remain pending.

## Approved contact validation messages - 18 November 2026

User requested complete visible email/mobile errors and validation whenever entries are incomplete or violate the rule. Shared Buyer/Supplier registration validation now distinguishes empty email, incomplete/malformed address and common Gmail ending typos (gmail.om/con/cmo), without rewriting entered addresses. Email syntax matches the API Zod email/254-character check; this does not verify mailbox existence. Mobile requires 10 digits starting with 9 after +63, with explicit leading-zero guidance. Supplier contacts validate on blur, revalidate during editing after touch/submit, and submission scrolls to the contact fields when invalid. The blue review reminder remains. TypeScript, targeted lint and controlled contact-validation cases passed. Device verification and Supplier registration remain pending; no backend or database changes made.

## Approved registration agreement interaction - 18 November 2026

Implemented requested items 1–5: removed legal consent and its sign-in enablement dependency from the shared Buyer/Supplier sign-in screen. LegalSheet defaults to read-only, so Terms opened from Account Settings have no I agree action; legal reference links remain accessible. Only registration supplies an acceptance callback. Each document opening resets its scroll gate. A document requires reaching its end before I agree is enabled (short fully visible documents qualify); closing early or scrolling alone does not accept. Buyer/Supplier general checkboxes become checked only after explicit acceptance of both Terms and Privacy. Supplier agreement has its own explicit acceptance/check state. Clicking an unchecked checkbox opens an outstanding document instead of bypassing the gate; unchecking clears the related local acceptance state. Existing versioned backend acceptance writes still occur with registration, not merely by opening a sheet. Scroll position is a frontend interaction gate, not proof of reading or a backend-verifiable fact.

TypeScript and targeted lint passed. Controlled component-handler checks passed for Terms, Privacy and Supplier agreement: initial/partial-scroll rejection, end enablement, explicit callback and close, no automatic acceptance from scrolling, fresh-open reset, short document sizing, and no agreement action in read-only views. Actual phone scroll/checkbox behavior remains pending. Backend/database and legal document contents unchanged. Item 6 heading/subheading copy remains unchanged pending approval; proposed copy will be presented separately. Sample import and overall testing remain paused.

## Approved Supplier introduction and retained checkmarks - 18 November 2026

Updated only the Supplier agreement-stage heading to Before you get started and subheading to Please open each document below and scroll until you finish reading. The business-details stage retains its original heading. Accepted general checkboxes in Buyer/Supplier registration and the separate Supplier agreement checkbox no longer clear when tapped again. Existing scroll-to-end plus explicit I agree requirement remains: scrolling alone does not accept. Continue to registration is enabled only when both general documents and the Supplier agreement have been accepted. Acceptance is retained within the current registration screen session; persistence across app restarts is not asserted. Device verification remains pending.

## Approved email typo and permit-picker design update - 18 November 2026

Added gmail.co to the explicit common-Gmail-typo feedback; independent valid .co domains remain accepted and entered addresses are not silently rewritten. Supplier email now validates while edited as well as on blur/submit, so incomplete inputs and the demonstrated Gmail ending display an actual inline error message. Replaced the empty permit button with a dashed upload area using the existing upload icon, Tap to upload a photo or file text and Mayor's Permit, DTI or SEC helper. Required format/size guidance, private-file note, inline errors, real device picker, selected filename/status and Remove/Replace behavior remain. No demo FileUpload behavior introduced. Controlled email cases passed, including preservation of non-Gmail .co domains. Actual phone layout/picker verification remains pending.

## Approved minimum app launch display - 18 November 2026

User reported launch immediately going to sign-in and approved a minimum one-second launch display. LaunchScreen now waits for both the 1000 ms display timer and the session check in parallel before routing or presenting a failure. Fast signed-out checks no longer bypass the logo/spinner; slower checks keep loading without a second serial delay. Buyer/Supplier routing, rejected-session clearing and network Retry behavior remain. Cleanup cancels the timer and prevents navigation after unmount. No forced launch on explicit logout or during navigation; this applies when the launch route is entered. Expo Go restored/deep-linked routes may need reopening the project at its root to exercise startup.

TypeScript and targeted lint passed. Controlled component/timer checks passed for no early navigation, signed-out/Buyer/Supplier destinations, slow checks, error presentation and unmount safety. Phone cold-start appearance remains pending; no claim of observed device timing. Sample import/overall testing were not started.

## Approved two-stage launch timing - 18 November 2026

User clarified the design includes a distinct orange logo stage and approved one second orange followed by at least one second white loading. Replaced the immediate orange-to-white transition with sequential 1000 ms display timers while session validation runs in parallel. Navigation waits for both display stages and the session result. Slower session checks remain on white loading. Retry waits on white loading without replaying orange. Cleanup cancels the current timer and suppresses routing after unmount.

TypeScript and targeted lint passed. Controlled timer/component checks passed for orange retention, white-stage duration, no premature signed-out/Buyer/Supplier routing, slow checks, retry and unmount. Actual device cold-start appearance remains pending. No changes to authentication rules, accounts or database records.

## Approved refresh-token compatibility and launch error layout - 18 November 2026

A read-only query scoped to controlled test accounts found 12-character provider refresh tokens, while /v1/auth/refresh required a minimum of 20. This could cause expired access-token restoration to return 422 VALIDATION_ERROR rather than reaching the provider. Following approval, refresh input now accepts nonempty whitespace-free opaque strings up to 2048 characters; provider authentication and Canvas session eligibility remain authoritative. No tokens were printed, copied or obtained for user impersonation. The launch loading/error group now has responsive full width with 24-point side padding and maximum width 480; error group and Retry fill that available width so the banner text can wrap.

API typecheck and build passed. All 52 API tests passed, including ten new actual-route checks with controlled provider/DB doubles: a 12-character token reaches Auth, invalid provider token rejects with 401, missing/ineligible Canvas session rejects, malformed bodies reject before provider calls. Mobile TypeScript/lint passed. Controlled mobile transport checks confirmed refresh rotation persistence, retry with new access token, and authentication clearing on invalid/expired refresh responses.

Runtime check using an intentionally invalid 12-character placeholder still returned the old 422 from the already running API. Source/build are corrected but active API reload is unverified; process inspection was unavailable due CIM access restrictions. The user should restart the API terminal with npm.cmd run dev and reload CANVAS. Real provider token rotation and device layout/session restoration remain pending. No account, password, session table or rate counters were cleared as remediation; the single synthetic HTTP test consumed an ordinary request budget entry. The approved updated workflow remains Phase 1 integration including imports at Step 1/4B, then separately approved Phase 2 overall testing.

## Approved NCR reference installation - 19 November 2026

Project Lead approved proceeding with the official PSA PSGC workbook and supplied it in api/data/reference/sources. Prepared PSGC dataset version psgc-2026q3-ncr (see api/data/reference/README.md for hashes, source, reproduction and scope). The dependency for Step 3 is now installed: 1,715 NCR barangays across 16 cities plus Pateros. Manila sub-municipalities retain City of Manila as parent; the legacy province field uses an explicitly documented NCR region bucket. Buyer input is labelled Province / region. Original PSGC identifiers remain in prepared JSON; existing database table stores names/version only.

Importer dry-run validated the schema and canonical digest. Command-line apply failed; connected Supabase tool applied the same projected location rows transactionally without changing accounts or saved addresses. Exact expected/actual SQL comparison returned 0 missing, 0 unexpected; Manila has 897 barangays and Pateros 10. Non-ASCII names were preserved. API .env now selects the installed version. Mobile TypeScript/lint passed. API startup reports port 3000. Phone dropdown, save/edit/archive and parent-reset acceptance still require the user to test; no device pass asserted. Nationwide locations, product catalog and sample products were not imported.

## Approved minimum Supplier upload feedback fixes - 19 November 2026

Project Lead approved keeping the current CANVAS UI theme while fixing upload handling and status feedback. Shared file selection now reports picker/read/type/size failures explicitly, validates actual file bytes, and falls back to cached-URI base64 reading if the native File API fails. Upload completion requires a returned storage path. Logo remains PNG/JPEG up to 5 MiB; permit PDF/PNG/JPEG up to 10 MiB. Read-only bucket configuration confirmed matching types/limits and private permits.

Store setup now shows choosing/reading/uploading states and per-control red FieldError messages. Logo storage upload is distinguished from Save store association; permit storage upload is distinguished from Save permit association. Existing saved files remain unchanged on failed replacement. Manage profile permit replacement shows stages, saved confirmation, and preserves a successful uploaded file for retry if account association fails. Current design is retained; no preview or new Remove controls were added in this minimum scope.

Mobile TypeScript and targeted lint passed. Eight controlled shared-upload tests cover staging, native fallback, cancellation, oversize, unreadable data, signature rejection, API failure and missing storage path. Phone uploads and persistence after reopen remain pending; no successful real account upload asserted. No buckets, policies or existing user files were modified by verification.

## Supplier phone file-read follow-up - 19 November 2026

Phone screenshots show FILE_READ before uploading, so storage receipt is not established. Added synchronous native byte reading fallback and removed dependence on browser atob from legacy base64 conversion. Controlled tests cover all byte values, padding, large payload, missing atob and unavailable async-native reader. Development-only error text includes the final reader error with local URI redaction; production retains user-friendly guidance. These changes address identified portability risks, but the specific device exception and end-to-end upload remain unverified. Existing storage objects were not modified in testing.

## Android picker URI permission remedy - 19 November 2026

Device diagnostic identifies ExponentFileSystem rejecting read permission for the local URI, before any storage upload. Installed Android DocumentPicker copies to context.cacheDir while FileSystem applies path permissions. This is consistent with an Expo Go cache scope mismatch; actual native device internals are not directly inspected. Android selection now requests the original system-picker URI without a cache copy and immediately reads content:// with the permission-aware legacy content resolver. Bytes are retained in memory for validation/upload, not a long-lived URI grant. iOS/web keep cache behavior. No broad device storage permission is requested and no node_modules/native code was edited. Controlled tests cover Android content-URI selection/reading and unchanged iOS cache options. Device end-to-end logo/permit upload and persistence still pending.

## Android content-provider copy/read correction - 19 November 2026

Further phone evidence reports Unsupported scheme for content URI. Installed legacy Android native source confirms copyAsync handles arbitrary content:// providers with contentResolver, while readAsStringAsync getInputStream only handles local/asset and selected SAF providers. Replaced direct content read with immediate copy into the FileSystem-provided scoped cache, then local read, with unique staging file cleanup on success/failure. Original user file is never deleted. Actual copied size is checked before decoding; server validation remains. Fourteen controlled reader/upload tests passed plus API/mobile typecheck and targeted mobile lint. Reuse of the existing selectCanvasFile helper means registration, store and profile share the reader. Actual Android upload remains pending; prior direct-content approach was not device-successful.

## Required Store setup inline validation - 19 November 2026

User requested warnings only at required fields/containers and asked whether generic Check the submitted values was necessary. Added red theme FieldError feedback for required name/address/contact fields on blur/save; rules mirror API lengths and mobile normalization. Ten post-+63 digits normalize to canonical +639... before PATCH. Optional logo/description are not required. Fulfillment save validates choice and delivery coverage beside relevant sections. Service-area sheet validates zone name, city list and fee on blur/submit; operating-hours invalid-range text now uses red FieldError. Known local invalid inputs block requests; generic server validation fallback is replaced by a reload/retry message rather than silently suppressed. Network/API errors remain visible. Mobile typecheck/lint and five controlled store-form boundary tests passed; phone acceptance remains pending.

## Store Save first-invalid-field navigation - 19 November 2026

Save store now renders required-field errors and focuses/scrolls to the first invalid input in visual order: name, street, barangay, province/region, city/municipality, contact. Measurements run after error rendering against an opt-in native content wrapper; 48-point offset keeps the field label above its input. The shared Screen supports optional scroll/content refs without changing other screens' content structure. iOS keyboard insets enabled for Store. Existing unsaved operating-hours/fulfillment gating retained. Device scroll/keyboard acceptance remains pending.
