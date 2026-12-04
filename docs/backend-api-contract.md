# CANVAS development API contract

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



18 November 2026. Base URL `/v1`; health remains `/health`. Implementation schemas in `api/src/routes` and `core/validation.ts` are the exact accepted field/type/bound definitions for this development build. Shared feature paths delegate to the same services; role names in paths never determine authorization.

## Transport and identity

- Send JSON for ordinary operations. Mutation schemas reject unknown fields. Money is a nonnegative decimal **string** with at most two fractional digits; database reads also return NUMERIC values as strings. IDs are UUIDs. Creation/mutation inputs generally use camelCase; persisted read projections currently use snake_case. The frontend adapter must map these deliberately.
- Protected operations require `Authorization: Bearer <accessToken>`. Supabase password authentication returns a restricted managed session; successful purpose-bound code verification grants Canvas business access for that session. Returning a managed access/refresh token is the finalized transport choice; no raw email code, server key or digest is returned.
- Sensitive account capabilities are opaque, purpose-bound and one-use; they are returned only by successful code verification. Keep access/refresh/capability values in protected device storage and out of logs.
- Checkout, order actions and report submission require `Idempotency-Key`, 8–64 characters. Reuse the same key and payload after uncertain network outcomes. Changed payload returns 409. Keys older than 24 hours return 410; business uniqueness remains protected.
- Poll notifications in the foreground approximately every 15 seconds. GET reads do not renew idle access. Explicit user actions/mutations, or `POST /account/activity`, do. Refresh never resets the eight-hour limit or bypasses verification.
- Binary upload endpoints require `Content-Type: application/octet-stream`. Private-file access returns an authorized 60-second signed URL; it does not make the bucket public.

Errors have `{error:{code,message,requestId}}`. Typical HTTP statuses: 400 malformed JSON, 401 missing/ended/unverified session, 403 wrong role, privacy-safe 404 inaccessible object, 409 state/stock/quote/duplicate conflict, 410 expired replay key, 413 excessive body, 422 invalid fields/domain constraint, 429 limit, 503 dependency/configuration unavailable. No SQL/stack/secret details are returned.

## Authentication

| Route | Request | Result |
|---|---|---|
| `POST /auth/buyers/register` | `fullName,email,mobile,dateOfBirth,password,passwordConfirmation,acceptances[{documentType,version}]` | 202 challengeId, expiry/delivery state, restricted accessToken/refreshToken, verificationRequired. Current Terms + Privacy versions required. |
| `POST /auth/suppliers/registration-attempts` | Three current `acceptances`: terms, privacy_notice, supplier_terms | 201 attemptId, capability, one-hour expiry. |
| `GET /auth/suppliers/registration-attempts/:attemptId` | `Registration-Capability` header | Returns attemptId and uploaded flag for the matching unexpired attempt. Private file paths and acceptance details are omitted. |
| `POST /auth/suppliers/registration-attempts/:attemptId/permit` | Binary file; `Registration-Capability` header | 201 uploaded flag, private staged file. |
| `POST /auth/suppliers/register` | `attemptId,capability,email,mobile,dateOfBirth,password,passwordConfirmation,storeName,expiryDate` | 202 restricted session/challenge; one unpublished Store and permit. |
| `POST /auth/login` | `email,password,role` (`buyer` or `supplier`) | 202 restricted session + challenge only for the selected registered role. Wrong-role credentials return 403 `LOGIN_ROLE_MISMATCH` before OTP/tokens; only the newly created provider session is revoked. |
| `POST /auth/challenges/:challengeId/verify` | Bearer session + `{code}` | 200 `{verified:true}` after one-use check. |
| `POST /auth/challenges/:challengeId/resend` | Bearer restricted session | 202 replacement challenge; budgets apply. |
| `POST /auth/refresh` | `{refreshToken}` | New managed token pair only while the Canvas session remains eligible. |
| `POST /auth/logout` | Bearer current session | 204; repeat is harmless. |
| `POST /auth/recovery` | `{email}` | Generic 202 `{recoveryId,message}`; no delivery/existence claim. |
| `POST /auth/recovery/verify` | `{recoveryId,code}` | One-use resetCapability, five-minute expiry. |
| `POST /auth/recovery/reset` | `{resetCapability,newPassword,passwordConfirmation}` | 204; previous Canvas sessions revoked, fresh sign-in required. |
| `POST /account/changes/:purpose` | purpose email_change/password_change; `{currentPassword,newEmail?}` | 202 purpose/session-bound challenge. `/auth/account-changes` delegates here when `purpose` is in the body. |
| `POST /account/changes/:purpose/verify` | `{challengeId,code}` | One-use capability. |
| `POST /account/changes/:purpose/confirm` | `{capability,newPassword?,passwordConfirmation?}` | 204, relevant managed update and session revocation. |

