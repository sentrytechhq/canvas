# CANVAS Phase 1 integration checkpoint

**18 November 2026 (Manila).** Phase 1 acceptance is open. This report tracks the existing 47 Buyer and Supplier feature folders. It records wired behavior and the evidence still required for each feature.

## Runtime and inputs

- The local Express app started. HTTP `GET /health` returned 200, and an unauthenticated `GET /v1/buyer/profile` returned 401. A separate query over the configured application connection confirmed the target was `canvas-dev` and verified existing session and order tables.
- SMTP authenticated through Nodemailer's verification command. End-to-end signup, mailbox delivery, code acceptance and subsequent account retrieval are pending.
- The supplied Buyer Terms and Privacy drafts use a local development version identifier of `v2.2026-11-13-dev`. The local configuration does not publish those drafts. Supplier Terms content and version remain unresolved. The supplier agreement gate affects registration, publication, Buyer catalog visibility and quotes.
- A metadata-safe count query found zero rows in the location, catalog-rule and search-synonym tables in `canvas-dev`. The repository contained specifications for those inputs and no approved complete datasets to install. Leave authoritative inputs open.
- All 21 rollback-only service/database checks passed against canvas-dev using the existing isolated provider fixtures. They covered replay, multi-Store rollback, exact stock restoration, cash/handover, privacy and constraints. See [backend verification](backend-verification.md) for the fixture scope. A separate worker run returned zero scanned, changed, reminders and permit updates. The project had zero Stores, products and orders at this checkpoint.
- Storage metadata confirmed public catalog images up to 5 MiB, private report photos up to 5 MiB and private permits up to 10 MiB. Mobile uses SDK 58 file selection and API uploads. Device upload and read-back checks remain open.
- Repository access and the local VS Code executable were confirmed. No Phase 2 sample records were imported.
- Existing routes and feature directories are retained. Several screens use simpler live views during integration. Where no live action has been wired, affected entry points explicitly show an unavailable state.
- Phase 2 sample-data import and Phase 3 overall testing require separate approval.

## Validation results

| Check | Result |
| --- | --- |
| API TypeScript and build | Passed. |
| API unit and HTTP regression | 30 of 30 passed. |
| Rollback-only service/database checks | 21 of 21 passed on canvas-dev. Application fixtures were rolled back. |
| Mobile TypeScript and ESLint error checks | Passed. |
| Expo web bundle | Exported successfully. The API/device journey still needs execution. |
| Deadline worker | One sweep connected successfully, with no due orders. |
| Live registration, email code and persisted read-back through the app | Pending a controlled test mailbox and a device or equivalent test session. |
| Supplier registration and Store publication | Pending the applicable Supplier Terms and configured version. |
| Reference-backed writes and searches | Pending approved location, catalog-rule and synonym datasets. |
| Git diff whitespace check | Passed. |

## Feature checklist

