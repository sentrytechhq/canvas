# Canvas App Navigation Map

| Item | Value |
|---|---|
| File | docs/navigation.md |
| Owner | Frontend Developer |
| Status | Draft for review, 16 November 2026 |
| Sources | [style-guide.md](style-guide.md) (Part A section 7.4 and 8, Part B) and the 47 per-component specs in `specs/<number>-<name>/design-spec.md`, which were read from the High-Fidelity Design · (US-AC v5/v6) page of Figma "Canvas - Design System" |
| Scope | Frontend only: how screens connect, what each button, link and row opens, back behavior, sheets and dialogs, and where the app goes after a state such as success. No API, no business rules, no server behavior. |
| Release | Release 1 Buyer and Supplier mobile app. Cash only. Project Costing removed. Messaging, reviews, flagging, data download, account deletion, suspension and online payment are not built. |

How to read this file: section 1 gives the rules that apply everywhere. Section 2 lists every screen and what each control opens, per role. Section 3 suggests the Expo Router routes. Section 4 has one Mermaid diagram per role. Section 5 lists gaps, dead ends and screens with no way in or out. Nothing here adds a screen that is not in Figma or the specs; where a link target is missing, it is marked **GAP** and listed in section 5.

Screen names and numbers are the ones used in the specs: `SCR-C-xx` (shared), `SCR-B-xx` (buyer), `SCR-S-xx` (supplier), and component numbers B1.1 to B7.1 and S1.1 to S9.1.

---

## 1. App-wide rules

### 1.1 App entry

1. **SCR-C-09 Loading · App opens**: brand orange screen with the Canvas combination mark.
2. **SCR-C-09 Loading · Loading**: white screen, orange mark, spinner.
3. The app then goes to one of three places, with no back step to the loading screen (replace, not push):
   - Not signed in: **SCR-C-01 Sign in** (Buyer tab selected).
   - Signed in as a buyer: **Buyer home**, SCR-B-02 Catalog and search.
   - Signed in as a supplier: **Supplier dashboard**, SCR-S-07 Orders (see 1.3 and gap G-01).

### 1.2 Auth gate

- Everything under the buyer area and the supplier area needs a signed-in user of that role. Opening any of those screens without one sends the user to SCR-C-01 Sign in.
- A buyer can never open a supplier screen, and a supplier can never open a buyer screen. The one cross-over drawn in Figma is the supplier's "View store as a buyer" link (S2.1), which must open a read-only copy of SCR-B-03 inside the supplier area (see 3.4).
- Sign-in, registration, code and password screens have no bottom bar (style guide 8.4).
- The **Buyer / Seller switch** on SCR-C-01 picks the role for sign in and decides which registration screen "No account yet? Create one" opens.

### 1.3 Role split and landing screens

| Role | After sign in + code | After registration + code | Landing route |
|---|---|---|---|
| Buyer | SCR-B-02 Catalog and search (Buyer home) | SCR-B-24 Registration successful, then "Start shopping" goes to SCR-B-02 | `/home` |
| Supplier | Supplier dashboard (SCR-S-07 Orders) | SCR-S-13 Registration successful, then its button goes to SCR-S-03 Store setup | `/dashboard` |

The buyer home and the supplier dashboard are two different destinations with two different paths. Figma has no separate supplier dashboard screen, so the supplier's main landing uses SCR-S-07 Orders (the first tab of the supplier bottom bar). S1.2 says the supplier lands on "supplier Account status" SCR-S-13, but that screen says "You are registered" and only fits right after registration. See gap G-01.

### 1.4 Bottom bars (main navigation)

Release 1 drops the **Messages** tab from both sticker bottom bars (Messaging is Future Release).

| Role | Tab (left to right) | Opens | Component |
|---|---|---|---|
| Buyer | Shop | SCR-B-02 Catalog and search | B2.1 |
| Buyer | Cart | SCR-B-25 All carts | B4.1 |
| Buyer | Orders | SCR-B-10 Orders | B5.1, B5.5 |
| Buyer | Account | SCR-B-13 Account Settings | B1.5 |
| Supplier | Orders | SCR-S-07 Orders (supplier dashboard) | S5.1, S7.1 |
| Supplier | Products | SCR-S-05 Products | S4.2 to S4.4 |
| Supplier | Store | SCR-S-03 Store setup | S2.1, S3.1 |
| Supplier | Account | SCR-S-11 Account | S1.4, S1.5 |

Rules:

- The bottom bar shows only on the four tab root screens of each role. Every other screen opens on top of the tabs with `Nav / Top bar` Sub page (back arrow and title) and no bottom bar. The specs say this for the Cart (SCR-B-05); for the other sub pages it is the suggested rule, check against Figma (gap G-15).
- Tapping the active tab again returns that tab to its root screen.
- Each tab keeps its own place: leaving Orders on SCR-B-11 and coming back shows SCR-B-11 again, unless the user taps the tab a second time.
- The sticker Cart tab says "Cart"; B4.1 says "Carts". Use one label (gap G-12).

### 1.5 Top bar and notifications

- `Nav / Top bar` Main (logo + bell with unread count) and Main with search (Shop home) are used on tab roots. The bell opens **SCR-C-05 Notifications**.
- `Nav / Top bar` Sub page has a back arrow, a title and an optional action. The back arrow does the same as the Android back button.
- The supplier has no bell or Notifications tab drawn: S8.1 says "Bottom bar · Tap Notifications", but the supplier bottom bar has no such tab (gap G-02). Suggested: reuse the Main top bar bell on supplier tab roots.

### 1.6 Back behavior