[Phase 1 integration evidence and outstanding dependencies](phase-1-integration.md).

## Profiles, Store, products and cart

Owner-scoped profile/address/permit/Store/fulfillment/product/cart routes are implemented in `accounts.ts`, `settings.ts`, `marketplace.ts` and `feature-contracts.ts`. Public catalog contracts are authenticated Buyer projections; direct Supabase application-table access is denied.

| Surface | Contract details |
|---|---|
| `GET/PATCH /buyer/profile`, `GET/PATCH /supplier/profile` | Own profile; Buyer changes fullName/mobile, Supplier changes mobile. DOB is retained and not editable. |
| `GET /locations` | Requires a verified session. Returns the configured dataset version and a sorted list of provinces, cities/municipalities for a province, or barangays for a province and city/municipality. |
| `GET/POST /buyer/addresses`, `PATCH/DELETE /buyer/addresses/:id` | Body province,cityMunicipality,barangay,street; official versioned location validation. DELETE logically archives, preserving snapshots. |
| `GET/POST /account/agreements` | Current versions/history; POST acceptances records applicable current document/version entries. |
| `GET/PATCH /supplier/store`, `POST /supplier/store/publication` | Full Store setup; publication body `{isPublished}` validates requirements. Unpublish keeps open orders/history. |
| `GET/POST /supplier/permits` | POST `{path,expiryDate}` must refer to an owned staged permit; replacement retains prior records. |
| `GET/PUT /supplier/store/fulfillment` | PUT leadTimeDays,offersDelivery,offersPickup,zones[{name,serviceAreas,fee}]. At least one option; no independent cash toggles. |
| `POST/PATCH/DELETE /supplier/store/zones[/:zoneId]` | Zone writes validate location coverage/overlap; DELETE deactivates the row. |
| `PUT /supplier/store/hours` | hours[{day,closed,opening?,closing?}], one per weekday. |
| `GET /catalog/definitions` | Configured category/item-type/specification/sale-unit definitions; no invented seed list. |
| Supplier specification-value routes | GET suggestions uses category,itemType,key,q; POST adds category,itemType,key,value, at most 50 characters. It never creates definitions. |
| `GET /catalog/products` | q,category,itemType,specificationFilters JSON object,deliveryOnly=true/false,storeId,sort=relevance/price_asc/price_desc/name,limit,cursor. Filters bind the cursor. All eligible matching products are ranked before paging. Responses include total, candidateLimit=null, and search metadata containing query, effectiveQuery, suggestion and synonyms. Corrections retain all structured filters. Listing records include `image_urls` derived from the public catalog image bucket. |
| `GET /catalog/products/:productId`, `GET /catalog/stores/:storeId`, `/products` under Store | Eligible published projections. Product records include `image_urls`. Store records expose a permit label only. |
| `POST/PATCH /supplier/products[/:productId]` | name,category,itemType,specifications,saleUnit,brand,countryOfOrigin,piecesPerPack,description,imagePaths,pricePerPack,stock,maxDeliverableQty,status. PATCH merges allowed fields then validates the complete result. |
| Product inventory/price routes | PATCH inventory `{stock,expectedStock,maxDeliverableQty}`; PATCH price `{price}`. Any general product edit that supplies stock also supplies expectedStock. The locked current stock must match or 409 STALE_STOCK requires refresh. DELETE product changes state to removed; it does not delete the record. |
| `GET /buyer/cart`, `POST /buyer/cart/items` | POST `{productId,quantity}` **adds** quantity; it is a new user intent and must not be automatically retried as if idempotent. |
| `PATCH/DELETE /buyer/cart/items/:itemId` | PATCH `{quantity}` replaces quantity; DELETE logically removes. Additional PUT-by-product helper replaces rather than adds. |
| `PUT /buyer/cart/fulfillment/:storeId` | `{method,addressId?}`; one delivery/pickup choice for the Store group. |