| Feature | Current implementation | Remaining integration or acceptance evidence |
| --- | --- | --- |
| [B1.1](../specs/B1.1-buyer-registration/verification.md) | Buyer registration posts account data and development Terms and Privacy acceptance. The code screen opens after the API confirms sending. | A controlled registration, separate persistence read, and actual OTP receipt and verification. |
| [B1.2](../specs/B1.2-login-and-email-code-verification/verification.md) | Sign-in and email challenge use server-issued tokens and verified sessions for both roles. | Valid, invalid, expired and resend flows on a device. Real mailbox receipt and session limits. |
| [B1.3](../specs/B1.3-forgot-and-reset-password/verification.md) | Recovery requests a real challenge, exchanges a code for reset capability and submits the new password. | Mailbox receipt, expiry, replay, session invalidation and new-password sign-in. |
| [B1.4](../specs/B1.4-logout/verification.md) | Sign-out requests server revocation and clears device session. | Verify token rejection after sign-out and app restart. |
| [B1.5](../specs/B1.5-profile-addresses-and-password-changes/verification.md) | Profile, sensitive changes and address list, add, edit and archive use the API. Address selection reads configured provinces, cities and barangays. | Install approved locations. Verify address ownership, email and password changes with mailbox codes. |
| [B2.1](../specs/B2.1-product-search-and-browsing/verification.md) | Catalog search and browsing use the API and cursor navigation. | Supplier Terms configuration and eligible listings. Confirm ranking, typo and synonym results, and performance. |
| [B2.2](../specs/B2.2-product-filtering-and-sorting/verification.md) | API-driven sort, delivery-only switching and definition-backed category, item type and specification filters are wired. | Approved definitions and eligible listings. Verify ordering and narrowed results against known records. |
| [B2.3](../specs/B2.3-supplier-store-browsing/verification.md) | Store and Store-product requests use published records. | Store metadata, hours, logo, permit visibility and full storefront pagination with eligible Stores. |
| [B3.1](../specs/B3.1-product-details-price-and-availability/verification.md) | Item details map actual price, stock, specifications and published image URLs. | Approved listings; verify quantities, availability, private boundaries and image rendering. |
| [B4.1](../specs/B4.1-add-product-and-view-cart/verification.md) | Product details add cart lines; carts and line amounts read persisted records. | Read-after-write with an eligible item, stock errors and price-change interactions. |
| [B4.2](../specs/B4.2-quantity-removal-and-fulfillment-choice/verification.md) | Quantity and removal use the Cart API. Fulfillment choices are saved per Store before checkout. | Verify saved choices after reopening, unavailable items and eligible methods with an actual cart. |
| [B4.3](../specs/B4.3-delivery-information/verification.md) | Checkout sends a selected owned address for each delivery Store. | Approved locations, saved addresses and covered/uncovered routes. |
| [B4.4](../specs/B4.4-review-confirm-and-place-orders/verification.md) | Selected Store groups go through live quote and atomic placement with in-screen idempotent retry. | Device placement, price/stock changes and recovery after leaving the screen or app restart. |
| [B4.5](../specs/B4.5-cash-payment/verification.md) | Review displays the server's cash method and amounts. | Validate each cash method in the device placement flow and align the separate design steps. |
| [B4.6](../specs/B4.6-order-confirmation/verification.md) | Confirmation separately retrieves committed orders by checkout ID. | Place an order, reopen confirmation and compare server-assigned numbers and totals. |
| [B5.1](../specs/B5.1-order-and-payment-status/verification.md) | Buyer order list and detail display server state and payment status. | Verify all business transitions, timeline and refresh on device. |
| [B5.2](../specs/B5.2-cancellation/verification.md) | Server-advertised cancellation actions use order endpoints. | Confirm request, response, deadline and refund/stock rules with eligible orders. |
| [B5.3](../specs/B5.3-receipt-confirmation-and-automatic-completion/verification.md) | Receipt confirmation sends the live action; deadline is displayed from the backend. | Verify automatic completion with a running worker and report interaction. |
| [B5.4](../specs/B5.4-fulfillment-updates-and-exceptions/verification.md) | Buyer views server fulfillment state and deadline. | Full timeline, retry and exception presentation across transitions. |
| [B5.5](../specs/B5.5-order-history/verification.md) | Buyer previous-order list uses the history query and cursor. | Verify filters, stable reopen/retrieval and required fields. |
| [B6.1](../specs/B6.1-buyer-notifications/verification.md) | Buyer notification feed and mark-read call the API. | Verify count, alert routing, deduplication and deadline reminders. |
| [B7.1](../specs/B7.1-problem-report-submission-and-viewing/verification.md) | Buyer report list, order report submission and viewing use the real API. Report photos use validated upload and signed display. | Verify the reporting windows, attachments and ownership with eligible orders on a device. |
| [S1.1](../specs/S1.1-supplier-registration/verification.md) | Existing registration screen connects separate agreement consent, staged private permit upload and account submission. | Development Supplier agreement is wired. Verify account persistence, permit upload, OTP receipt, retry and device behavior. |
| [S1.2](../specs/S1.2-login-and-email-code-verification/verification.md) | Shared real email challenge routes verified Suppliers to their dashboard. | Verified Supplier and mailbox tests, plus role and session limit scenarios. |
| [S1.3](../specs/S1.3-forgot-and-reset-password/verification.md) | Shared real recovery flow is available to Suppliers. | Supplier mailbox, expiry and token revocation checks. |
| [S1.4](../specs/S1.4-logout/verification.md) | Shared sign-out calls server revocation. | Verify Supplier token rejection on device and app restart. |
| [S1.5](../specs/S1.5-profile-and-password-changes/verification.md) | Supplier profile, sensitive updates, current permits and private permit replacement use authorized account endpoints. | Verify permit persistence and privacy, agreement update flow and mailbox delivery on a device. |
| [S2.1](../specs/S2.1-store-setup-and-publication/verification.md) | Owned Store details and publication use the API. | Approved reference data, Supplier Terms, permit and logo upload, hours and public visibility. |
| [S2.2](../specs/S2.2-cash-payment-settings/verification.md) | The fulfillment screen displays server-derived cash methods. | Verify delivery/pickup mappings and settings after reopening. |
| [S3.1](../specs/S3.1-delivery-setting-and-capacity/verification.md) | Fulfillment settings, lead time and zone edits send authorized writes. | Approved locations, verified capacity edits, overlap checks and quote coverage. |
| [S4.1](../specs/S4.1-categories-and-specification/verification.md) | Supplier product editor loads category, type, sale unit, origin and specification definitions from the API. | Install approved catalog rules. Verify boundaries, supplier-entered suggestions and persistence. |
| [S4.2](../specs/S4.2-product-creation-and-images/verification.md) | Supplier product creation uses approved definitions, system file selection and the authorized product upload and save endpoints. | Approved definitions and an eligible Store. Verify image uploads and public listing read-back on a device. |
| [S4.3](../specs/S4.3-product-changes-and-removal/verification.md) | Supplier listing details and image edits use the product endpoint. Confirmed removal logically archives the listing. | Verify independent read-back for field edits, image changes and soft removal. |
| [S4.4](../specs/S4.4-price-inventory-and-availability/verification.md) | Owner can submit price, stock and delivery cap changes to the API. | Live product fixture, competing expected-stock writes and separate read-back. |
| [S5.1](../specs/S5.1-order-visibility/verification.md) | Supplier order list/detail use role-scoped order results. | Supplier ownership, availability filters, paths and display checks. |
| [S5.2](../specs/S5.2-acceptance-and-decline/verification.md) | Accept and decline actions send real requests. Out-of-stock decline can send affected quantities. | Device cases, reason UX, concurrent acceptance, stock correction and replay. |
| [S5.3](../specs/S5.3-cancellation-request/verification.md) | Supplier can answer a Buyer cancellation using the order API. | Acceptance/decline/deadline and resulting stock/deadline checks on device. |
| [S5.4](../specs/S5.4-preparation-and-ready-status/verification.md) | Readiness and unable-to-fulfill controls use allowed server actions. | Reason handling, preparation window and Supplier failure outcome. |
| [S5.5](../specs/S5.5-supplier-failure-records/verification.md) | Supplier dashboard links to owned failure records and an actual count. | Confirm eligible cancellations and isolation across Stores. |
| [S6.1](../specs/S6.1-dispatch-delivery-and-privacy/verification.md) | Dispatch uses the server action and actual order state. | Privacy projection, contact display and delivery deadlines on device. |
| [S6.2](../specs/S6.2-failed-delivery-and-redelivery/verification.md) | Failure reasons submit with real failure action; dispatch and refusal use server permissions. | First and second failures, redelivery deadlines and inventory disposition. |
| [S6.3](../specs/S6.3-cash-collection/verification.md) | Cash received and change given go to atomic handover endpoint. | Device shortfall, exact change and concurrent retry. |
| [S6.4](../specs/S6.4-pickup-handover-and-expiry/verification.md) | Pickup handover submits real cash operation. | Pickup expiry with a running worker and post-handover read-back. |
| [S7.1](../specs/S7.1-completed-and-previous-orders/verification.md) | Supplier history reads terminal orders with cursor navigation. | Verify filters, exact final fields and reopen. |
| [S7.2](../specs/S7.2-timer-testing/verification.md) | Backend test controls are isolated from the ordinary app. A one-shot worker sweep reached canvas-dev and found no orders due. | Verify isolated worker execution with due orders, retries, deduplication and restart behavior. |
| [S8.1](../specs/S8.1-supplier-notifications/verification.md) | Supplier notifications and marking read use actual API records. | Event and reminder delivery, navigation, deduplication and isolation. |
| [S9.1](../specs/S9.1-view-a-problem-report/verification.md) | Supplier reports list and per-order reports use owned rows and signed photo access. | Verify Buyer submission appears for the correct Supplier and cross-Store photo access is denied. |