| Case | Back goes to |
|---|---|
| Any sub page | The screen that opened it |
| Tab root screen | Android: leaves the app. iOS: no back arrow. |
| SCR-C-02 OTP verification | SCR-C-01 Sign in (or the registration form) with the email kept; same as "Wrong email? Go back and edit it." |
| SCR-B-24 / SCR-S-13 Registration successful | No back arrow. Registration and code screens are removed from history when the success screen opens. |
| SCR-B-09 Order confirmation | No back to Review and pay. Checkout screens are removed from history when the confirmation opens; back goes to the Cart tab root. |
| After sign out | History is cleared; back from SCR-C-01 leaves the app. |
| After a password reset | SCR-C-01 Sign in with the success toast; Forgot and Reset screens are removed from history. |
| SCR-S-09 Decline order, after confirm | SCR-S-07 Orders on the Declined tab; SCR-S-08 and SCR-S-09 are removed from history. |
| SCR-C-08 Report a problem, after Submitted | Back (or the screen's close action) returns to SCR-B-11 Order details. |
| A notification opened a screen | Back returns to SCR-C-05 Notifications. |

### 1.7 Sheets, dialogs and toasts

| Kind | How it opens | How it closes | Effect on the screen under it |
|---|---|---|---|
| Bottom sheet (Filter, Sort, Confirm address, Cart menu, Terms, Privacy, Record failed attempt) | A control on the screen | X top right, tap on the scrim, Android back, or finishing its action (Apply, I agree, Yes, a sort option) | None until the action finishes (style guide 8.3). Form values under the sheet are kept. |
| Centered dialog (Place this order?, Cancel order, Delete saved address, Remove product, Decline this order?) | A destructive or final button | Cancel-type button or Android back closes with no change; confirm runs the action | Screen changes only on confirm |
| Toast | After an action finishes (Added to cart, Address saved, Password changed) | Times out | None. "Added to cart" carries a shortcut to the Cart. |

Sheets and dialogs are parts of a screen, not separate screens, so they do not get their own route (see 3.5). Two exceptions get routes because they are full screens in Figma: SCR-B-16/17 Find address and SCR-S-09 Decline order.

### 1.8 In-screen tabs

`Nav / Order status tabs` on SCR-B-10 and SCR-S-07 switch a filter on the same screen. They are not routes; the selected tab is kept as a screen parameter (for example `?status=declined`) so other screens can open a list on a given tab.

---

## 2. Screen-to-screen map

Format: one table per screen. "Control" is what the user taps, "Goes to" is the result. States are listed only when they change where the app goes.

### 2.1 Shared screens (both roles)

#### SCR-C-09 Loading (B1.2)

| Control or event | Goes to |
|---|---|
| Loading done | See 1.1 |

#### SCR-C-01 Sign in (B1.2, S1.2)

| Control | Goes to |
|---|---|
| Buyer / Seller switch | Same screen, other tab (Seller tab sub line "Manage your store, products and orders in one place.") |
| Sign in (valid) | Submitting state ("Signing in…"), then SCR-C-02 OTP verification |
| Sign in (wrong email or password) | Same screen, Wrong email or password state |
| Forgot password? | SCR-C-03 Forgot password (B1.3, S1.3) |
| No account yet? Create one | Buyer tab: SCR-B-01 Buyer registration (B1.1). Seller tab: SCR-S-01 Supplier registration (S1.1). |
| No connection | Same screen with the offline banner |

Not built in Release 1: Account suspended state.

#### SCR-C-02 OTP verification (B1.2, used by B1.1, S1.1, B1.5)

| Control | Goes to |
|---|---|
| Verify (after sign in) | Buyer: SCR-B-02 (`/home`). Supplier: SCR-S-07 (`/dashboard`, gap G-01). |
| Verify (after buyer registration) | SCR-B-24 Registration successful |
| Verify (after supplier registration) | SCR-S-13 Registration successful |
| Verify (after a buyer email change on SCR-B-13) | Back to SCR-B-13 Account Settings |
| Wrong code / Code expired / Resend limit | Same screen, that state |
| Resend code | Same screen, Cooling down state |
| Back arrow, "Wrong email? Go back and edit it." | The screen that sent the code, email kept |

#### SCR-C-03 Forgot password (B1.3, S1.3)

| Control | Goes to |
|---|---|
| Send code to email | Same screen, Code sent state |
| Enter the code | Same screen, Enter code state |
| Verify (correct) | SCR-C-04 Reset password |
| Wrong email? Go back and edit it. | Same screen, Default, email kept |
| Back to sign in, back arrow | SCR-C-01 Sign in |

#### SCR-C-04 Reset password (B1.3, S1.3)

| Control | Goes to |
|---|---|
| Save new password (valid) | Saving state, then SCR-C-01 Sign in with "Password changed" toast |
| Back arrow | SCR-C-03 (not drawn; suggested) |

#### SCR-C-05 Notifications (B6.1, S8.1)

| Control | Goes to |
|---|---|
| Buyer: order notice row (including Order cancelled, pickup reminder) | SCR-B-11 Order details of that order |
| Buyer: row whose order is gone | Same screen, "This item is gone" state |
| Supplier: new order / 12 hours left notice | SCR-S-08 Order details of that order |
| Supplier: business permit expired notice | SCR-S-03 Store setup (suggested; S8.1 says "the screen the notice is about") |
| Mark all as read | Same screen |
| Back arrow | The tab root it came from |

### 2.2 Buyer

#### SCR-B-01 Buyer registration (B1.1)

| Control | Goes to |
|---|---|
| Create account (valid) | Submitting, Code sent, then SCR-C-02 |
| Create account (errors) | Same screen, error state |
| Terms and Conditions link | Terms and Conditions sheet; X or I agree closes it |
| Privacy Policy link | Privacy Policy sheet; X closes it |
| Sign in link, back arrow | SCR-C-01 Sign in |

#### SCR-B-24 Registration successful (B1.1)

| Control | Goes to |
|---|---|
| Start shopping | SCR-B-02 Catalog and search (`/home`), history cleared |

#### SCR-B-02 Catalog and search, Buyer home (B2.1, B2.2) · tab Shop

| Control | Goes to |
|---|---|
| Search field (typed) | Same screen, Search results / No results |
| Category chip | Same screen, filtered |
| Product card (also when Out of stock) | SCR-B-04 Product details |
| Supplier name on a card | SCR-B-03 Supplier store |
| Filter icon | Filter sheet; Apply closes it with filters set, Reset clears, X closes with no change |
| Sort | Sort sheet; picking an option closes it with the sort set |
| Deliver to · Change, or Set address | SCR-B-16 Find address flow, returning to SCR-B-02 (gap G-08) |
| Clear filters (No results) | Same screen, filters cleared |
| Try again (No connection) | Same screen, reloaded |
| Bell | SCR-C-05 Notifications |
| "Shop by category" tile, "Top brands", ad banner | **GAP** G-09: no target drawn. The ad banner still says "Try Project Costing"; remove it. |

#### SCR-B-03 Supplier store (B2.3)

| Control | Goes to |
|---|---|
| Product card | SCR-B-04 Product details |
| Browse products (Store unavailable) | SCR-B-02 (Shop tab root) |
| Back arrow | Previous screen (SCR-B-02 or SCR-B-04) |

#### SCR-B-04 Product details (B3.1, B4.1, B4.2)

| Control | Goes to |
|---|---|
| View store › | SCR-B-03 Supplier store |
| Quantity stepper | Same screen; stops at the available stock |
| Add to cart | Same screen, toast "Added to cart" with a shortcut; cart count goes up |
| Toast shortcut | SCR-B-05 Cart of that supplier |
| Out of reach: pickup offered | **GAP** G-10: control not drawn |
| Back arrow | Previous screen |

Not built in Release 1: "Wrong category or specification? Flag it", "Message supplier".

#### SCR-B-25 All carts (B4.1) · tab Cart

| Control | Goes to |
|---|---|
| View your cart (on a supplier card) | SCR-B-05 Cart |
| Three dots on a card | Cart menu sheet |
| Cart menu · Add more items | SCR-B-02 (Shop tab root) |
| Cart menu · Delete cart | **GAP** G-11: confirm dialog not drawn; then SCR-B-25 updated |
| Cart menu · Close, X | Sheet closes |
| Browse (Empty) | SCR-B-02 (Shop tab root) |

#### SCR-B-05 Cart (B4.1, B4.2) · no bottom bar

| Control | Goes to |
|---|---|
| Remove on a line | Same screen, line removed |
| Add more items | SCR-B-02 (Shop tab root) |
| Place order (action bar) | SCR-B-06 Delivery information |
| Back arrow | SCR-B-25 All carts, or SCR-B-04 if it came from the toast |

#### SCR-B-06 Delivery information (B4.2, B4.3)

| Control | Goes to |
|---|---|
| Delivery address card | Saved address picker, then SCR-B-16 Find address flow, returning to SCR-B-06 (gap G-08) |
| Over delivery limit · Pickup only | Same screen, that supplier set to pickup |
| Over delivery limit · Reduce quantity | SCR-B-05 Cart |
| Supplier out of reach · Remove items | Same screen, items removed |
| Supplier out of reach · Pickup only | Same screen, that supplier set to pickup |
| Continue | SCR-B-07 Review and pay |
| Back arrow | SCR-B-05 Cart |

#### SCR-B-07 Review and pay (B4.4, B4.5)

| Control | Goes to |
|---|---|
| Delivery address · Edit | SCR-B-06 Delivery information |
| Delivery / Pickup radio card | Same screen |
| Tick to accept a price or stock change | Same screen, total updated |
| Place order | "Place this order?" dialog |
| Dialog · confirm | Submitting ("Placing your order…"), then SCR-B-09 Order confirmation (checkout removed from history) |
| Dialog · cancel | Dialog closes |
| Connection lost | Same screen, notice, details kept |
| Back arrow | SCR-B-06 |

Payment is fixed text "Cash only"; there is no payment screen.

#### SCR-B-09 Order confirmation (B4.6)

| Control | Goes to |
|---|---|
| View orders (suggested) | SCR-B-10 Orders (Orders tab root) |
| Continue shopping (suggested) | SCR-B-02 (Shop tab root) |
| None created · back to cart (suggested) | SCR-B-05 Cart |

Buttons on this screen were not read from Figma (gap G-05).

#### SCR-B-10 Orders (B5.1, B5.5) · tab Orders

| Control | Goes to |
|---|---|
| Status tab | Same screen, filtered |
| Order card | SCR-B-11 Order details |
| Browse products (Empty) | SCR-B-02 (Shop tab root) |
| Try again (Cannot load) | Same screen |

#### SCR-B-11 Order details (B5.1 to B5.5, B7.1)

| State | Control | Goes to |
|---|---|---|
| Awaiting Acceptance | Cancel order | Cancel dialog; confirm gives Cancelled state |
| Accepted, before Ready | Ask to cancel | Same screen, Cancel request sent |
| Delivered | Confirm receipt (label not read) | Same screen, Completed |
| Delivered, Completed (within the window) | Report a problem | SCR-C-08 Report a problem |
| Report submitted | View report | Report view (gap G-06) |
| Declined, Cancelled | Browse | SCR-B-02 (Shop tab root) |
| Any | Back arrow | SCR-B-10, or SCR-C-05 if opened from a notice |

#### SCR-C-08 Report a problem (B7.1, buyer only)

| Control | Goes to |
|---|---|
| Submit (valid) | Same screen, Submitted ("We recorded your report") |
| Submitted · close or back | SCR-B-11 Order details, now with "Report … · Submitted" |
| Window closed | Same screen, no submit |
| Back arrow | SCR-B-11 |

"Your reports" list (Report statuses state) has no entry point on Account (gap G-06).

#### SCR-B-13 Account Settings (B1.4, B1.5) · tab Account

| Control | Goes to |
|---|---|
| Manage my profile | Edit profile (a state of SCR-B-13 in Figma) |
| Edit profile · Save profile (email changed) | SCR-C-02 OTP verification, then back to SCR-B-13 |
| Edit profile · Save profile (no email change) / Cancel | SCR-B-13 Default |
| Change password | Change password form (a state of SCR-B-13); Save stays with toast |
| Saved addresses | SCR-B-15 Saved addresses (Empty) or SCR-B-21 (With entry) |
| Privacy Policy, Terms and Conditions | Policy sheet (same sheets as registration, suggested) |
| Sign out | SCR-C-01 Sign in (drawn as SCR-B-23), history cleared |

Not built in Release 1: Download my data, Delete account rows.

#### SCR-B-15 / SCR-B-21 Saved addresses (B1.5)

| Control | Goes to |
|---|---|
| Add new | SCR-B-16 Find address |
| Trash on an entry | SCR-B-22 Delete saved address dialog; Yes removes it, Go back closes |
| Tap an entry | **GAP** G-07: no edit screen drawn |
| Back arrow | SCR-B-13 |

#### SCR-B-16 / SCR-B-17 Find address (B1.5)

| Control | Goes to |
|---|---|
| Typing in the search bar | SCR-B-17 Results (same screen) |
| Tap a result | SCR-B-18 Confirm address sheet |
| Sheet · Yes | SCR-B-19 Add to saved places |
| Sheet · Back | Sheet closes |
| Back arrow | The screen that opened the flow |

#### SCR-B-19 / SCR-B-20 Add to saved places (B1.5)

| Control | Goes to |
|---|---|
| Save address (valid) | SCR-B-21 Saved addresses with toast "Address saved." (or back to SCR-B-02 / SCR-B-06 when the flow started there, gap G-08) |
| Save address (missing field) | SCR-B-20 state |
| Cancel, back arrow | SCR-B-16 / SCR-B-17 |

### 2.3 Supplier

#### SCR-S-01 Supplier registration (S1.1)

| Control | Goes to |
|---|---|
| Submit application (valid) | Submitting, Code sent, then SCR-C-02 |
| Supplier Terms and Conditions link | Sheet; X or I agree closes it |
| Privacy Policy link | Sheet; X closes it |
| Back arrow | SCR-C-01 Sign in, Seller tab |

#### SCR-S-13 Registration successful (S1.1)

| Control | Goes to |
|---|---|
| Store setup button (label not read) | SCR-S-03 Store setup (Store tab), history cleared |

#### SCR-S-07 Orders, supplier dashboard (S5.1, S7.1) · tab Orders

| Control | Goes to |
|---|---|
| Status tab (All, Awaiting Acceptance, Accepted, Ready for pickup, Ready for delivery, Out for delivery, Completed, Cancelled, Declined) | Same screen, filtered |
| Order card (any tab, Completed included) | SCR-S-08 Order details |
| Bell (suggested, gap G-02) | SCR-C-05 Notifications |

#### SCR-S-08 Order details (S5.1 to S6.4)

All order actions are states of this one screen.

| State | Control | Goes to |
|---|---|---|
| Awaiting Acceptance | Accept | Same screen, Accepted |
| Awaiting Acceptance | Decline | SCR-S-09 Decline order |
| Two buyers, last stock | Decline as out of stock | SCR-S-09 with reason Out of stock (suggested) |
| Cancellation request from the buyer | Accept / Decline the request | Same screen, updated (results not drawn, gap G-13) |
| Accepted | Unable to fulfill (reason required) | Same screen, Cancelled |
| Accepted | Mark ready (label not read) | Same screen, Ready for delivery or Ready for pickup |
| Ready for delivery | Out for delivery | Same screen, Out for delivery |
| Out for delivery | Record cash collected | Same screen, cash form; amount differs keeps Delivered locked |
| Out for delivery | Mark delivered | Same screen, Delivered |
| Out for delivery | Record failed attempt | Record failed attempt sheet; save gives Failed delivery attempt state |
| Record failed attempt sheet | Buyer refused instead | Same screen, Record buyer refusal, then Order cancelled · Buyer refused |
| Order cancelled · Buyer refused | Goods back in store | Same screen, Goods back in store (tick lines) |
| Ready for pickup | Record cash, hand over | Same screen, Completed path |
| Status changed elsewhere | (none) | Same screen, "Action not done" message |
| Any with a problem report | View report | S9.1 Problem report view (**GAP** G-04: entry not drawn) |
| Any | Back arrow | SCR-S-07, or SCR-C-05 if opened from a notice |

#### SCR-S-09 Decline order (S5.2)

| Control | Goes to |
|---|---|
| Reason field | Reason list open (Out of stock, Cannot deliver, Cannot meet the ready-by date, Other) |
| Decline (valid) | "Decline this order?" dialog |
| Dialog · confirm | SCR-S-07 Orders, Declined tab (history cleared back to SCR-S-07) |
| Dialog · cancel | Dialog closes |
| No longer Awaiting Acceptance | Same screen, message; back returns to SCR-S-08 |
| Back arrow | SCR-S-08 |

#### S9.1 Problem report view (no SCR number in Figma)

| Control | Goes to |
|---|---|
| Back arrow | SCR-S-08 Order details (suggested) |

Read only. "Report answered" state is Future Build.

#### SCR-S-05 Products (S4.2 to S4.4) · tab Products

| Control | Goes to |
|---|---|
| Category / Status filter | Same screen, filtered |
| Add product | SCR-S-06 Product form (new) |
| Product row | SCR-S-06 Product form (edit) |
| Store setup incomplete · Go to Store setup | SCR-S-03 Store setup (Store tab) |
| Empty · add first product | SCR-S-06 Product form (new) |

#### SCR-S-06 Product form (S4.1 to S4.3)

| Control | Goes to |
|---|---|
| + Add (photos) | Device photo picker, then same screen |
| Specification field | Suggestion list on the same screen |
| Save (valid) | SCR-S-05 Products |
| Save (errors, connection lost) | Same screen, values kept |
| Remove | "Remove this product?" dialog; confirm goes to SCR-S-05 |
| Back arrow | SCR-S-05 |

#### SCR-S-03 Store setup (S2.1, S3.1) · tab Store

| Control | Goes to |
|---|---|
| Upload new permit | Device file picker, then same screen |
| Add service area | Add service area form (a state of SCR-S-03 in Figma) |
| Add service area · Save service area | SCR-S-03, zone listed under Delivery settings |
| Service area row · Remove | Same screen |
| Publish | Same screen, Published ("Your store is live") |
| Published · View store as a buyer | Read-only SCR-B-03 preview (see 3.4) |
| Unpublish | Same screen, unpublished notice |

#### SCR-S-11 Account (S1.4, S1.5) · tab Account

| Control | Goes to |
|---|---|
| Manage my profile | Edit profile (a state of SCR-S-11) |
| Edit profile · Save (email changed) | Verify new email (a state of SCR-S-11, not SCR-C-02; gap G-14), then Profile updated |
| Change password | Change password form; Save stays, Password changed |
| Store location | **GAP** G-03: screen not drawn. Suggested: SCR-S-03 Store setup, Business address. |
| Privacy Policy, Terms and Conditions | Policy sheet (suggested) |
| Sign out | SCR-C-01 Sign in, Seller tab (drawn as SCR-S-12), history cleared |

Not built in Release 1: Download my data, Delete account rows.

---

## 3. Suggested Expo Router routes

### 3.1 Why the supplier routes have their own names

Route groups such as `(buyer)` and `(supplier)` set layouts and the auth gate, but they do not appear in the URL. Two screens in different groups with the same file name would get the same path (for example both `orders`). So the buyer keeps short names (`/home`, `/orders`) and the supplier uses `dashboard` and names starting with `seller-`. This also gives the buyer home and the supplier dashboard two distinct paths.

### 3.2 Folder tree

```
mobile/src/app/
├── _layout.tsx                 Root Stack. Auth gate: no session -> /sign-in; buyer -> /home; supplier -> /dashboard
├── index.tsx                   SCR-C-09 Loading (App opens, Loading); replaces itself with a landing route
├── notifications.tsx           SCR-C-05 Notifications (shared; rows open by role)
│
├── (auth)/
│   ├── _layout.tsx             Stack, no bottom bar; redirects signed-in users out
│   ├── sign-in.tsx             SCR-C-01 Sign in (param role=buyer|seller)
│   ├── verify-code.tsx         SCR-C-02 OTP verification (param purpose=sign-in|register|email-change)
│   ├── forgot-password.tsx     SCR-C-03 Forgot password (Default, Code sent, Enter code states)
│   ├── reset-password.tsx      SCR-C-04 Reset password
│   ├── register-buyer.tsx      SCR-B-01 Buyer registration
│   ├── register-supplier.tsx   SCR-S-01 Supplier registration
│   ├── welcome-buyer.tsx       SCR-B-24 Registration successful
│   └── welcome-supplier.tsx    SCR-S-13 Registration successful
│
├── (buyer)/
│   ├── _layout.tsx             Stack; buyer-only gate
│   ├── (tabs)/
│   │   ├── _layout.tsx         Tabs: Shop, Cart, Orders, Account
│   │   ├── home.tsx            SCR-B-02 Catalog and search (Buyer home)
│   │   ├── carts.tsx           SCR-B-25 All carts
│   │   ├── orders.tsx          SCR-B-10 Orders (param status)
│   │   └── account.tsx         SCR-B-13 Account Settings
│   ├── store/[storeId].tsx     SCR-B-03 Supplier store
│   ├── product/[productId].tsx SCR-B-04 Product details
│   ├── cart/[supplierId].tsx   SCR-B-05 Cart
│   ├── checkout/
│   │   ├── delivery.tsx        SCR-B-06 Delivery information
│   │   ├── review.tsx          SCR-B-07 Review and pay
│   │   └── confirmation.tsx    SCR-B-09 Order confirmation
│   ├── order/[orderId]/
│   │   ├── index.tsx           SCR-B-11 Order details
│   │   └── report.tsx          SCR-C-08 Report a problem
│   ├── report/[reportId].tsx   Report view (no frame; gap G-06)
│   ├── account/
│   │   ├── profile.tsx         SCR-B-13 Edit profile state
│   │   └── password.tsx        SCR-B-13 Change password state
│   └── address/
│       ├── index.tsx           SCR-B-15 / SCR-B-21 Saved addresses
│       ├── find.tsx            SCR-B-16 / SCR-B-17 Find address (param returnTo)
│       └── new.tsx             SCR-B-19 / SCR-B-20 Add to saved places
│
└── (supplier)/
    ├── _layout.tsx             Stack; supplier-only gate
    ├── (tabs)/
    │   ├── _layout.tsx         Tabs: Orders, Products, Store, Account
    │   ├── dashboard.tsx       SCR-S-07 Orders (supplier dashboard, param status)
    │   ├── seller-products.tsx SCR-S-05 Products
    │   ├── seller-store.tsx    SCR-S-03 Store setup
    │   └── seller-account.tsx  SCR-S-11 Account
    ├── seller-order/[orderId]/
    │   ├── index.tsx           SCR-S-08 Order details
    │   ├── decline.tsx         SCR-S-09 Decline order
    │   └── report.tsx          S9.1 Problem report view
    ├── seller-product/
    │   ├── new.tsx             SCR-S-06 Product form (new)
    │   └── [productId].tsx     SCR-S-06 Product form (edit)
    ├── seller-service-area.tsx SCR-S-03 Add service area state
    ├── seller-store-preview.tsx Read-only SCR-B-03 (View store as a buyer)
    └── seller-profile/
        ├── index.tsx           SCR-S-11 Edit profile and Verify new email states
        └── password.tsx        SCR-S-11 Change password state
```

### 3.3 Screen-to-route table

| Screen | Component | Route path | Bottom bar |
|---|---|---|---|
| SCR-C-09 Loading | B1.2 | `/` | No |
| SCR-C-01 Sign in (also SCR-B-23, SCR-S-12) | B1.2, B1.4, S1.2, S1.4 | `/sign-in` | No |
| SCR-C-02 OTP verification | B1.2, S1.2 | `/verify-code` | No |
| SCR-C-03 Forgot password | B1.3, S1.3 | `/forgot-password` | No |
| SCR-C-04 Reset password | B1.3, S1.3 | `/reset-password` | No |
| SCR-B-01 Buyer registration | B1.1 | `/register-buyer` | No |
| SCR-B-24 Registration successful | B1.1 | `/welcome-buyer` | No |
| SCR-S-01 Supplier registration | S1.1 | `/register-supplier` | No |
| SCR-S-13 Registration successful | S1.1 | `/welcome-supplier` | No |
| SCR-C-05 Notifications | B6.1, S8.1 | `/notifications` | No |
| SCR-B-02 Catalog and search | B2.1, B2.2 | `/home` | Yes (Shop) |
| SCR-B-25 All carts | B4.1 | `/carts` | Yes (Cart) |
| SCR-B-10 Orders | B5.1, B5.5 | `/orders` | Yes (Orders) |
| SCR-B-13 Account Settings | B1.4, B1.5 | `/account` | Yes (Account) |
| SCR-B-03 Supplier store | B2.3 | `/store/[storeId]` | No |
| SCR-B-04 Product details | B3.1, B4.1, B4.2 | `/product/[productId]` | No |
| SCR-B-05 Cart | B4.1, B4.2 | `/cart/[supplierId]` | No |
| SCR-B-06 Delivery information | B4.2, B4.3 | `/checkout/delivery` | No |
| SCR-B-07 Review and pay | B4.4, B4.5 | `/checkout/review` | No |
| SCR-B-09 Order confirmation | B4.6 | `/checkout/confirmation` | No |
| SCR-B-11 Order details | B5.1 to B5.4 | `/order/[orderId]` | No |
| SCR-C-08 Report a problem | B7.1 | `/order/[orderId]/report` | No |
| Report view (no frame) | B7.1 | `/report/[reportId]` | No |
| SCR-B-13 Edit profile | B1.5 | `/account/profile` | No |
| SCR-B-13 Change password | B1.5 | `/account/password` | No |
| SCR-B-15 / B-21 Saved addresses | B1.5 | `/address` | No |
| SCR-B-16 / B-17 Find address | B1.5 | `/address/find` | No |
| SCR-B-19 / B-20 Add to saved places | B1.5 | `/address/new` | No |
| SCR-S-07 Orders (dashboard) | S5.1, S7.1 | `/dashboard` | Yes (Orders) |
| SCR-S-05 Products | S4.2 to S4.4 | `/seller-products` | Yes (Products) |
| SCR-S-03 Store setup | S2.1, S3.1 | `/seller-store` | Yes (Store) |
| SCR-S-11 Account | S1.4, S1.5 | `/seller-account` | Yes (Account) |
| SCR-S-08 Order details | S5.1 to S6.4 | `/seller-order/[orderId]` | No |
| SCR-S-09 Decline order | S5.2 | `/seller-order/[orderId]/decline` | No |
| S9.1 Problem report view | S9.1 | `/seller-order/[orderId]/report` | No |
| SCR-S-06 Product form | S4.1 to S4.3 | `/seller-product/new`, `/seller-product/[productId]` | No |
| SCR-S-03 Add service area | S3.1 | `/seller-service-area` | No |
| SCR-B-03 preview | S2.1 | `/seller-store-preview` | No |
| SCR-S-11 Edit profile, Verify new email | S1.5 | `/seller-profile` | No |
| SCR-S-11 Change password | S1.5 | `/seller-profile/password` | No |

### 3.4 Notes on the routes

- **Push vs replace.** Use replace (no back step) for: loading to landing, Verify to the landing or success screen, success screens to the role area, order confirmation, password reset back to sign in, sign out, and Decline confirm back to the dashboard. Everything else is a push.
- **One component, many states.** Each route renders one screen component; the Figma states (errors, loading, empty, Submitting) are states of that component, not routes.
- **Shared screens.** `/notifications` sits outside the role groups because both roles use SCR-C-05; it reads the role from the session to choose where a row opens. `/seller-store-preview` reuses the SCR-B-03 component in read-only mode so a supplier never enters the buyer group.
- **Return targets.** The Find address flow takes a `returnTo` parameter (`/home`, `/checkout/delivery` or `/address`) so it can send the user back to where it started.
- **Edit states as routes.** Figma draws Edit profile, Change password and Add service area as states of the parent screen. They are given their own routes so back works and the parent stays a tab root. If you prefer to keep them as in-screen states, drop those routes; nothing else changes.
- **Not routed in Release 1.** Messages tab, flag product, Download my data, Delete account, SCR-S-02 Account status (Rejected, Suspended), online payment screens, Project Costing.

### 3.5 Sheets and dialogs (components, not routes)

| Sheet or dialog | Lives on | Component |
|---|---|---|
| Terms and Conditions sheet, Privacy Policy sheet | SCR-B-01, SCR-S-01, SCR-B-13, SCR-S-11 | B1.1, S1.1 |
| Filter sheet, Sort sheet | SCR-B-02 | B2.2 |
| Cart menu sheet | SCR-B-25 | B4.1 |
| SCR-B-18 Confirm address sheet | SCR-B-16 / B-17 | B1.5 |
| SCR-B-22 Delete saved address dialog | SCR-B-21 | B1.5 |
| Place this order? dialog | SCR-B-07 | B4.4 |
| Cancel order dialog | SCR-B-11 | B5.2 |
| Decline this order? dialog | SCR-S-09 | S5.2 |
| Remove this product? dialog | SCR-S-06 | S4.3 |
| Record failed attempt sheet | SCR-S-08 | S6.2 |

---

## 4. Flow diagrams

Text-only Mermaid. Solid arrows are drawn in Figma or the specs. Dotted arrows are suggested in this file and need a decision.

### 4.1 Entry and auth (both roles)

```mermaid
flowchart TD
  C09["SCR-C-09 Loading"] -->|no session| C01["SCR-C-01 Sign in"]
  C09 -->|buyer session| B02["SCR-B-02 Buyer home"]
  C09 -->|supplier session| S07["SCR-S-07 Supplier dashboard"]
  C01 -->|Sign in| C02["SCR-C-02 OTP verification"]
  C02 -->|Verify, buyer| B02
  C02 -.->|Verify, supplier| S07
  C01 -->|Create one, Buyer tab| B01["SCR-B-01 Buyer registration"]
  C01 -->|Create one, Seller tab| S01["SCR-S-01 Supplier registration"]
  B01 -->|Create account| C02
  S01 -->|Submit application| C02
  C02 -->|Verify, after buyer registration| B24["SCR-B-24 Registration successful"]
  C02 -->|Verify, after supplier registration| S13["SCR-S-13 Registration successful"]
  B24 -->|Start shopping| B02
  S13 -->|Store setup| S03["SCR-S-03 Store setup"]
  C01 -->|Forgot password?| C03["SCR-C-03 Forgot password"]
  C03 -->|Verify code| C04["SCR-C-04 Reset password"]
  C04 -->|Save, toast| C01
  C03 -->|Back to sign in| C01
```

### 4.2 Buyer

```mermaid
flowchart TD
  subgraph Tabs["Buyer bottom bar"]
    B02["Shop: SCR-B-02 Catalog and search"]
    B25["Cart: SCR-B-25 All carts"]
    B10["Orders: SCR-B-10 Orders"]
    B13["Account: SCR-B-13 Account Settings"]
  end

  B02 -->|product card| B04["SCR-B-04 Product details"]
  B02 -->|supplier name| B03["SCR-B-03 Supplier store"]
  B02 -->|Filter or Sort| SH1(["Filter / Sort sheet"])
  B02 -->|Change or Set address| B16["SCR-B-16/17 Find address"]
  B02 -->|bell| C05["SCR-C-05 Notifications"]
  B03 -->|product card| B04
  B03 -->|Browse products| B02
  B04 -->|View store| B03
  B04 -->|Add to cart toast shortcut| B05["SCR-B-05 Cart"]

  B25 -->|View your cart| B05
  B25 -->|menu: Add more items, Browse| B02
  B05 -->|Add more items| B02
  B05 -->|Place order| B06["SCR-B-06 Delivery information"]
  B06 -->|Reduce quantity| B05
  B06 -->|address card| B16
  B06 -->|Continue| B07["SCR-B-07 Review and pay"]
  B07 -->|Edit| B06
  B07 -->|Place order, confirm| B09["SCR-B-09 Order confirmation"]
  B09 -.->|View orders| B10
  B09 -.->|Continue shopping| B02
  B09 -.->|None created| B05

  B10 -->|order card| B11["SCR-B-11 Order details"]
  B10 -->|Empty: Browse products| B02
  C05 -->|order notice| B11
  B11 -->|Report a problem| C08["SCR-C-08 Report a problem"]
  C08 -->|Submitted, back| B11
  B11 -.->|View report| RV["Report view (no frame)"]
  B11 -->|Declined or Cancelled: Browse| B02

  B13 -->|Manage my profile| BP["Edit profile"]
  BP -->|Save, email changed| C02["SCR-C-02 OTP verification"]
  C02 -->|Verify| B13
  B13 -->|Change password| BPW["Change password"]
  B13 -->|Saved addresses| B15["SCR-B-15/21 Saved addresses"]
  B15 -->|Add new| B16
  B16 -->|tap result, Confirm sheet Yes| B19["SCR-B-19/20 Add to saved places"]
  B19 -->|Save address| B15
  B15 -->|trash| D22(["SCR-B-22 Delete dialog"])
  B13 -->|Sign out| C01["SCR-C-01 Sign in"]
```

### 4.3 Supplier

```mermaid
flowchart TD
  subgraph Tabs["Supplier bottom bar"]
    S07["Orders: SCR-S-07 Supplier dashboard"]
    S05["Products: SCR-S-05 Products"]
    S03["Store: SCR-S-03 Store setup"]
    S11["Account: SCR-S-11 Account"]
  end

  S07 -->|order card| S08["SCR-S-08 Order details"]
  S07 -.->|bell| C05["SCR-C-05 Notifications"]
  C05 -->|order notice| S08
  C05 -.->|permit notice| S03
  S08 -->|Accept, Ready, Out for delivery, Cash, Delivered| S08
  S08 -->|Record failed attempt| SH2(["Record failed attempt sheet"])
  SH2 -->|save or Buyer refused| S08
  S08 -->|Decline| S09["SCR-S-09 Decline order"]
  S09 -->|confirm dialog| S07
  S08 -.->|View report| S91["S9.1 Problem report view"]

  S05 -->|Add product or row| S06["SCR-S-06 Product form"]
  S06 -->|Save or Remove confirm| S05
  S05 -->|Go to Store setup| S03

  S03 -->|Add service area| SA["Add service area"]
  SA -->|Save service area| S03
  S03 -->|Publish, View store as a buyer| PV["SCR-B-03 preview"]

  S11 -->|Manage my profile| SP["Edit profile, Verify new email"]
  S11 -->|Change password| SPW["Change password"]
  S11 -.->|Store location| S03
  S11 -->|Sign out| C01["SCR-C-01 Sign in, Seller tab"]
```

---

## 5. Gaps, dead ends and missing entry points

None of these add a screen; each needs a decision or a Figma fix.

| # | Gap | Where | Type | Suggested next step |
|---|---|---|---|---|
| G-01 | Supplier landing after sign in is unclear. S1.2 points to SCR-S-13 "Account status", but SCR-S-13 reads "You are registered" and fits only after registration. No supplier dashboard screen is drawn. | S1.2, S1.1 | Missing destination | Use SCR-S-07 Orders as the dashboard (this file), or draw a dashboard |
| G-02 | Supplier has no way to open SCR-C-05 Notifications. S8.1 says "Bottom bar · Tap Notifications", but the supplier bottom bar has no such tab and no bell is drawn. | S8.1 | No entry point | Add the Main top bar bell on supplier tab roots |
| G-03 | "Store location" row on SCR-S-11 has no screen. | S1.5 | Dead end | Point it to SCR-S-03 Business address, or remove the row |
| G-04 | S9.1 Problem report view has no SCR number and no control that opens it. | S9.1 | No entry point | Add "View report" on SCR-S-08 (as on SCR-B-11), and a notice in SCR-C-05 |
| G-05 | SCR-B-09 Order confirmation buttons were not read; "None created" has no retry action. Without buttons the screen is a dead end. | B4.6 | Dead end | Confirm "View orders" and "Continue shopping", and a back-to-cart action |
| G-06 | Buyer "View report" opens a report view that has no frame. The "Your reports" list (SCR-C-08 Report statuses) has no entry point; Account has no row for it. | B7.1, B5.3 | No entry point | Reuse SCR-C-08 Submitted as the report view; add a row on Account or Orders, or drop the list |
| G-07 | Saved address entries cannot be edited; tapping an entry has no target. Service areas on SCR-S-03 also have add and Remove only. | B1.5, S3.1 | Dead end | Confirm add and delete only, or draw edit |
| G-08 | Find address flow is drawn only from Saved addresses. Its return to SCR-B-02 (Set address, Change) or SCR-B-06 (address card) is not drawn, and no saved-address picker is drawn for checkout. | B2.1, B4.3 | Missing return | Use the `returnTo` rule in 3.4 and draw the picker |
| G-09 | On SCR-B-02 "Shop by category" tiles, "Top brands" and the ad banner have no target. The banner still says "Try Project Costing". | B2.1 | Dead end | Make tiles set the category chip; remove the costing banner |
| G-10 | SCR-B-04 Out of reach says pickup is offered, but no control is drawn. | B4.1 | Missing control | Draw it or rely on the pickup choice at checkout |
| G-11 | Delete cart (SCR-B-25 menu) has no confirm dialog. | B4.1 | Missing dialog | Draw the dialog |
| G-12 | Buyer tab label: "Cart" (sticker) vs "Carts" (B4.1). SCR-B-25 shows all carts while SCR-B-05 "Two suppliers" shows two supplier groups on one cart; which one cart opens from "View your cart" is unclear. | B4.1 | Naming, flow | Pick one label; decide if SCR-B-05 shows one supplier or all |
| G-13 | SCR-S-08 cancellation request: accept and decline results are not drawn. A second failed delivery attempt and the pickup "not collected" result are not drawn either. | S5.3, S6.2, S6.4 | Missing states | Draw the result states |
| G-14 | Email change goes through SCR-C-02 for the buyer but through a "Verify new email" state on SCR-S-11 for the supplier. | B1.5, S1.5 | Inconsistent | Use SCR-C-02 for both |
| G-15 | Only the Cart is stated to hide the bottom bar. For other sub pages (SCR-B-04, SCR-B-11, SCR-S-08 and so on) the specs do not say. | All | Unclear rule | Confirm the rule in 1.4 against Figma |
| G-16 | SCR-C-04 Reset password back arrow target is not drawn. | B1.3 | Missing return | Back to SCR-C-03 |
| G-17 | Sign out has no confirm and no "Signing out…" state (both roles). | B1.4, S1.4 | Missing state | Confirm none is wanted |
| G-18 | No screens are drawn for S2.2 Cash Payment Settings, S5.5 failure count or list, and S7.2 Timer Testing, so they have no place in the map. | S2.2, S5.5, S7.2 | No screen | Confirm the text on Store setup and SCR-S-08 is enough |
| G-19 | Screen numbers SCR-B-08, SCR-B-12, SCR-C-06, SCR-C-07, SCR-S-04 and SCR-S-10 are not used in any spec. SCR-B-14 was Project Costing (removed). | All | Numbering | Confirm they are retired |
| G-20 | Order status tab names differ: sticker tabs use Pending, Confirmed, Preparing, Delivered; SCR-B-11 and SCR-S-07 use Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. Status tab parameters need one list. | B5.1, S5.1, S7.1 | Naming | Use the Release 1 list from SCR-S-07 |
| G-21 | Some frames still show Release 2 links that must not be built: Messages tab, "Message supplier", "Flag it", Download my data, Delete account, rating on SCR-B-03, Replace / Refund outcome on SCR-C-08. | Several | Out of scope | Hide in the build |
| G-22 | Policy documents from Account (both roles) open "policy document", not a drawn screen. | B1.5, S1.5 | Unclear target | Reuse the registration Terms and Privacy sheets |