## Quote, order actions and reports

`POST /buyer/checkout/quote` accepts `{groups:[{storeId,fulfillment,addressId?,items:[{productId,quantity}]}]}` and returns recomputed group totals, fees, cash methods and quotedAt. It reserves nothing. Placement adds each group's `expectedTotal`, plus root `termsVersion,privacyVersion`, and uses `POST /buyer/checkouts` with a request key. All groups succeed together or none do. `GET /buyer/checkouts/:checkoutId` reads that committed checkout.

`GET /:role/orders[?history=true&status=...&limit=...&cursor=...]` and `GET /:role/orders/:orderId` return owned projections with separate payment/request state, deadlines and advisory allowedActions. The fulfillment read path delegates to the owned order projection. Existing active obligations remain accessible when new policy acceptance is pending.

| Action under `/:role/orders/:orderId/` | Request and behavior |
|---|---|
| `accept`, `ready`, `dispatch`, `restock`, `confirm-receipt` | Empty JSON object; server checks role, ownership, state and deadline. |
| `decline` | reason; out_of_stock also shortLines[{orderItemId,stock}]. |
| `cancel`, `cancellation-requests` | Optional supported reason; direct cancellation only while awaiting acceptance; otherwise one pre-Ready request. |
| Supplier `cancellation-request/answer` | `{answer:'accept'|'decline'}`. |
| `unable-to-fulfill`, `delivery-failures`, `refusal` | Validated reason where required; one retry for non-refusal failure. |
| `handover` | `{cashReceived,changeGiven}`; exact retained cash required. Short cash returns `cashAccepted:false,code:PAYMENT_SHORT` and an unchanged Unpaid outcome with the appropriate history/cancellation rules. |

When a deadline has already expired, the action transaction first commits the authoritative expiry and returns `actionApplied:false,code:DEADLINE_EXPIRED` with current state. Do not display this as successful execution of the requested action.

`POST /buyer/orders/:orderId/reports` accepts reason,description?,photoPaths?,noPhotoReason?,preferredRemedy?,orderItemIds, plus a request key. Wrong/damaged/defective require a photo or a nonempty explanation; item reports require same-order lines; Not Received uses no line IDs. GET reports under an order, GET own report detail, and Supplier report list/detail are authorized separately. Private report photos use a separate access endpoint. Report status remains Submitted.

Notification reads and read markers are recipient-only. A notification link never grants access to its referenced order/report. Supplier failure records are private final order attribution; no penalty or review workflow is implemented.

## Testing boundary

`/testing/clock/advance` and `/testing/workers/run` exist only when an isolated `TestingHarness` is explicitly injected into a test application and NODE_ENV is test. The normal `server.ts` does not mount them. Frontend device-state clearing, screen loading/errors and complete integration acceptance remain the frontend verification stage.

## Search metadata — SEA-01 through SEA-04

The optional search response object contains the submitted query, normalized effectiveQuery, a nullable suggested correction, and applied synonym pairs. For cemnt, successful correction returns effectiveQuery=cement and suggestion=cement. For semento, the synonyms array includes {term: semento, alternatives: [cement]}. Mobile displays the correction and expansion without requiring another endpoint. The cursor is bound to the query, filters, sort, synonym version and search implementation version. Page size is at most 100. The candidateLimit field is null because relevance no longer truncates the matching set to 500.

See [search verification](verification/search-algorithms-2026-11-22.md) for acceptance results, timing boundaries and release requirements.

## Search accuracy revision sea-v3

GET /health includes searchVersion=sea-v3. Search metadata includes the same version. The current revision accepts confident two-edit word corrections, including cemt and caemnt, from the eligible catalog vocabulary. Two-edit candidates must share the first letter and differ by no more than 34% of the longer word. Exact words, short tokens and numbers remain protected. Indexed first-letter retrieval supplements trigram candidates.

The long-name typo fallback requires high name similarity and all nonnumeric query terms. Ranking uses field-normalized TF-IDF/cosine vectors. Names have weight 4, brand/category/item type/specifications weight 2 each, and descriptions/store names weight 1 each. Normalizing each field prevents a long or repetitive description from overwhelming a name match. Explicit price/name/latest sorts retain precedence. The existing seventeen synonym mappings are unchanged.
