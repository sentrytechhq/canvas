# Canvas Style Guide and Component Design Specs

| Item | Value |
|---|---|
| File | docs/style-guide.md (one file: shared style + every component spec) |
| Owner | Frontend Developer |
| Status | Draft for review, 16 November 2026 |
| Main source | Sticker Sheet pages in the Figma file "Canvas - Design System" |
| Other sources | High-Fidelity Design · (US-AC v5/v6) page (to check what screens actually use), SRS v7 (10 Nov 2026) non-functional requirements, System Components list |
| Scope | Frontend only: look, components, screens, navigation, interactions, UI states and on-screen text. No business logic, server behavior or API contracts (those belong to other documents). Release 1 Buyer and Supplier mobile app. |

How to read this file: Part A (sections 1 to 11) is the shared style from the Sticker Sheet. Section 11 lists where the Sticker Sheet and the screens disagree; nothing there is decided yet. Part B holds one numbered section per system component (B1.1 to B7.1, S1.1 to S9.1), using the System Components list names and order. Part C collects every gap. The same sections are also saved one per folder in specs/<number>-<name>/design-spec.md.

---

# Part A. Shared style

## 1. Figma links

File key: `MaqDL8Nk9ToODXvMnTAwMX`. Base link: `https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=`

| Sticker Sheet page | Page id | Main frame or set | Link |
|---|---|---|---|
| Brand Identity | 2093:2 | Brand Overview · Story (2144:81) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2144-81) |
| Color System | 0:1 | Brand Colors (17:26), Color Tokens (17:962) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=17-962) |
| Type System | 6:2 | Type Scale (17:2477) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=17-2477) |
| Grid and Whitespace System | 2401:2 | Grid and Whitespace (2406:347) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2406-347) |
| Iconography | 6:3 | icon system (24:157) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=24-157) |
| Button Elements | 2013:23 | Button / Text Only (2027:114), Button / With Icons (2021:105) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2027-114) |
| Components (navigation library) | 6:4 | Canvas Navigation Components (26:8696) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=26-8696) |
| Other UI Components | 12:16 | Cards, Modals, Alerts, Badges (44:8910) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=44-8910) |
| Form Controls | 2124:2 | Canvas Form Controls (2124:3) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2124-3) |
| Status Labels | 2131:2 | Canvas Status Labels (2131:3) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2131-3) |
| App Bars & Navigation | 2133:125 | Canvas App Bars & Navigation (2133:126) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2133-126) |
| System Feedback | 2134:26 | Canvas System Feedback (2134:27) | [open](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2134-27) |

Screens for each feature are on the page **High-Fidelity Design · (US-AC v5/v6)** (page 2513:13117, frame "Screens by user story · v5" 2522:15463). Each feature's design-spec.md links its own frames.

---

## 2. Brand

| Item | Rule | Source |
|---|---|---|
| Name | Canvas. A construction supply ordering app. | Brand Overview |
| Primary mark | A shopping cart with the letter C inside. | Brand Overview, section 03 |
| Alternative mark | A box with the letter C. | Brand Overview, section 03 |
| Wordmark | "Canvas" set in **Fugaz One**. Fugaz One is for the wordmark only, not for interface text. | Brand Overview, section 03 |
| App logo component | `Logo / Combination · orange (for white)` (2562:15193), 119 x 40. Use on white backgrounds. | Brand Identity page |
| Color story | Orange leads. Black and grey keep it simple. Orange is the only color that asks for attention. | Brand Overview, section 04 |

---

## 3. Colors

### 3.1 Tokens to use in code

These are the Figma variables in the collection **Canvas Color** (one mode: Light). Code should use these names, not raw hex.

| Token | Hex | Use |
|---|---|---|
| `brand/orange` | #FF6800 | Product card price text only (verified in Figma v5). Not for other body text (see 7.2). |
| `brand/orange-ui` | #FE711D | Every other orange on the Figma v5 screens: see the per-element list in 3.1a. Added 17 Nov 2026 from Figma; the Color Tokens frame still lists only #FF6800. |
| `bg/primary` | #F1F1F1 | Screen background (60%). |
| `surface/default` | #FFFFFF | Cards, sheets, fields (30%). |
| `action/primary` | #C94D00 | Focus ring on fields, ticked checkbox, active tab underline. |
| `action/primary-hover` | #B84A00 | Hover/pressed of `action/primary`. |
| `action/primary-pressed` | #8A3700 | Pressed of `action/primary`. |
| `action/on-primary` | #FFFFFF | Text or icon on an `action/primary` fill. |
| `button/primary` | #2D0F07 | Primary button fill. |
| `button/primary-hover` | #4A2418 | Primary button hover. |
| `button/primary-pressed` | #1A0803 | Primary button pressed. |
| `button/destructive` | #C8243B | Destructive button fill. |
| `button/destructive-hover` | #A81D31 | Destructive hover. |
| `button/destructive-pressed` | #811727 | Destructive pressed. |
| `text/primary` | #121212 | Headings, labels, body. |
| `text/secondary` | #6B665F | Helper text, secondary details. |
| `text/link` | #B84A00 | Text links such as "Sign in". |
| `text/disabled` | #ABA39C | Disabled labels. |
| `border/control` | #8C877F | Field and checkbox border. |
| `border/subtle` | #E4E1DD | Dividers, secondary button border, card border. |
| `rating/star` | #A37800 | Star rating (reviews are Future Release). |
| `status/error/bg` · `/border` · `/text` | #FDECEE · #C8243B · #A81D31 | Error banners, field errors. |
| `status/warning/bg` · `/border` | #FFF7DB · #CC9600 | Warning banners. |
| `status/info/bg` · `/border` · `/text` | #EDF4FD · #2F6FD1 · #1D478C | Info banners. |
| `status/success/bg` · `/border` · `/text` | #EAF6EE · #1E9150 · #126632 | Success banners and chips. |

### 3.1a Orange per element (verified in Figma v5, 17 Nov 2026)

Checked on the High-Fidelity v5 page (about 1,500 orange fills and strokes). Two oranges are in use; do not force one everywhere.

| Element | Color | Evidence |
|---|---|---|
| Product card price text (catalog, store grid) | #FF6800 | 52 price texts, all #FF6800 |
| Product details price (Default) | #121212 (not orange) | SCR-B-04 2513:15555 |
| Top bar back arrow icon | #FE711D | 282 icon vectors |
| Bottom nav active indicator, status bar tint | #FE711D | Active indicator in every nav item |
| Cart count and notification badges | #FE711D | Badge frames |
| Canvas logo and wordmark, launch surface, illustrations | #FE711D | 2563:15195, launch frame 2513:25804 |
| Selected thumbnail border, supplier card accents | #FE711D | 2517:12780, 2517:12786 |
| Order status tab underline, buyer | #FE711D | Active indicator |
| Order status tab underline, seller (`Tab / All`) | #FF6800 in the component, #FE711D on `Tab / Pending` | Inconsistent in Figma. The app uses #FE711D; design to confirm. |

In code: `brandOrange` = #FE711D, `priceOrange` = #FF6800 (product card price only).

### 3.2 Raw scales (reference only)

The Color Tokens frame also defines raw scales: orange 50 to 900 (500 = #FF6800, 650 = #C94D00), grey 0 to 900, green, amber, red and blue. They are marked "hidden from publishing". Do not use them directly; use the tokens above.

### 3.3 Proportion

Background 60% (#F1F1F1), surface 30% (#FFFFFF), action 10%. Black text and icons are the accent. (Color System page, "Composition".)

### 3.4 Other fixed colors used on screens

These are not tokens yet but repeat on the High-Fidelity screens:

| Use | Value | Where seen |
|---|---|---|
| Scrim behind sheets | black at 40% | Terms and Privacy sheets |
| Sheet and action bar handle | #CFCBC6 (grey/300), 48 x 4, radius 2 | All bottom sheets and action bars |
| Toast background | #121212 | Feedback / Toast |

---

## 4. Typography

| Item | Rule | Source |
|---|---|---|
| Interface font | **Roboto** | Type System page |
| Base | 16 px, line height 1.5 | Type System page |
| Ratio | Major Third (1.25) | Type System page |
| Weights seen in components | Regular and Medium | Buttons, Form Controls |

### 4.1 Type scale (Sticker Sheet)

| Token | Size / line height | Use |
|---|---|---|
| Scale 6 · Display | 61 / 92 | Campaign headlines |
| Scale 5 · Display | 49 / 74 | Heroes, major promotions |
| Scale 4 · H1 | 39 / 59 | Page titles |
| Scale 3 · H2 | 31 / 47 | Section headings |
| Scale 2 · H3 | 25 / 38 | Product groups, card titles |
| Scale 1 · H4 | 20 / 30 | Subsections, filter groups, modal headings |
| Base · Body | 16 / 24 | Descriptions, form values, standard copy |
| Scale −1 · Body Small | 13 / 20 | Helper text, compact controls |
| Scale −2 · Caption | 10 / 15 | Timestamps, metadata |
| Scale −3 · Caption | 8 / 12 | Dense labels, legal notes |

### 4.2 Sizes the components and screens actually use

| Element | Font |
|---|---|
| Field label | Roboto Medium 14 |
| Field value and placeholder | Roboto Regular 16 |
| Helper and error text | Roboto Regular 13 |
| Button label | Roboto Medium 13 |
| Toast and page banner text | Roboto Regular 14 (action: Medium 14) |
| Code input digits | Roboto Medium 20 |
| Screen heading on registration | Roboto Medium 22 |

Sizes 14 and 22 are not on the Sticker Sheet scale. See section 11.

---

## 5. Spacing, layout and shape

### 5.1 Grid (Grid and Whitespace page)

| Item | Value |
|---|---|
| Design width | 390 (compact window, under 600 wide) |
| Columns | 4 |
| Side margin | 16 |
| Gutter | 16 |
| Content width | 358 on a 390 screen |

### 5.2 Spacing

| Gap | Value |
|---|---|
| Inside a group (label to field, icon to text) | 4 to 12 |
| Between groups | 16 |
| Between sections | 24 |
| Registration body padding (seen on screens) | top 24, sides 16, bottom 32; 16 between fields |

### 5.3 Screen regions

| Region | Height |
|---|---|
| Status bar | 47 |
| Top app bar | 56 |
| Body | scrolls |
| Navigation bar | 64 |
| Gesture area | 34 |

Edge-to-edge rules: backgrounds reach the screen edges; the status bar takes the top bar color; nothing tappable in system insets; a scrim covers the whole screen including the status bar.

### 5.4 Corner radius

| Element | Radius |
|---|---|
| Button | 8 |
| Text field, dropdown, text area | 8 |
| Card (grouped cards, order cards, list groups) | 8 (Figma v5; replaces the 12 used in the first build) |
| Checkbox box | 4 (focus ring 6) |
| Toast | 8 |
| Bottom sheet | top corners 24 |
| Action bar (pinned bottom bar) | top corners 20 |
| Phone frame on screens | 44 (mock-up only, not built) |

### 5.5 Sizes

| Element | Size |
|---|---|
| Button, default and full width | 42 high, 16 side padding |
| Button, compact | 32 high |
| Text field | 48 high |
| Checkbox | 20 box in a 28 focus ring, row 48 high |
| Icon | 24 (inline icons 16) |

---

## 6. Theme use

| Item | Rule |
|---|---|
| Modes | Light only. The Canvas Color collection has one mode. No dark theme is defined. |
| Token use | Bind colors to the Canvas Color tokens. Many High-Fidelity screens still use raw hex values that match the tokens; code should map them to tokens. |
| Release labels | Screens tagged "Build after core", "2nd Semester" or "New for v5" are scope tags for the team, not shown to users. |

---

## 7. Shared components

Use these before making anything new. Names are the Figma component names.

### 7.1 Buttons (Button Elements page)

| Component | Variants | Use |
|---|---|---|
| `Button / Text Only` (2027:114) | Type: Primary, Secondary, Tertiary, Destructive · State: Default, Hover, Active / Pressed, Disabled | Most buttons |
| `Button / With Icons` (2021:105) | Same types and states · Icon Position: Leading, Trailing | Buttons with an icon |

| Type | Look |
|---|---|
| Primary | Filled `button/primary` #2D0F07, white label |
| Secondary | White, 1 px `border/subtle` border, black label |
| Tertiary | No fill (ghost), black label |
| Destructive | Filled `button/destructive` #C8243B, white label |
| Disabled (all) | Fill #F0EEEB (secondary: white with border), label `text/disabled` |

Layout rules:
- One primary action per screen.
- Full width (358) for the main action at the bottom of forms and sheets.
- Paired buttons: Secondary left, Primary right, 8 apart, equal width.
- Compact (32 high) for inline actions in cards and rows.

### 7.2 Form controls (Form Controls page)

Every control has the states Default, Focused, Filled, Disabled, Error (search and radio card have no Error).

| No. | Component | Node | Use |
|---|---|---|---|
| 01 | `Form / Text field` | 2125:32 | Single-line text (name, email, date of birth) |
| 02 | `Form / Mobile number` | 2125:71 | Mobile number with fixed +63 prefix |
| 03 | `Form / Password` | 2125:102 | Masked input with Show toggle |
| 04 | `Form / Dropdown` | 2125:147 | Pick one from a fixed list |
| 05 | `Form / Text area` | 2125:174 | Multi-line text |
| 06 | `Form / Search bar` | 2125:211 | Product and supplier search |
| 07 | `Form / Quantity stepper` | 2126:67 | Quantity; minus dimmed at 1 |
| 08 | `Form / Checkbox` | 2126:97 | One option on/off; Terms and Privacy consent |
| 09 | `Form / Radio card` | 2126:128 | Choose one of a few options |
| 10 | `Form / Code input` | 2126:185 | Six boxes for the email code, numeric keypad |
| 11 | `Form / File upload` | 2126:232 | Business permit upload (PDF, PNG or JPEG) |
| 12 | `Form / Error summary` | 2129:148 | Top-of-form list of errors after Submit; each line jumps to its field |

Field look by state:

| State | Border | Text |
|---|---|---|
| Default | 1 px `border/control` | placeholder #68665F |
| Focused | 2 px `action/primary` | |
| Filled | 1 px `border/control` | value `text/primary` |
| Disabled | 1 px #E4E1DD on #F0EEEB fill | all #A8A39C |
| Error | 2 px #C8243B | error line in #C8243B, 13 px, with error icon |

Validation timing (Form Controls page note): a field is checked when it loses focus and again on Submit. Typed values are kept, except passwords and codes. This matches SRS NFRS-027 (keep valid non-sensitive input).

### 7.3 System feedback (System Feedback page)

| Component | Node | Variants | Rule |
|---|---|---|---|
| `Feedback / Toast` | 2134:52 | Success, Info, Error | Bottom of screen, above the bottom bar. No action: goes away on its own. With action: stays until used or closed. |
| `Feedback / Page banner` | 2134:85 | Offline, Cannot load, Updated, Payment confirming | Full width under the top bar for a whole-screen condition. Offline and Cannot load keep what the user typed. Updated = data changed, showing latest. |
| `Feedback / Empty state` | 2134:151 | Cart, Orders, Search no results, Messages, Supplier products, Cannot load | Says what would appear here and gives the next action. Cannot load offers a retry. |
| `Feedback / Loading` | 2134:197 | Product list, Order list, Submitting | Skeletons show the shape of content. Actions that need the data stay disabled. Submitting disables the button. |

Field errors live in Form Controls. Confirmation dialogs reuse the modals on Other UI Components.

### 7.4 Navigation (App Bars & Navigation page)

| Component | Node | Variants |
|---|---|---|
| `Nav / Top bar` | 2133:176 | Main (logo + notifications bell with unread count), Main with search (Shop home), Sub page (back arrow, title, optional action) |
| `Nav / Bottom bar · Buyer` | 2133:376 | Active: Shop, Cart, Orders, Messages, Account |
| `Nav / Bottom bar · Supplier` | 2133:582 | Active: Orders, Products, Store, Messages, Account |
| `Nav / Order status tabs` | 2133:624 | Scrolls sideways; active tab has an orange underline |

### 7.5 Status labels (Status Labels page)

Chip groups by color meaning: waiting on someone, in progress, done or OK, stopped or needs action, inactive or closed.

| Component | Node | Values on the sheet |
|---|---|---|
| `Status / Order` | 2131:48 | Pending, Confirmed, Preparing, Out for Delivery, Delivered, Declined, Cancelled, Awaiting Payment, Awaiting Acceptance, Accepted, Ready for delivery, Ready for pickup, Awaiting buyer confirmation, Completed, Expired |
| `Status / Payment` | 2131:74 | Unpaid, Awaiting confirmation, Paid, Failed, Refund pending, Refunded, Refund failed, Payment failed |
| `Status / Problem report` | 2131:91 | Open, Answered, Settled, Declined, Submitted |
| `Status / Product` | 2131:108 | Active, Inactive, Out of stock, Flagged |
| `Status / Supplier account` | 2131:125 | Pending review, Approved, Rejected, Suspended |
| `Status / PayMongo account` | 2131:142 | Not started, Pending, Verified, Rejected |
| `Status / Coverage` | 2367:11016 | Delivers to you, Out of reach, Pickup only, Pending supplier confirmation |

The sheet holds more values than Release 1 uses. Use only the state names that the feature's US-AC and SRS rows name (SRS NFRS-024: same name for the same state everywhere). See section 11.

### 7.6 Other UI (Other UI Components page)

These are drawn frames, not Figma components: product card, order card, store card, badges (Neutral, Success, Warning, Error, Info), modals (Confirm Action, Add New Address), alerts. Treat them as layout references.

### 7.7 Patterns set on the High-Fidelity screens

| Pattern | Rule |
|---|---|
| Bottom sheet | Rises over the screen with a black 40% scrim. Top corners 24, padding top 24, grey handle 48 x 4 centered near the top, X close (24 x 24) top right. Content scrolls inside the sheet. |
| Action bar | Pinned to the bottom of the screen. Top corners 20, grey handle 48 x 4, padding top 16. |
| Product card | Price in `brand/orange` #FF6800. Under it a grey 12 px line: pin icon, city, " \| ", lead time in days ("0 days", "1 day", "2 days"). |
| Grouped lists | One group with a divider after every item; add rows are left-aligned "+ label". |
| Centered dialog | Used for confirmations. |

### 7.8 Icons

Material Symbols names are used (for example `person`, `home`, `arrow_back`, `close`, `search`, `shopping_cart`, `check`, `error`, `schedule`). The App Bars page says the Shop, Store, Orders and Products icons are placeholders to swap for Material Symbols `home`, `storefront`, `receipt_long`, `inventory_2`.

Decision 17 Nov 2026: all icons in the app are the outline style on every platform (iOS no longer uses filled SF Symbols), so one screen never mixes filled and outline icons. Figma v5 draws some icons filled (Account list: person, pin, lock, shield, document; notification type icons). The app keeps outline there; the Figma frames can be redrawn as outline when design chooses. Placeholders for photos use the camera outline; the upload box uses the upload arrow.

---

## 8. Navigation conventions

1. Main areas sit in the bottom bar (buyer and supplier sets in 7.4). Sub pages use `Nav / Top bar` Sub page with a back arrow and a title.
2. Primary functions must be reachable within three selections from the main screen (SRS NFRS-020; counting method in NFRS-021 is Pending Approval).
3. Bottom sheets close with X or by finishing their action. They do not change the screen under them.
4. Sign-in, registration, code and password screens have no bottom bar.
5. The full screen-to-screen map, routes and flow diagrams are in [navigation.md](navigation.md).

---

## 9. Accessibility

SRS NFR-SC-016 (NFRS-037 to NFRS-039) asks for documented checks on registration, search, cart, checkout and order status. Checks cover contrast, text resizing, control names, error messages, screen-reader labels and reading order, focus behavior and touch targets. WCAG 2.2 AA is the reference, without claiming full conformance. Test owner, devices and pass criteria are still Pending Definition and Approval in the SRS.

### 9.1 Contrast of the current colors

Ratios below are calculated from the token hex values with the WCAG formula. WCAG AA asks 4.5:1 for normal text and 3:1 for large text and control borders.

| Pair | Ratio | Normal text AA |
|---|---|---|
| White on primary button #2D0F07 | 17.75 | Pass |
| `text/primary` on white | 18.73 | Pass |
| `text/secondary` #6B665F on white | 5.69 | Pass |
| Placeholder #68665F on white | 5.75 | Pass |
| Error #C8243B on white | 5.57 | Pass |
| `text/link` #B84A00 on white | 5.23 | Pass |
| `action/primary` #C94D00 on white | 4.62 | Pass |
| Field border #8C877F on white | 3.57 | Pass for borders (3:1) |
| **`brand/orange` #FF6800 on white** | **2.90** | **Fails** (price text) |
| **`brand/orange` on #F1F1F1** | **2.57** | **Fails** |
| Disabled #ABA39C on #F0EEEB | 2.15 | Exempt (disabled) |

### 9.2 Rules for every screen

- Every field has a visible label above it, not only a placeholder.
- Every error says what to fix and sits under its field. The error is read by screen readers when it appears.
- Icon-only buttons (back, X, Show) have a spoken name.
- Reading order follows the visual order top to bottom.
- Do not use color alone to show state; status chips carry words.
- Support system text size changes without cutting off text.
- Touch targets: buttons are 42 high and icons 24. Check them against the target size the team picks for NFRS-038 (see section 11, item 12).

---

## 10. Loading, error, empty and disabled states

| State | Rule | Component | Source |
|---|---|---|---|
| Loading a list | Skeleton in the shape of the content. Actions that need the data are disabled. | `Feedback / Loading` Product list, Order list | System Feedback; NFRS-033 |
| Submitting | Button shows Disabled and a progress label (for example "Creating account…"). Cannot be pressed twice. | `Button` State=Disabled, `Feedback / Loading` Submitting | NFRS-030, NFRS-032 |
| Field error | Error line under the field, field border red, typed values kept except passwords and codes. | Form controls, State=Error | NFRS-022, NFRS-027 |
| Form error summary | At the top of a long form after Submit; each line jumps to its field. | `Form / Error summary` | NFRS-022 ("where specified") |
| No connection | Page banner "No internet connection. Nothing was sent." with Try again; typed input kept. | `Feedback / Page banner` Offline | NFRS-027, NFRS-033 |
| Cannot load | Page banner or full empty state with Retry. Never shown as an empty list, zero stock or zero count. | Page banner Cannot load; Empty state Cannot load | NFRS-034 |
| Stale data | Banner "This order changed. Showing the latest status." | Page banner Updated | NFRS-031 |
| Empty | Says what would appear and gives the next action. | `Feedback / Empty state` | NFRS-033 |
| Disabled | Disabled colors from 7.1 and 7.2. A disabled button must have a reason the user can see. | Button, form controls | |
| Success message | Toast for small confirmations; full screen for finished flows (for example "You are registered"). | `Feedback / Toast` | |
| Test labels | Test accounts, accelerated timers and simulated outcomes are labelled. A shown code reads "Simulated code (no email sent)". | none yet | NFRS-035, NFRS-036 |

---

## 11. Open items in the shared style (not decided)

| # | Item | What differs | Needs |
|---|---|---|---|
| 1 | Orange price contrast | `brand/orange` text on white is 2.90:1, below AA for normal text. Used for product card prices. | Team decides: keep for large/bold price only, or use #C94D00 for price text |
| 2 | Type sizes | Components use 14 and 22 px, which are not on the Type Scale (13, 16, 20, 25). | Add them to the scale or move to scale sizes |
| 3 | Stray font | One Inter Semi Bold 16 text appears on the registration screens. | Change to Roboto |
| 4 | Mobile number field | Component has a fixed +63 prefix and the error "Enter an 11-digit mobile number, like 0917 123 4567". SRS FRS-B-004 accepts 09XXXXXXXXX or +639XXXXXXXXX typed in full. | Decide prefix or free entry; align error text |
| 5 | Checkbox sample text | Sticker sample says "Terms … Privacy Notice". Screens now say "Terms and Conditions … Privacy Policy". | Update the sticker sample |
| 6 | Status chips beyond Release 1 | Payment refund values, PayMongo account, supplier Pending review / Rejected / Suspended, product Flagged, report Answered / Settled / Declined belong to later releases. | Mark them on the sheet or leave as reference |
| 7 | Order status names | Status / Order and Order status tabs still hold older names (Confirmed, Preparing, Out for Delivery, Delivered) next to newer ones. | Confirm the Release 1 list against US-AC and SRS |
| 8 | Messages tab | Both bottom bars show Messages. Messaging is Future Release (Not Scheduled) in SRS v7. | Hide in Release 1 or keep |
| 9 | Radio card example | Shows "Pay online with PayMongo". Release 1 is cash only. | Change the sample |
| 10 | Iconography colors | Icon page lists #4CAF50, #FF9800, #F44336, #2196F3, #9E9E9E, which are not Canvas tokens. | Use the status tokens instead |
| 11 | Old IDs in sticker notes | Notes cite F-07-3, FG-01, BR-SUP-06, BR-AUTH-03, UC-B-014, EC-015. These are older numbering. | Re-point to current BR/AC ids or remove |
| 12 | Touch target size | Buttons 42 high, icons 24. NFRS-038 asks for a touch target check but sets no size. | Team sets the size for the check |
| 13 | Dark theme | Not defined. | Confirm Light only for Release 1 |
| 14 | Simulated code label | No component yet for the "Simulated code (no email sent)" display. | Draw one |

---

# Part B. Component design specs

Each section covers one subcomponent, frontend only: pages, Figma frames, fields and buttons, navigation, interactions, the on-screen text of validation messages, and UI states. AC and SRS IDs are given only as references. Screens come from the High-Fidelity page. Acceptance criteria come from US-AC v8 (costing removed, 07.11.2026), the version SRS v7 was aligned to; the US-B-001 IDs are the same as in frozen v7.

## B0. Component list and numbering

All component design specs live in this one file, Part B. Numbers follow the order of the System Components list: B = Buyer module, S = Supplier module, first number = system component, second number = subcomponent. The SRS v7 subcomponent id is shown next to each so it can be traced.

### Buyer module

| No. | System component | Subcomponent | SRS id | Design spec |
|---|---|---|---|---|
| B1.1 | Login and Registration | Buyer Registration | FR-SC-B-001 | Section B1.1 (draft) |
| B1.2 | | Login and Email Code Verification | FR-SC-B-002 | Section B1.2, [spec](../specs/B1.2-login-and-email-code-verification/design-spec.md) |
| B1.3 | | Forgot and Reset Password | FR-SC-B-004 | Section B1.3, [spec](../specs/B1.3-forgot-and-reset-password/design-spec.md) |
| B1.4 | | Logout | FR-SC-B-005 | Section B1.4, [spec](../specs/B1.4-logout/design-spec.md) |
| B1.5 | | Profile Addresses and Password Changes | FR-SC-B-006 | Section B1.5, [spec](../specs/B1.5-profile-addresses-and-password-changes/design-spec.md) |
| B2.1 | Product Browsing | Product Search and Browsing | FR-SC-B-009 | Section B2.1, [spec](../specs/B2.1-product-search-and-browsing/design-spec.md) |
| B2.2 | | Product Filtering and Sorting | FR-SC-B-010 | Section B2.2, [spec](../specs/B2.2-product-filtering-and-sorting/design-spec.md) |
| B2.3 | | Supplier Store Browsing | FR-SC-B-011 | Section B2.3, [spec](../specs/B2.3-supplier-store-browsing/design-spec.md) |
| B3.1 | Product Selection | Product Details Price and Availability | FR-SC-B-013 | Section B3.1, [spec](../specs/B3.1-product-details-price-and-availability/design-spec.md) |
| B4.1 | Order Placement | Add Product and View Cart | FR-SC-B-015 | Section B4.1, [spec](../specs/B4.1-add-product-and-view-cart/design-spec.md) |
| B4.2 | | Quantity Removal and Fulfillment Choice | FR-SC-B-016 | Section B4.2, [spec](../specs/B4.2-quantity-removal-and-fulfillment-choice/design-spec.md) |
| B4.3 | | Delivery Information | FR-SC-B-017 | Section B4.3, [spec](../specs/B4.3-delivery-information/design-spec.md) |
| B4.4 | | Review Confirm and Place Orders | FR-SC-B-018 | Section B4.4, [spec](../specs/B4.4-review-confirm-and-place-orders/design-spec.md) |
| B4.5 | | Cash Payment | FR-SC-B-019 | Section B4.5, [spec](../specs/B4.5-cash-payment/design-spec.md) |
| B4.6 | | Order Confirmation | FR-SC-B-021 | Section B4.6, [spec](../specs/B4.6-order-confirmation/design-spec.md) |
| B5.1 | Order Management | Order and Payment Status | FR-SC-B-022 | Section B5.1, [spec](../specs/B5.1-order-and-payment-status/design-spec.md) |
| B5.2 | | Cancellation | FR-SC-B-023 | Section B5.2, [spec](../specs/B5.2-cancellation/design-spec.md) |
| B5.3 | | Receipt Confirmation and Automatic Completion | FR-SC-B-024 | Section B5.3, [spec](../specs/B5.3-receipt-confirmation-and-automatic-completion/design-spec.md) |
| B5.4 | | Fulfillment Updates and Exceptions | FR-SC-B-025 | Section B5.4, [spec](../specs/B5.4-fulfillment-updates-and-exceptions/design-spec.md) |
| B5.5 | | Order History | FR-SC-B-027 | Section B5.5, [spec](../specs/B5.5-order-history/design-spec.md) |
| B6.1 | Notification Management | Buyer Notifications | FR-SC-B-030 | Section B6.1, [spec](../specs/B6.1-buyer-notifications/design-spec.md) |
| B7.1 | Complaint and Returns | Problem Report Submission and Viewing | FR-SC-B-031 | Section B7.1, [spec](../specs/B7.1-problem-report-submission-and-viewing/design-spec.md) |

### Supplier module

| No. | System component | Subcomponent | SRS id | Design spec |
|---|---|---|---|---|
| S1.1 | Login and Registration | Supplier Registration | FR-SC-S-001 | Section S1.1, [spec](../specs/S1.1-supplier-registration/design-spec.md) |
| S1.2 | | Login and Email Code Verification | FR-SC-S-004 | Section S1.2, [spec](../specs/S1.2-login-and-email-code-verification/design-spec.md) |
| S1.3 | | Forgot and Reset Password | FR-SC-S-005 | Section S1.3, [spec](../specs/S1.3-forgot-and-reset-password/design-spec.md) |
| S1.4 | | Logout | FR-SC-S-006 | Section S1.4, [spec](../specs/S1.4-logout/design-spec.md) |
| S1.5 | | Profile and Password Changes | FR-SC-S-007 | Section S1.5, [spec](../specs/S1.5-profile-and-password-changes/design-spec.md) |
| S2.1 | Store Management | Store Setup and Publication | FR-SC-S-010 | Section S2.1, [spec](../specs/S2.1-store-setup-and-publication/design-spec.md) |
| S2.2 | | Cash Payment Settings | FR-SC-S-011 | Section S2.2, [spec](../specs/S2.2-cash-payment-settings/design-spec.md) |
| S3.1 | Delivery Management | Delivery Setting and Capacity | FR-SC-S-026 | Section S3.1, [spec](../specs/S3.1-delivery-setting-and-capacity/design-spec.md) |
| S4.1 | Product Management | Categories and Specification | FR-SC-S-015 | Section S4.1, [spec](../specs/S4.1-categories-and-specification/design-spec.md) |
| S4.2 | | Product Creation and Images | FR-SC-S-013 | Section S4.2, [spec](../specs/S4.2-product-creation-and-images/design-spec.md) |
| S4.3 | | Product Changes and Removal | FR-SC-S-014 | Section S4.3, [spec](../specs/S4.3-product-changes-and-removal/design-spec.md) |
| S4.4 | | Price Inventory and Availability | FR-SC-S-016 | Section S4.4, [spec](../specs/S4.4-price-inventory-and-availability/design-spec.md) |
| S5.1 | Order Management | Order Visibility | FR-SC-S-018 | Section S5.1, [spec](../specs/S5.1-order-visibility/design-spec.md) |
| S5.2 | | Acceptance and Decline | FR-SC-S-019 | Section S5.2, [spec](../specs/S5.2-acceptance-and-decline/design-spec.md) |
| S5.3 | | Cancellation Request | FR-SC-S-021 | Section S5.3, [spec](../specs/S5.3-cancellation-request/design-spec.md) |
| S5.4 | | Preparation and Ready Status | FR-SC-S-020 | Section S5.4, [spec](../specs/S5.4-preparation-and-ready-status/design-spec.md) |
| S5.5 | | Supplier Failure Records | FR-SC-S-022 | Section S5.5, [spec](../specs/S5.5-supplier-failure-records/design-spec.md) |
| S6.1 | Delivery Management | Dispatch Delivery and Privacy | FR-SC-S-027 | Section S6.1, [spec](../specs/S6.1-dispatch-delivery-and-privacy/design-spec.md) |
| S6.2 | | Failed Delivery and Redelivery | FR-SC-S-028 | Section S6.2, [spec](../specs/S6.2-failed-delivery-and-redelivery/design-spec.md) |
| S6.3 | | Cash Collection | FR-SC-S-029 | Section S6.3, [spec](../specs/S6.3-cash-collection/design-spec.md) |
| S6.4 | | Pickup Handover and Expiry | FR-SC-S-030 | Section S6.4, [spec](../specs/S6.4-pickup-handover-and-expiry/design-spec.md) |
| S7.1 | Order Management | Completed and Previous Orders | FR-SC-S-023 | Section S7.1, [spec](../specs/S7.1-completed-and-previous-orders/design-spec.md) |
| S7.2 | | Timer Testing | FR-SC-S-025 | Section S7.2, [spec](../specs/S7.2-timer-testing/design-spec.md) |
| S8.1 | Notification Management | Supplier Notifications | FR-SC-S-034 | Section S8.1, [spec](../specs/S8.1-supplier-notifications/design-spec.md) |
| S9.1 | Complaints and Returns | View Problem Reports | FR-SC-S-035 | Section S9.1, [spec](../specs/S9.1-view-a-problem-report/design-spec.md) |

Note: the System Components list has no printed numbers; the numbers above are its row order. Some system components appear twice in the supplier list (Delivery Management, Order Management); each appearance gets its own number so the list order is kept. Small name differences: "Add Product and View Cart" (list) vs "Add Products and View Cart" (SRS); "Categories and Specification" vs "Categories and Specifications"; "Cancellation Request" vs "Cancellation Requests"; "Completed and Previous Ordes" (typo in the list).

---

---

## B1. Login and Registration

### B1.1 Buyer Registration

| Item | Value |
|---|---|
| SRS | FR-B-001 · FR-SC-B-001 Buyer Registration · FRS-B-001 to FRS-B-008 · Release: 1st Sem (To Implement) |
| User story | US-B-001 Buyer Registration |
| Acceptance criteria | AC-B-001 to AC-B-009, AC-B-212, AC-B-214 (US-AC v8) |
| HTA | B1 Create a buyer account (B1.1 to B1.5) |
| Figma block | STORY US-B-001 (2522:15467) on High-Fidelity Design · (US-AC v5/v6) |
| Shared with | B1.2 Login and Email Code Verification (code screen SCR-C-02) |

#### 1. Pages and Figma frames

Link pattern: `https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=<id with - instead of :>`

| Screen | State | Frame | Node | ACs labelled in Figma |
|---|---|---|---|---|
| SCR-B-01 Buyer registration | Default | SCR-B-01 · Buyer registration · Default | [2513:13615](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13615) | AC-B-001, AC-B-006 |
| SCR-B-01 | Populated | SCR-B-01 · Buyer registration · Populated | [2513:13730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13730) | AC-B-002, AC-B-006 |
| SCR-B-01 | Field errors | SCR-B-01 · Buyer registration · Field errors | [2513:13638](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13638) | AC-B-004, AC-B-212, AC-B-006 |
| SCR-B-01 | Email already registered | SCR-B-01 · Buyer registration · Email already registered | [2513:13661](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13661) | AC-B-005, AC-B-006 |
| SCR-B-01 | Consent not ticked | SCR-B-01 · Buyer registration · Consent not ticked | [2513:13684](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13684) | AC-B-006 |
| SCR-B-01 | Passwords do not match | SCR-B-01 · Buyer registration · Passwords do not match | [2513:13707](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13707) | AC-B-007, AC-B-006 |
| SCR-B-01 | Under 18 | SCR-B-01 · Buyer registration · Under 18 | [2788:1130](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2788-1130) | AC-B-006 |
| SCR-B-01 | Submitting | SCR-B-01 · Buyer registration · Submitting | [2513:13753](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13753) | none |
| SCR-B-01 | Code sent | SCR-B-01 · Buyer registration · Code sent | [2513:13776](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13776) | AC-B-003, AC-B-006 |
| SCR-B-01 | Terms and Conditions sheet | SCR-B-01 · Buyer registration · Terms and Conditions sheet | [2871:7](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2871-7) | none (no AC exists for the sheet) |
| SCR-B-01 | Privacy Policy sheet | SCR-B-01 · Buyer registration · Privacy Policy sheet | [2871:75](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2871-75) | none (no AC exists for the sheet) |
| SCR-C-02 OTP verification | Default and its states | SCR-C-02 · OTP verification · Default | [2513:13294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13294) | Specified in B1.2 |
| SCR-B-24 Registration successful | Default | SCR-B-24 · Registration successful · Default | [2651:15252](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2651-15252) | AC-B-214, AC-B-011 |

Entry point: SCR-C-01 Sign in · Default ([2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139)), link "No account yet? Create one".

#### 2. Layout of SCR-B-01

Top to bottom, no bottom navigation bar:

1. Status bar.
2. `Nav / Top bar` Sub page: back arrow, title "Create a buyer account".
3. Heading "Create your account" (Roboto Medium 22) and sub line "Buy construction materials from local suppliers."
4. Six fields, then the consent checkbox, 16 apart.
5. Full-width primary button "Create account".
6. Line "Already have an account? **Sign in**" (Sign in is a link).

Body padding: top 24, sides 16, bottom 32. The whole body scrolls.

#### 3. Fields

| # | Label | Component | Placeholder | Error text on screen (Figma) | Ref |
|---|---|---|---|---|---|
| 1 | Full name | `Form / Text field` | Juan dela Cruz | "Enter your full name." | AC-B-004, FRS-B-003 |
| 2 | Email | `Form / Text field`, email keyboard | name@email.com | "Enter a valid email address, like name@email.com" · "This email already has an account. Sign in instead." | AC-B-004, AC-B-005 |
| 3 | Mobile number | `Form / Mobile number` (+63 prefix), number keypad | 000 000 0000 | "Enter a mobile number like +63 000 000 0000." | AC-B-004, AC-B-008 |
| 4 | Date of birth | `Form / Text field` | MM/DD/YYYY | "You must be 18 or older to register." | AC-B-006, FRS-B-002 |
| 5 | Password | `Form / Password`, Show toggle | Create a password | "This password does not meet the password rule: [set in the SRS]." | AC-B-212, FRS-B-005 |
| 6 | Confirm password | `Form / Password`, Show toggle | Type it again | "The passwords do not match. Type the same password again." | AC-B-007 |
| 7 | Consent | `Form / Checkbox`, unticked at start | "I agree to the **Terms and Conditions** and have read the **Privacy Policy**" | "Agree to the Terms and Conditions and Privacy Policy to continue" | AC-B-006, AC-B-009 |

All fields show a label above the field. Each error shows under its own field, with the error icon and a red border (Error state).

#### 4. Buttons and links

| Control | Type | Action |
|---|---|---|
| Back arrow | Top bar icon | Back to SCR-C-01 Sign in |
| "Terms and Conditions" (bold words in the checkbox line) | Inline link | Opens the Terms and Conditions bottom sheet |
| "Privacy Policy" (bold words in the checkbox line) | Inline link | Opens the Privacy Policy bottom sheet |
| Create account | `Button / Text Only` Primary, full width | Shows errors on the form, or goes to the Submitting state |
| Sign in | Text link | Goes to SCR-C-01 Sign in |
| X (on either sheet) | Icon button | Closes the sheet; form keeps its values |
| I agree (Terms sheet only) | Primary, full width | Closes the sheet (what it does to the checkbox is not decided, see gaps) |
| Start shopping (SCR-B-24) | Primary, full width | Goes to the catalog (SCR-B-02 Catalog and search) |

#### 5. Navigation

```
SCR-C-01 Sign in --"Create one"--> SCR-B-01 Buyer registration
SCR-B-01 --Create account (valid)--> Submitting --> Code sent
        --> SCR-C-02 OTP verification (B1.2) --correct code--> SCR-B-24 Registration successful
SCR-B-24 --Start shopping--> SCR-B-02 Catalog and search
SCR-B-01 --back arrow or "Sign in"--> SCR-C-01 Sign in
SCR-B-01 --Terms or Privacy link--> sheet over SCR-B-01 --X / I agree--> SCR-B-01
```

#### 6. Interactions

| When the user | The screen does | Ref |
|---|---|---|
| Taps a field | Field shows Focused state (2 px orange border); keyboard opens | Form Controls |
| Leaves a field | Field shows its error under it, or clears it | Form Controls note |
| Taps Create account | Every field with a problem shows its error at once; the screen stays on SCR-B-01 | AC-B-004 |
| Sees an error | What was typed stays in the fields | AC-B-004, NFRS-027 |
| Taps Show | Password text shows or hides | `Form / Password` |
| Taps "Terms and Conditions" or "Privacy Policy" | Bottom sheet rises with a black 40% scrim; the sheet content scrolls | Figma notes on 2871:3, 2871:71 |
| Taps X on a sheet, or I agree | Sheet closes; form is unchanged under it | Figma notes |
| Taps Create account with no errors | Button turns Disabled with "Creating account…" and cannot be tapped again | Submitting frame, NFRS-030 |
| Is in Testing Only mode | Code is shown on screen with the label "Simulated code (no email sent)" | AC-B-003, NFRS-036 |
| Taps Start shopping | Opens SCR-B-02 Catalog and search | AC-B-214 |

#### 7. Validation feedback

| Case | Where it shows | Text | AC / SRS |
|---|---|---|---|
| Required field empty | Under that field, names it | e.g. "Enter your full name." | AC-B-004 |
| Bad email | Under Email | "Enter a valid email address, like name@email.com" | AC-B-004 |
| Bad mobile number | Under Mobile number | "Enter a mobile number like +63 000 000 0000." | AC-B-004, AC-B-008 |
| Email already used | Under Email, with a way to sign in | "This email already has an account. Sign in instead." | AC-B-005, FRS-B-008 |
| Mobile already used | Under Mobile number, with a way to sign in | not drawn | AC-B-005, FRS-B-008 |
| Under 18 | Under Date of birth; cannot continue | "You must be 18 or older to register." | AC-B-006, FRS-B-002 |
| Consent not ticked | Under the checkbox | "Agree to the Terms and Conditions and Privacy Policy to continue" | AC-B-006, FRS-B-007 |
| Password breaks rule | Under Password, shows the rule | "This password does not meet the password rule: [set in the SRS]." | AC-B-212 |
| Passwords differ | Under Confirm password | "The passwords do not match. Type the same password again." | AC-B-007 |

The screen stays on SCR-B-01 in every case above.

#### 8. UI states

| State | Look | Frame |
|---|---|---|
| Default | Empty form; Create account enabled | 2513:13615 |
| Populated | All fields filled, box ticked | 2513:13730 |
| Field errors | Red borders and error lines; values kept | 2513:13638 |
| Email already registered | Error under Email | 2513:13661 |
| Consent not ticked | Checkbox in Error state | 2513:13684 |
| Passwords do not match | Confirm password in Error state | 2513:13707 |
| Under 18 | Date of birth in Error state | 2788:1130 |
| Submitting | Button Disabled, "Creating account…" | 2513:13753 |
| Code sent | Email notification shown over the form | 2513:13776 |
| Terms sheet / Privacy sheet | Bottom sheet over the form | 2871:7 / 2871:75 |
| Registration successful | Illustration, "You are registered", "Your account is ready. Start browsing construction materials from suppliers near you.", Start shopping | 2651:15252 |
| No connection | Use `Feedback / Page banner` Offline; keep typed values | not drawn for this screen (drawn on Sign in, 2513:13255) |

#### 9. Gaps for this feature (screens and on-screen text only)

| # | Gap | Ref | Suggested next step |
|---|---|---|---|
| 1 | Password error text still shows "[set in the SRS]". | AC-B-212, FRS-B-005 | Put the final rule wording in the error text |
| 2 | No Privacy Notice is drawn above the fields; the design only links it in the checkbox line. | FRS-B-002, AC-B-006 | Add a notice block above the fields, or confirm the link is enough |
| 3 | Mobile field shows a fixed +63 prefix and "000 000 0000"; the stories show 09… and +639… examples. | AC-B-008, FRS-B-004 | Decide the field look and the example text |
| 4 | No "Mobile number already in use" state is drawn. | AC-B-005 | Draw the state |
| 5 | No error text drawn for a full name with wrong characters or length. | FRS-B-003 | Write the text |
| 6 | Not written: whether "I agree" on the Terms sheet also ticks the box. | Figma note 2871:3 | Decide |
| 7 | Terms and Privacy sheet text is placeholder (lorem ipsum). | AC-B-009 | Wait for final text |
| 8 | No frame shows the "Simulated code (no email sent)" label; Code sent shows a phone email notification. | AC-B-003, NFRS-036 | Draw the simulated-code display |
| 9 | Date of birth entry look (typed MM/DD/YYYY or a date picker) not set. | Default frame | Decide |
| 10 | Not shown: whether password fields stay filled after an error. | Form Controls note | Decide and show in Field errors frame |
| 11 | Labels: Registration successful lists AC-B-011 beside AC-B-214; some layer names still say "for the mobile number". | Figma labels | Clean up |
| 12 | No "No connection" state drawn for registration. | NFRS-033 | Reuse the Sign in banner pattern (2513:13255) |

---

### B1.2 Login and Email Code Verification

| Item | Value |
|---|---|
| SRS | FR-SC-B-002 · FRS-B-009 to FRS-B-014 |
| User story | US-B-002 Buyer Login with OTP Verification |
| Acceptance criteria | AC-B-010 to AC-B-012, AC-B-014 to AC-B-016 (AC-B-013 suspended account is 2nd Semester) |
| Figma block | STORY US-B-002 [2522:15472](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15472); app launch STORY APP [2522:15768](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15768) |
| Shared with | S1.2 (same Sign in and code screens, Seller tab) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-C-09 Loading | App opens | [2513:25804](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25804) | Brand orange screen with the Canvas combination mark | none |
| SCR-C-09 Loading | Loading | [2513:25817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25817) | White screen, orange Canvas mark and spinner | none |
| SCR-C-01 Sign in | Default (Buyer tab) | [2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139) | Logo, "Welcome", Buyer / Seller switch, Email, Password, Remember me, Forgot password?, Sign in, "No account yet? Create one" | AC-B-010 |
| SCR-C-01 Sign in | Seller tab | [2634:15378](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2634-15378) | Same form; sub line "Manage your store, products and orders in one place." | AC-S-018 |
| SCR-C-01 Sign in | Wrong email or password | [2513:13166](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13166) | Both fields in Error; one message; password cleared | AC-B-012 |
| SCR-C-01 Sign in | Submitting | [2513:13199](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13199) | Button Disabled "Signing in…" | NFRS-030 |
| SCR-C-01 Sign in | No connection | [2513:13259](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13259) | Offline page banner; typed email kept | NFRS-033 |
| SCR-C-01 Sign in | Account suspended | [2513:13226](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13226) | Error under Email (2nd Semester, do not build in Release 1) | AC-B-013 |
| SCR-C-02 OTP verification | Default | [2513:13294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13294) | Top bar "Verify your email", six code boxes, Resend code, Verify (Disabled) | AC-B-011 |
| SCR-C-02 | Code entered | [2513:13310](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13310) | Six digits filled; Verify enabled | AC-B-011 |
| SCR-C-02 | Wrong code | [2513:13326](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13326) | Code input Error; boxes cleared | AC-B-014 |
| SCR-C-02 | Code expired | [2513:13342](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13342) | Code input Error; resend is the main action | AC-B-015 |
| SCR-C-02 | Cooling down | [2513:13358](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13358) | Resend replaced by countdown "Resend code in 0:42" | AC-B-016 |
| SCR-C-02 | Resend limit reached | [2513:13374](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13374) | Message under the boxes; Verify Disabled | AC-B-016 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Role switch | Segmented control (drawn, not a sticker component) | Buyer · Seller |
| Email | `Form / Text field` | Label "Email", placeholder "name@email.com" |
| Password | `Form / Password` | Label "Password", placeholder "Enter your password", Show |
| Remember me | `Form / Checkbox` | "Remember me" |
| Forgot password? | Text link | "Forgot password?" |
| Sign in | `Button / Text Only` Primary, full width | "Sign in" / "Signing in…" |
| Create one | Text link | "No account yet? Create one" |
| Code boxes | `Form / Code input` | Label "6-digit code", numeric keypad |
| Resend code | Text button | "Resend code" / "Resend code in 0:42" |
| Verify | Primary, full width | "Verify"; Disabled until six digits |
| Edit email | Text link | "Wrong email? Go back and edit it." |

#### 3. Navigation

```
App start: SCR-C-09 App opens -> SCR-C-09 Loading -> SCR-C-01 Sign in
SCR-C-01 --Sign in--> SCR-C-02 OTP verification --Verify--> Buyer home (SCR-B-02) or supplier Account status (SCR-S-13)
SCR-C-01 --Forgot password?--> SCR-C-03 (B1.3)
SCR-C-01 --Create one--> SCR-B-01 (B1.1) or SCR-S-01 (S1.1), by the selected tab
SCR-C-02 --back arrow / "Wrong email?"--> SCR-C-01 with the email kept
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Switches Buyer / Seller | Sub line changes; the form stays the same |
| Taps Sign in | Button Disabled with "Signing in…" until the answer comes back |
| Gets a wrong email or password | Both fields show Error; one message under Password; password field is cleared |
| Types a digit | Focus moves to the next box |
| Fills six digits | Verify becomes enabled |
| Gets a wrong code | Boxes clear; error under the boxes |
| Taps Resend code | Countdown replaces the link until it can be tapped again |
| Has no connection | Offline banner under the top; typed email stays; Try again resends |

#### 5. Messages on screen

| Case | Text |
|---|---|
| Wrong email or password | "Email or password is incorrect. Check both and try again." |
| Code info | "We sent a 6-digit code to your email. Check your inbox. It expires in 5 minutes." |
| Wrong code | "Code is incorrect" |
| Code expired | "Code expired, send a new one" |
| Resend wait | "Resend code in 0:42" (sample time) |
| Resend limit | "Too many codes requested. Wait a while, then request a new code." |
| No connection | "No internet connection. Nothing was sent." · "Try again" |
| Suspended (2nd Semester) | "This account is suspended. You can’t sign in right now. Contact Canvas support for help." |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The resend wait and limit states say the length is "still to be confirmed" in Figma notes; SRS now sets them (FRS-B-011). The Figma notes need updating. | FRS-B-011 |
| 2 | No "Simulated code (no email sent)" display is drawn for Testing Only mode. | FRS-B-013, NFRS-036 |
| 3 | The Buyer / Seller switch is not a sticker sheet component. | Sticker Sheet |
| 4 | Code expired state has no visible "time left" counter, unlike Forgot password Enter code. | AC-B-015 |
| 5 | Resend limit and Submitting states carry no AC label. | Figma labels |
| 6 | The suspended state is drawn but belongs to 2nd Semester. | AC-B-013 |

### B1.3 Forgot and Reset Password

| Item | Value |
|---|---|
| SRS | FR-SC-B-004 · FRS-B-017 to FRS-B-022 |
| User story | US-B-003 Forgot and Reset Password |
| Acceptance criteria | AC-B-018 to AC-B-027 |
| Figma block | STORY US-B-003 [2522:15477](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15477) |
| Shared with | S1.3 (same screens; AC-S-025 to AC-S-034) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-C-03 Forgot password | Default | [2513:13403](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13403) | Top bar "Forgot password", heading "Reset your password", Email, "Send code to email", "Back to sign in" | AC-B-018 |
| SCR-C-03 | Invalid email | [2513:13419](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13419) | Email in Error | AC-B-021 |
| SCR-C-03 | Code sent | [2513:13435](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13435) | Heading "Check your email", neutral message, button "Enter the code" | AC-B-020 |
| SCR-C-03 | Enter code | [2513:13457](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13457) | Six code boxes, "Time left: 4:12", Resend code, Verify (Disabled) | AC-B-025 |
| SCR-C-03 | Code entered | [2513:13473](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13473) | Six digits; Verify enabled | AC-B-026 |
| SCR-C-03 | Wrong code | [2513:13489](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13489) | Code input Error | AC-B-027 |
| SCR-C-04 Reset password | Default | [2513:13512](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13512) | Heading "Set a new password", note, New password, Confirm new password, "Save new password" | AC-B-019 |
| SCR-C-04 | Passwords do not match | [2513:13528](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13528) | Confirm field in Error | AC-B-023 |
| SCR-C-04 | Password breaks the rule | [2513:13544](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13544) | New password in Error | AC-B-024 |
| SCR-C-04 | Saving | [2513:13560](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13560) | Button Disabled "Saving…" | NFRS-030 |
| SCR-C-01 Sign in | Password changed | [2513:13576](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13576) | Sign in with success toast | AC-B-022 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Email | `Form / Text field` | "Email", placeholder "name@email.com" |
| Send code to email | Primary, full width | "Send code to email" |
| Back to sign in | Text link | "Back to sign in" |
| Enter the code | Primary, full width | "Enter the code" |
| Code boxes | `Form / Code input` | "6-digit code" |
| Resend code | Text button | "Resend code" |
| Verify | Primary, full width | "Verify" |
| New password | `Form / Password` | "New password", placeholder "Create a password", Show |
| Confirm new password | `Form / Password` | "Confirm new password", placeholder "Type it again" |
| Save new password | Primary, full width | "Save new password" / "Saving…" |

#### 3. Navigation

```
SCR-C-01 --Forgot password?--> SCR-C-03 Default --Send code--> Code sent --Enter the code--> Enter code
Enter code --Verify (correct)--> SCR-C-04 Reset password --Save--> SCR-C-01 Sign in with toast
SCR-C-03 --Back to sign in / back arrow--> SCR-C-01
Enter code --"Wrong email? Go back and edit it."--> SCR-C-03 with email kept
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Sends any valid email | Same "Check your email" message every time |
| Types an invalid email | Error under Email; stays on Default |
| Is on Enter code | "Time left" counts down |
| Types six digits | Verify enabled |
| Taps Save new password | Button Disabled "Saving…" |
| Saves successfully | Lands on Sign in; success toast at the bottom |

#### 5. Messages on screen

| Case | Text |
|---|---|
| Intro | "Enter the email you use for Canvas. We’ll send a 6-digit code to reset your password." |
| Invalid email | "Enter a valid email address, like name@email.com" |
| Code sent | "If this email has an account, a code was sent to it. Check your inbox. It expires in 5 minutes." |
| Wrong or expired code | "Code is incorrect or has expired. Try again or resend a code." |
| Reset note | "You’ll be signed out on other devices after saving." |
| Passwords differ | "Passwords don’t match" |
| Rule broken | "Your new password breaks the password rule. Nothing was saved." |
| Success toast | "Password changed. Sign in with your new password." |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The rule message does not say the rule. SRS now gives it (8 to 72 characters, a letter and a number). | FRS-B-021, AC-B-024 |
| 2 | Wording differs from registration: "Passwords don’t match" here, "The passwords do not match. Type the same password again." on SCR-B-01. | NFRS-024 |
| 3 | No cooldown or resend-limit state on Enter code (drawn only on SCR-C-02). | FRS-B-019 |
| 4 | Passwords do not match frame shows "Enter your password" as the confirm placeholder, not "Type it again". | Figma 2513:13528 |
| 5 | Saving state has no AC label. | Figma labels |

### B1.4 Logout

| Item | Value |
|---|---|
| SRS | FR-SC-B-005 · FRS-B-023, FRS-B-024 |
| User story | US-B-004 Buyer Logout |
| Acceptance criteria | AC-B-028 |
| Figma block | STORY US-B-004 [2522:15482](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15482) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-13 Account | Default (Sign out button) | [2513:21791](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21791) | Secondary button "Sign out" at the bottom of Account Settings | AC-B-028 |
| SCR-B-23 Account · Signed out | Signed out | [2513:22091](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22091) | Sign in screen, empty form | AC-B-028 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Sign out | `Button / Text Only` Secondary, full width | "Sign out" |

#### 3. Navigation

```
SCR-B-13 Account --Sign out--> SCR-C-01 Sign in (shown as SCR-B-23)
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps Sign out | Goes straight to Sign in; Back must not return to account screens |
| Lands on Sign in | Fields are empty; no account data stays on screen |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No confirm step is drawn before signing out. Confirm whether none is wanted. | Figma |
| 2 | No "Signing out…" state is drawn. | NFRS-030 |
| 3 | SCR-B-23 is a copy of SCR-C-01; build it as the same Sign in screen, not a new one. | Figma |

### B1.5 Profile Addresses and Password Changes

| Item | Value |
|---|---|
| SRS | FR-SC-B-006 |
| User story | US-B-005 Manage My Account and Data (profile, addresses and password parts only) |
| Acceptance criteria | AC-B-029, AC-B-032, AC-B-035 to AC-B-037 |
| Figma block | STORY US-B-005 [2522:15487](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15487) |
| Not in Release 1 | Download my data (AC-B-030) and Delete account (AC-B-031, AC-B-033, AC-B-034, AC-B-038) are Future Release in SRS v7. Their frames are listed in section 6. |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-13 Account | Default | [2513:21791](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21791) | Top bar "Account Settings"; rows: Manage my profile, Saved addresses, Change password, Privacy Policy, Terms and Conditions; Sign out; bottom bar (Account active) | AC-B-032 |
| SCR-B-13 | Edit profile | [2513:21896](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21896) | Full name, Mobile number, Email, helper text, Save profile, Cancel | AC-B-029 |
| SCR-B-13 | Email already used | [2688:169](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2688-169) | Email in Error | AC-B-037 |
| SCR-B-13 | Change password, wrong current password | [2513:21918](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21918) | Current password in Error; fields cleared | AC-B-035 |
| SCR-B-13 | Password breaks the rule | [2513:21955](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21955) | New password in Error | AC-B-035 |
| SCR-B-13 | Password changed | [2513:21936](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21936) | Success toast | AC-B-035 |
| SCR-B-15 Saved addresses | Empty | [2595:15294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15294) | "Add new" row, "Save your favorite places" | AC-B-032 |
| SCR-B-16 Find address | Default | [2595:15341](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15341) | Red pin and search bar, "Type to search for an address" | AC-B-032 |
| SCR-B-17 Find address | Results | [2595:15395](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15395) | List of matching addresses | AC-B-032 |
| SCR-B-18 Confirm address | Bottom sheet | [2595:15469](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15469) | "Are you sure this is the right address?" Back / Yes | AC-B-032 |
| SCR-B-19 Add to saved places | Default | [2596:15279](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15279) | Form with address prefilled | AC-B-032 |
| SCR-B-20 Add to saved places | Required field missing | [2596:15365](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15365) | Name, Contact name, Contact number in Error | AC-B-032 |
| SCR-B-21 Saved addresses | With entry | [2596:15483](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15483) | Entry with pin, name, address (ellipsis), trash; toast "Address saved." | AC-B-036 |
| SCR-B-22 Delete saved address | Confirm | [2596:15540](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15540) | "Are you sure you want to delete this saved address?" Go back / Yes | AC-B-032 |

#### 2. Fields and buttons

| Screen | Control | Component | Text on screen |
|---|---|---|---|
| Edit profile | Full name | `Form / Text field` | "Full name" |
| Edit profile | Mobile number | `Form / Mobile number` | "Mobile number", +63 |
| Edit profile | Email | `Form / Text field` | "Email", helper "A changed email needs a code sent to the new address first" |
| Edit profile | Save profile / Cancel | Primary / Secondary | "Save profile" · "Cancel" |
| Change password | Current password, New password, Confirm new password | `Form / Password` | placeholders "Create a password", "Type it again" |
| Add to saved places | Name | `Form / Text field` | placeholder "Home, Site office…" (required) |
| Add to saved places | Address | `Form / Text field` Filled | prefilled from Find address |
| Add to saved places | Address details | `Form / Text field` | "Floor, unit number" |
| Add to saved places | Delivery note | `Form / Text field` | "Note for delivery" |
| Add to saved places | Landmark (optional) | `Form / Text field` | "Nearby landmark" |
| Add to saved places | Contact name | `Form / Text field` | "Full name" (required) |
| Add to saved places | Contact number | `Form / Text field` | "+63 000 000 0000" (required) |
| Add to saved places | Save address / Cancel | Primary / Secondary | "Save address" · "Cancel" |
| Confirm address sheet | Back / Yes | Secondary / Primary | "Back" · "Yes" |
| Delete address dialog | Go back / Yes | Secondary / Primary | "Go back" · "Yes" |

#### 3. Navigation

```
Bottom bar Account -> SCR-B-13 Account Settings
  Manage my profile -> Edit profile --Save (email changed)--> SCR-C-02 OTP verification -> back to Account
  Change password -> Change password form --Save--> stays, toast
  Saved addresses -> SCR-B-15 --Add new--> SCR-B-16 Find address --type--> SCR-B-17 --tap result--> SCR-B-18 sheet --Yes--> SCR-B-19 --Save address--> SCR-B-21 with toast
  SCR-B-21 --trash--> SCR-B-22 dialog --Yes--> SCR-B-15/21 updated
  Privacy Policy / Terms and Conditions -> policy document
  Sign out -> B1.4
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Saves a profile with a changed email | Opens the code screen for the new email before saving |
| Saves a changed mobile number only | Saves without a code |
| Enters a wrong current password | Error under Current password; all password fields are cleared |
| Changes password successfully | Stays signed in; success toast |
| Types in Find address | Results list updates under the search bar |
| Taps a result | Confirm address sheet over a scrim |
| Saves with a required field empty | Errors "Required" under each missing field |
| Taps the trash icon | Centered confirm dialog |

#### 5. Messages on screen

| Case | Text |
|---|---|
| Email used | "This email is already used by another account. Use a different email." |
| Wrong current password | "That password is not right. Try again." |
| Rule broken | "Follow the password rule: [set in the SRS]. Your password was not saved." |
| Password changed | "Password changed. You stay signed in." |
| Required field | "Required" |
| Address saved | "Address saved." |
| Confirm address | "Are you sure this is the right address?" |
| Delete address | "Are you sure you want to delete this saved address?" |

#### 6. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Data file ready | [2513:21843](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21843) | AC-B-030 |
| Delete confirm | [2513:21973](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21973) | AC-B-034 |
| Delete blocked | [2513:22033](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22033) | AC-B-033 |
| Delete blocked · Refund on hold | [2688:239](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2688-239) | AC-B-038 |

#### 7. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Account Default still shows "Download my data" and "Delete account" rows. Hide them in Release 1 or mark them. | SRS Deferred scope |
| 2 | Password rule text "[set in the SRS]" still in the error. | FRS-B-005 |
| 3 | The Password changed frame still shows Current password in Error. | Figma 2513:21936 |
| 4 | Toast position: note says "at the top"; sticker rule says bottom, above the bottom bar. | System Feedback |
| 5 | No edit flow for an existing saved address is drawn (only add and delete). | AC-B-032 |
| 6 | Two states are both named "Account · Default" in Figma (2513:21787 and 2513:21839). | Figma names |
| 7 | Some Account frames show a "Messages" tab; Messaging is Future Release. | SRS Deferred scope |
| 8 | Find address screens have no loading, no-results or no-connection state. | NFRS-033 |

## B2. Product Browsing

### B2.1 Product Search and Browsing

| Item | Value |
|---|---|
| SRS | FR-SC-B-009 |
| User story | US-B-006 Search Products |
| Acceptance criteria | AC-B-039 to AC-B-046 |
| Figma block | STORY US-B-006 [2522:15492](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15492) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-02 Catalog and search | Default | [2513:13822](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13822) | Top bar with search ("Search products or suppliers"), notification count, category chips (All, Cement, Steel, Lumber, Tools, Electrical), sample ad banner, "Shop by category" tiles, "Top brands", product cards; bottom bar (Shop active) | AC-B-040 |
| SCR-B-02 | Search results | [2513:13968](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13968) | Results list from many suppliers | AC-B-039 |
| SCR-B-02 | Matched by spec value | [2690:15577](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2690-15577) | Line "1 product has “Grade 60” in its specifications"; card shows "Spec: Grade 60" | AC-B-044 |
| SCR-B-02 | Out of stock item | [2513:14172](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14172) | Card with "Out of stock" chip, still tappable | AC-B-040 |
| SCR-B-02 | No results | [2513:14237](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14237) | `Feedback / Empty state` Search no results, "Clear filters" | AC-B-041 |
| SCR-B-02 | Loading | [2513:14256](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14256) | `Feedback / Loading` Product list | AC-B-045 |
| SCR-B-02 | Skeleton loading | [2513:14274](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14274) | Skeleton rows | AC-B-045 |
| SCR-B-02 | No connection | [2513:14329](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14329) | Offline page banner and Cannot load empty state with Try again | AC-B-046 |
| SCR-B-02 | Coverage badges | [2513:14349](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14349) | "Deliver to" row with address and Change; badges Delivers to you, Out of reach (grey), Pickup only | AC-B-042 |
| SCR-B-02 | Address not set | [2513:14488](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14488) | Prompt "Set your delivery address" with "Set address"; no badges | AC-B-043 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Search | `Nav / Top bar` Main with search | "Search products or suppliers" |
| Category chips | Chip row (drawn) | All · Cement · Steel · Lumber · Tools · Electrical |
| Product card | Card (Other UI) | Name, price in `brand/orange` with "/ pack", grey line "City \| N days", supplier name, stock chip, coverage badge |
| Supplier name on card | Link | Opens the supplier store |
| Deliver to row | Row with Change link | "Deliver to" · address · "Change" |
| Set address | Primary | "Set address" |
| Clear filters | Secondary | "Clear filters" |
| Try again | Primary | "Try again" |

#### 3. Navigation

```
Bottom bar Shop -> SCR-B-02 Default
Search typed -> Search results (same screen)
Product card -> SCR-B-04 Product details (B3.1)
Supplier name -> SCR-B-03 Supplier store (B2.3)
Filter / Sort -> sheets (B2.2)
Set address / Change -> address picker (SCR-B-16 Find address flow)
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Types in search and submits | List shows matching products from all suppliers |
| Taps a chip | List narrows to that category; active chip highlighted |
| Waits for results | Skeleton rows, never a blank or empty list |
| Has no connection | Banner and Cannot load state; Try again reloads |
| Has no delivery address | Prompt replaces badges until an address is set |

#### 5. Messages on screen

| Case | Text |
|---|---|
| No results | "No results for “Cmnt”" · "Check the spelling or clear your filters." |
| No connection | "No internet connection." · "No connection" · "Check your connection and try again." |
| Address prompt | "Set your delivery address" |
| Spec match line | "1 product has “Grade 60” in its specifications" |
| Missing fee | "Delivery fee not set" |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Home sample ad still says "Try Project Costing" and "Compare supplier prices for your project list." Project Costing is removed. | Costing removed 07.11.2026 |
| 2 | "Delivery fee not set" appears on a card, but stores cannot publish without fees (memory of the 02.11 decision). Confirm whether this text stays. | Coverage badges frame |
| 3 | "Pending supplier confirmation" coverage chip is used in the frame; no AC names it. | Status / Coverage |
| 4 | Two loading states (Loading and Skeleton loading) look alike; keep one. | Figma |
| 5 | Out of stock item state has no AC label. | Figma labels |
| 6 | The orange price fails text contrast (2.90:1). | Part A 9.1 |

### B2.2 Product Filtering and Sorting

| Item | Value |
|---|---|
| SRS | FR-SC-B-010 |
| User story | US-B-007 Filter and Sort Products |
| Acceptance criteria | AC-B-047 to AC-B-050 |
| Figma block | STORY US-B-007 [2522:15497](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15497) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-02 | Filter sheet | [2513:14018](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14018) | Bottom sheet "Filters": left menu of sections, Price range, Shipping option, Brand, Shipped from, Category, delivery toggle; Reset (Secondary) and Apply (Primary) | AC-B-047 |
| SCR-B-02 | Filter sheet · expanded | [2619:15291](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2619-15291) | Same sheet with "Show more" opened ("Show less" to collapse) | AC-B-047 |
| SCR-B-02 | Sort sheet | [2513:14108](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14108) | Bottom sheet "Sort by": Relevance, Latest, Price: High to Low, Price: Low to High | AC-B-048 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Filter section menu | Side menu inside sheet | Active item orange with a line on its left |
| Price range | Two number fields (drawn) | "Price range" |
| Badge groups | Selectable chips | Brand, Shipped from values (samples) |
| Show more / Show less | Text button | "Show more" · "Show less" |
| Sheet buttons | Secondary + Primary, paired | Reset · Apply (labels as drawn) |
| Sort options | Radio list | Relevance · Latest · Price: High to Low · Price: Low to High |

#### 3. Navigation

```
SCR-B-02 --Filter icon--> Filter sheet --Apply--> SCR-B-02 filtered
SCR-B-02 --Sort--> Sort sheet --pick option--> SCR-B-02 sorted
Either sheet --X or scrim--> SCR-B-02 unchanged
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps a menu item in the filter sheet | Sheet scrolls to that section; item turns orange |
| Taps Show more | Group expands; label changes to Show less |
| Picks a sort option | Sheet closes; list reorders |
| Filters to nothing | No results empty state with Clear filters (B2.1) |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note: Price range, Shipping option, Brand and Shipped from were requested but are not in the business rules or ACs. Only Category and the delivery toggle are backed (AC-B-049, AC-B-050). | Figma note 2513:14014 |
| 2 | Sort labels differ from the note: "Latest" on screen vs "newest" in the note. | Figma 2513:14104 |
| 3 | Brand and Shipped from values are made-up samples. | Figma note |
| 4 | No state shows active filter count or chips on SCR-B-02 after Apply. | AC-B-047 |
| 5 | Sheet button labels were not read from the frame text; confirm "Reset" / "Apply" wording in Figma. | Figma |

### B2.3 Supplier Store Browsing

| Item | Value |
|---|---|
| SRS | FR-SC-B-011 |
| User story | US-B-008 View Supplier Store and Products |
| Acceptance criteria | AC-B-051 to AC-B-054, AC-B-063 |
| Figma block | STORY US-B-008 [2522:15502](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15502) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-03 Supplier store | Default | [2513:15393](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15393) | Top bar store name; banner; logo letter; city; rating; coverage badge; description; Address, Contact, Hours; "Business permit on file · Not verified by Canvas"; test label; Products list | AC-B-051, AC-B-063 |
| SCR-B-03 | Permit expired | [2698:81](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2698-81) | Line "Business permit expired" instead of "on file" | AC-B-063 |
| SCR-B-03 | No products yet | [2513:15478](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15478) | Empty state | AC-B-053 |
| SCR-B-03 | Store unavailable | [2513:15507](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15507) | Message and "Browse products" | AC-B-054 |
| SCR-B-03 | Loading | [2513:15536](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15536) | `Feedback / Loading` Product list | NFRS-033 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Back | `Nav / Top bar` Sub page | store name as title |
| Coverage badge | `Status / Coverage` | "Delivers to you" |
| Info rows | Label + value | Address · Contact · Hours |
| Permit line | Caption | "Business permit on file · Not verified by Canvas" |
| Test label | Caption | "Test prototype: suppliers are not verified by Canvas" |
| Product cards | Card | Same as B2.1 |
| Browse products | Primary | "Browse products" |

#### 3. Navigation

```
SCR-B-02 card supplier name -> SCR-B-03 --product card--> SCR-B-04 Product details
SCR-B-04 "View store ›" -> SCR-B-03
Store unavailable --Browse products--> SCR-B-02
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| No products | "No products yet" · "This store has not added products. Check back later." |
| Unavailable | "This store is unavailable" · "The supplier isn’t taking orders right now. Browse other suppliers instead." |
| Permit expired | "Business permit expired" |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Rating "4.0" shows on the store; reviews are Future Release. Hide in Release 1 or keep as placeholder. | SRS Deferred scope |
| 2 | No "cannot load" state for the store. | NFRS-033 |
| 3 | Store unavailable note mentions suspension (2nd Semester). | AC-B-054 |

## B3. Product Selection

### B3.1 Product Details Price and Availability

| Item | Value |
|---|---|
| SRS | FR-SC-B-013 |
| User stories | US-B-009 View Product Description, Specification and Images; US-B-011 View Product Availability (Figma blocks); US-B-010 and US-B-012 have no frames of their own |
| Acceptance criteria | AC-B-055, AC-B-056, AC-B-058 to AC-B-062 |
| Figma blocks | STORY US-B-009 [2522:15507](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15507), STORY US-B-011 [2522:15517](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15517) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 Product details | Default | [2513:15555](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15555) | Top bar "Product details"; photos; name; supplier card with "View store ›"; price "/ pack"; stock chip; "Item price set by the supplier"; coverage badge; delivery fee line; description; Quantity (packs) stepper; available count; Item subtotal; Add to cart; Specifications table | AC-B-055, AC-B-059 |
| SCR-B-04 | Out of stock | [2513:15885](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15885) | Stock chip "Out of stock"; stepper Disabled; Add to cart Disabled | AC-B-091 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| View store | Link | "View store ›" |
| Quantity | `Form / Quantity stepper` | "Quantity (packs)", "120 packs available" |
| Item subtotal | Row | "Item subtotal" · amount |
| Add to cart | Primary, full width | "Add to cart" |
| Specifications | Two-column list | Category, Item type, Cement type, Weight per bag, Sale unit, Available stock, Price per pack |

#### 3. Navigation

```
SCR-B-02 or SCR-B-03 product card -> SCR-B-04
SCR-B-04 --View store--> SCR-B-03
SCR-B-04 --Add to cart--> toast "Added to cart" / Cart (B4.1)
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps + or − | Quantity changes; Item subtotal updates; − dimmed at 1 |
| Opens an out-of-stock product | Stepper and Add to cart are Disabled |

#### 5. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Flag product | [2513:16016](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16016) | AC-B-057 (Future Release) |
| Flag received | [2513:16119](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16119) | AC-B-057 |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Out of stock frame is labelled AC-B-091 (a cart AC); no product-details AC is on it. | Figma label |
| 2 | Out of stock frame still shows "Wrong category or specification? Flag it" link; flagging is Future Release. | SRS Deferred scope |
| 3 | Flag frames show "Message supplier" and a Messages tab; Messaging is Future Release. | SRS Deferred scope |
| 4 | No loading or cannot-load state for product details. | NFRS-033 |
| 5 | Photo gallery behavior (swipe, count) is not drawn. | AC-B-055 |

## B4. Order Placement

### B4.1 Add Product and View Cart

| Item | Value |
|---|---|
| SRS | FR-SC-B-015 |
| User story | US-B-014 Add Product to Cart and View Cart |
| Acceptance criteria | AC-B-080 to AC-B-088, AC-B-090, AC-B-215 |
| Figma block | STORY US-B-014 [2522:15532](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15532) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 Product details | Added to cart | [2513:15747](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15747) | Success toast with shortcut to cart; cart count goes up | AC-B-082 |
| SCR-B-04 | Out of reach | [2513:15649](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15649) | Message "This store does not deliver to your address"; Add to cart Disabled; pickup offered | AC-B-087 |
| SCR-B-05 Cart | Default | [2513:16221](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16221) | Step bar (Catalog, Cart, Checkout); items grouped by supplier with Remove, Subtotal, "Add more items"; summary; action bar | AC-B-081, AC-B-059 |
| SCR-B-05 | Two suppliers | [2513:16279](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16279) | Two supplier groups, each with a subtotal | AC-B-086 |
| SCR-B-05 | Address changed | [2513:16342](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16342) | Notice "We checked your cart for your new address"; unreachable items marked Out of reach | AC-B-088 |
| SCR-B-05 | Item unavailable | [2513:16429](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16429) | Notice; item moved to "No longer available" | AC-B-084 |
| SCR-B-05 | Price changed | [2513:16492](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16492) | Notice "A price changed"; old and new price on the line | AC-B-085 |
| SCR-B-05 | Invalid quantity | [2747:41697](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2747-41697) | Message that quantity must be a whole number of 1 or more; last valid quantity kept | AC-B-213 |
| SCR-B-25 All carts | Default | [2671:19521](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19521) | "Deliver to" address; one card per supplier with lead time and subtotal; "View your cart" | AC-B-215 |
| SCR-B-25 | Cart menu | [2671:19836](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19836) | Bottom sheet: Add more items, Delete cart, Close | AC-B-215 |
| SCR-B-25 | Empty | [2671:19256](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19256) | "Still looking?" · "You haven’t added anything to your cart" · Browse button | AC-B-090 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Add to cart | Primary (B3.1) | "Add to cart" |
| Remove | Text button on each line | "Remove" |
| Add more items | Row "+ label", left-aligned | "Add more items" |
| Cart action bar | Total left, amount right, divider, full-width Primary | "Total (incl. fees)" · "Place order" (Disabled when nothing can be ordered) |
| View your cart | Button on each All carts card | "View your cart" |
| Cart three-dots | Icon button | opens the Cart menu sheet |

#### 3. Navigation

```
SCR-B-04 --Add to cart--> toast --shortcut--> SCR-B-05
Bottom bar Carts -> SCR-B-25 --View your cart--> SCR-B-05 --Place order--> SCR-B-06 (B4.3)
SCR-B-05 --Add more items--> SCR-B-02 --> SCR-B-04
SCR-B-25 three dots --Delete cart--> confirm (not drawn) ; --Add more items--> SCR-B-02
```
The cart screen has no bottom bar. One supplier group = one order later.

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Changes address | Cart is checked again; notice at top; affected lines marked |
| Sees a price change | Old and new price on the line; notice above the list |
| Taps Remove | Line leaves the cart; totals update |
| Types a wrong quantity | Quantity returns to the last valid number with a message |

#### 5. Messages on screen

| Case | Text |
|---|---|
| Out of reach | "This store does not deliver to your address" |
| Address changed | "We checked your cart for your new address" |
| Unavailable | "Some items are no longer available" · "They were moved below and won’t be included at checkout." |
| Price | "A price changed" · "Cement is now ₱360.00 / pack. Check your total before you continue." |
| Empty | "Still looking?" · "You haven’t added anything to your cart" |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Frame [2513:15093](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15093) "Cart from costing" (AC-B-089) still in the block; Project Costing is removed. | Costing removed |
| 2 | Cart button reads "Place order", same as the Checkout button (SCR-B-07). | Figma |
| 3 | Delete cart has no confirm dialog drawn. | AC-B-215 |
| 4 | No empty single-cart state (empty cart cannot reach SCR-B-05, AC-B-083 has no screen). | Figma |
| 5 | No loading or cannot-load state for carts. | NFRS-033 |
| 6 | Invalid quantity frame shows the message only in the note; confirm the on-screen text. | AC-B-213 |

### B4.2 Quantity Removal and Fulfillment Choice

| Item | Value |
|---|---|
| SRS | FR-SC-B-016 |
| User story | US-B-015 Set Quantity and Remove Product from Cart |
| Acceptance criteria | AC-B-091 to AC-B-095, AC-B-213 |
| Figma block | STORY US-B-015 [2522:15537](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15537) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 | Quantity above stock | [2513:15817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15817) | Stepper stops at available stock; message shows the maximum | AC-B-094, AC-B-091 |
| SCR-B-06 Delivery information | Over delivery limit | [2513:16614](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16614) | Notice "Cement is over the delivery limit" with two choices: switch that supplier to Pickup only, or reduce the quantity | AC-B-095 |
| SCR-B-04 | Out of stock | [2513:15885](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15885) | See B3.1 | AC-B-091 |
| SCR-B-05 | Invalid quantity, Remove | see B4.1 | | AC-B-213, AC-B-093 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Quantity | `Form / Quantity stepper` | "Quantity (packs)"; error "Only 120 packs available" style message |
| Pickup only choice | Radio card | one choice per supplier |
| Reduce quantity | Secondary | opens the cart |
| Remove | Text button | "Remove" |

#### 3. Navigation

```
SCR-B-06 Over delivery limit --Pickup only--> SCR-B-06 Default (pickup)
SCR-B-06 Over delivery limit --Reduce quantity--> SCR-B-05
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps + at the stock limit | Stepper does not go higher; message names the maximum |
| Chooses Pickup only | The whole supplier order switches to pickup; no delivery fee |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Fulfillment choice (Delivery / Pickup) is drawn on SCR-B-07 and SCR-B-06; no separate screen exists for this subcomponent. | Figma |
| 2 | Exact on-screen text for the stock-limit message was not read from the frame. | AC-B-094 |
| 3 | Over delivery limit frame cites AC-B-095 only; fulfillment choice per supplier is not labelled with an AC. | Figma labels |

### B4.3 Delivery Information

| Item | Value |
|---|---|
| SRS | FR-SC-B-017 |
| User story | US-B-016 Enter Delivery Information |
| Acceptance criteria | AC-B-096 to AC-B-101 |
| Figma block | STORY US-B-016 [2522:15542](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15542) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-06 Delivery information | Default | [2513:16570](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16570) | Step bar (Checkout active); "One address for all supplier orders."; Recipient (name and mobile from account); Delivery address; Lead time and ready-by per supplier | AC-B-096 |
| SCR-B-06 | Required field missing | [2513:16664](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16664) | Errors under street and number, and province | AC-B-097 |
| SCR-B-06 | Supplier out of reach | [2513:16709](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16709) | Notice "Supplier out of reach" with Remove items or Pickup only | AC-B-098 |
| SCR-B-06 | Multi-supplier cart | [2513:16762](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16762) | Each supplier shows its own lead time and ready-by date | AC-B-099 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Recipient | Read-only card | "Juan Dela Cruz · +63 917 123 4567" · "From your account. The supplier uses this to contact you." |
| Delivery address | Address card with saved-address picker; province and city from a fixed list | "Delivery address" |
| Lead time line | Text per supplier | "Lead time 2 days · ready by about Wed, Oct 14" |
| Continue | Primary in action bar | to Review and pay |

#### 3. Navigation

```
SCR-B-05 --Place order--> SCR-B-06 --Continue--> SCR-B-07 Review and pay (B4.4)
SCR-B-06 address row --> saved addresses / Find address (B1.5)
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| Intro | "One address for all supplier orders." |
| No slots | "Delivery is by lead time; there are no delivery slots. The ready-by date counts from when the supplier accepts" |
| Out of reach | "ABC Hardware Store does not deliver to this address. Remove its items or choose Pickup only." |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Checkout stays address-only: no recipient fields (decision of 03.11). Frame still shows a Recipient card; confirm it is read-only. | Decision 03.11 |
| 2 | Required-field error texts are in the frame but were not read here; copy them from Figma into the build. | AC-B-097 |
| 3 | No loading or connection state for this screen. | NFRS-033 |
| 4 | Supplier out of reach is marked "safety net only". | AC-B-098 |

### B4.4 Review Confirm and Place Orders

| Item | Value |
|---|---|
| SRS | FR-SC-B-018 |
| User story | US-B-017 Review, Confirm and Place Order |
| Acceptance criteria | AC-B-102 to AC-B-110, AC-B-114 to AC-B-117 |
| Figma block | STORY US-B-017 [2522:15547](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15547) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-07 Review and pay | Default | [2513:16816](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16816) | Delivery address with Edit; Delivery options (Delivery / Pickup); per-supplier lead time and ready-by; Payment method "Cash only · Cash on delivery"; order list with fees and totals; Place order | AC-B-102 |
| SCR-B-07 | Pickup unavailable | [2662:15247](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2662-15247) | One option grayed "Not offered for this cart" | AC-B-102 |
| SCR-B-07 | Pickup order | [2513:16899](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16899) | "Pickup · no delivery fee ₱0.00"; Pickup details; cash note | AC-B-113 |
| SCR-B-07 | Confirm dialog | [2513:17132](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17132) | "Place this order?" one order per supplier, all or none | AC-B-103 |
| SCR-B-07 | Price or stock changed | [2513:17221](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17221) | Notice with old and new amounts; tick to accept each change; total updated | AC-B-105, AC-B-115 |
| SCR-B-07 | Some items unavailable | [2513:17477](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17477) | "An item was removed" notice; totals updated | AC-B-104 (as drawn) |
| SCR-B-07 | Submitting | [2513:17309](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17309) | Button Disabled; "Placing your order. Please don’t close this screen." | AC-B-106 |
| SCR-B-07 | Connection lost | [2513:17391](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17391) | Notice that the order was not placed; cart and details kept | AC-B-117 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Edit address | Text link | "Edit" |
| Delivery / Pickup | `Form / Radio card` | "Delivery · Supplier delivers to your address" · "Pickup · Collect from the supplier" |
| Accept price change | Checkbox per changed line | tick to accept |
| Place order | Primary, full width, in action bar | "Place order" |
| Confirm dialog | Secondary + Primary | cancel and confirm (labels as drawn) |

#### 3. Navigation

```
SCR-B-06 --Continue--> SCR-B-07 --Place order--> Confirm dialog --confirm--> SCR-B-09 Order confirmation (B4.6)
SCR-B-07 --Edit--> SCR-B-06
Price changed: SCR-B-07 stays; buyer ticks, reviews, places again
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps Place order | Confirm dialog opens over a scrim |
| Confirms | Button Disabled with the wait message; double tap does nothing |
| Meets a price change | Nothing is placed; changes shown; must tick each changed price |
| Loses connection | Stays here with cart and details kept; can try again |

#### 5. Messages on screen

| Case | Text |
|---|---|
| Confirm | "Place this order?" · "This creates one order for each supplier. All of them go through, or none do." · "You pay in cash when the order arrives." |
| Changed | "A price and a delivery fee changed" |
| Removed | "An item was removed" · "Steel Bar Grade 40 is no longer available. It was removed from this order." |
| Submitting | "Placing your order. Please don’t close this screen." |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Default frame is labelled AC-B-132, an online payment AC. | Figma label |
| 2 | Connection lost frame has no visible error text beyond the delivery line in the dump; confirm the message. | AC-B-117 |
| 3 | Pickup order note says 7 days to collect (SRS and US-AC agree). | AC-B-113 |
| 4 | Dialog button labels not read. | Figma |

### B4.5 Cash Payment

| Item | Value |
|---|---|
| SRS | FR-SC-B-019 |
| User story | US-B-018 Payment Process (no frames of its own) |
| Acceptance criteria | AC-B-112, AC-B-113, AC-B-119, AC-B-122, AC-B-137 |
| Figma block | STORY US-B-018 [2522:15552](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15552) has no states; cash screens live in B4.4 and B4.6 |

#### 1. Screens

| Screen | Where | Frame | Cash content |
|---|---|---|---|
| SCR-B-07 Default | B4.4 | [2513:16816](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16816) | "Payment method" · "Cash only" · "Cash on delivery"; "Prepare the exact cash amount" per supplier |
| SCR-B-07 Pickup order | B4.4 | [2513:16899](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16899) | "Cash on pickup" · "Pay at the store before you collect." · "Prepare the exact cash: ₱8,800.00." |
| SCR-B-09 Order confirmation | B4.6 | [2513:17817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17817) | Payment row; cash orders Unpaid |
| SCR-B-11 Order details | B5.1 | see B5.1 | "You pay in cash when the order arrives." |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No payment selection control: payment is fixed text "Cash only". Fine for Release 1. | SRS FR-SC-B-019 |
| 2 | Online payment (FR-SC-B-020) and its AC-B-111, AC-B-118, AC-B-120 to AC-B-140 are Live Payment (Schedule Pending); no frames needed. | SRS v7 |
| 3 | The Figma Payment status component values (Paid, Failed, Refund…) are not used in Release 1. | Part A 11 |

### B4.6 Order Confirmation

| Item | Value |
|---|---|
| SRS | FR-SC-B-021 |
| User story | US-B-019 Receive Order Confirmation |
| Acceptance criteria | AC-B-141 to AC-B-143 (labels also show AC-B-140, AC-B-112, AC-B-116) |
| Figma block | STORY US-B-019 [2522:15557](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15557) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-09 Order confirmation | Default | [2513:17817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17817) | "Thank you, your order was placed" · "Pay in cash when it arrives. The seller will confirm it soon."; one card per supplier (order number, items, delivery fee, supplier total); Payment | AC-B-143 |
| SCR-B-09 | None created | [2513:17987](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17987) | "Your orders were not placed" · "None of your orders were created. Your cart is unchanged and nothing was charged." | AC-B-141 |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Order cards | "Order CN-10241" etc. (sample numbers) |
| Buttons | Not read from the frame. Add: view orders, continue shopping (to be confirmed). |

#### 3. Navigation

```
SCR-B-07 --Place order--> SCR-B-09 Default --> SCR-B-10 Orders list / SCR-B-02
SCR-B-09 None created --> SCR-B-05 Cart
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Screen says "This is an order summary, not an official receipt" only in the note, not on screen. | Figma note |
| 2 | Buttons under the summary were not read; confirm them. | Figma |
| 3 | None created frame says "Something went wrong"; no retry action named. | AC-B-141 |

## B5. Order Management

### B5.1 Order and Payment Status

| Item | Value |
|---|---|
| SRS | FR-SC-B-022 |
| User story | US-B-020 View Order Status |
| Acceptance criteria | AC-B-144 to AC-B-150 |
| Figma block | STORY US-B-020 [2522:15562](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15562) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-10 Orders | Default | [2513:18024](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18024) | Order status tabs; one card per supplier order: supplier, "Order CN-… · date", Total, Payment | AC-B-145 |
| SCR-B-11 Order details | Out for delivery | [2725:10311](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2725-10311) | Banner "Out for delivery" with time it left; order number; status tracker (Awaiting Acceptance, Accepted, Ready for delivery, Awaiting buyer confirmation, Completed); Items; Delivery fee; Supplier; Delivery information | AC-B-150, AC-B-149 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Status tabs | `Nav / Order status tabs` | All · Pending · Confirmed · Preparing · Out for Delivery · Delivered · Cancelled · Declined (sticker text; see gaps) |
| Order card | Card | tap opens Order details |
| Status chip | `Status / Order` | current status name |
| Tracker | Vertical or horizontal steps | steps listed above |

#### 3. Navigation

```
Bottom bar Orders -> SCR-B-10 --order card--> SCR-B-11 Order details
SCR-C-05 notice -> SCR-B-11
SCR-B-09 -> SCR-B-10
```

#### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps a tab | List filters to that status |
| Opens an order | Tracker shows where it is; next valid actions appear (B5.2, B5.3, B7.1) |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Tabs on the sticker sheet use old status names (Confirmed, Preparing, Delivered). The tracker on SCR-B-11 uses Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. Pick one list. | NFRS-024 |
| 2 | Orders list frame shows payment but the status chip text was not read. | Figma |
| 3 | No buyer view of "Ready for pickup" order list state besides [2513:20730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20730). | AC-B-173 |
| 4 | Orders list states Empty, Loading, Cannot load are under B5.5. | Figma |

### B5.2 Cancellation

| Item | Value |
|---|---|
| SRS | FR-SC-B-023 |
| User story | US-B-021 Cancel a Pending Order |
| Acceptance criteria | AC-B-151 to AC-B-158 (frames label AC-B-153 to AC-B-157) |
| Figma block | STORY US-B-021 [2522:15567](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15567) |

#### 1. Screens and states (all on SCR-B-11 Order details)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cancel dialog | [2513:18617](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18617) | Dialog with optional reason; cancels only on confirm | AC-B-153 |
| Ask to cancel | [2513:18813](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18813) | Banner "The supplier accepted this order"; "Ask to cancel" available until Ready; ready-by line | AC-B-155 |
| Cancel request sent | [2513:18902](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18902) | "Cancel request sent · Waiting for ABC Hardware Store"; ready-by paused | AC-B-155 |
| Cancel request declined | [2513:18993](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18993) | "The supplier declined your cancel request"; ready-by resumed | AC-B-157 |
| Cancelled after request (cash) | [2513:19164](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19164) | "Cancelled: you asked to cancel"; nothing to refund | AC-B-156 |
| Cancelled at the same moment | [2513:19719](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19719) | "Accepted at the same moment" | AC-B-154 |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Cancel order (while Awaiting Acceptance) | "Cancel order" button; opens dialog |
| Reason | optional text field in dialog |
| Ask to cancel (after acceptance) | button replaces Cancel; once per order |
| View status | banner with deadline text |

#### 3. Navigation

```
SCR-B-11 --Cancel order--> dialog --confirm--> SCR-B-11 Cancelled
SCR-B-11 --Ask to cancel--> SCR-B-11 Cancel request sent --> Declined or Cancelled
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| Accepted | "The supplier accepted this order" · "You can ask the supplier to cancel until it is Ready for delivery. You can ask only once per order." |
| Request sent | "Cancel request sent" · "Waiting for ABC Hardware Store." |
| Declined | "The supplier declined your cancel request" · "Your order continues and the ready-by deadline resumes." |
| Cancelled | "Cancelled: you asked to cancel" · "You pay cash, so there is nothing to refund." |
| Same moment | "Accepted at the same moment" · "You cancelled while the supplier accepted. The first valid action stood, so this order is Accepted." |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Cancel dialog button labels and the reason field wording were not read. | Figma |
| 2 | Once Ready, no cancel control must show; no frame shows that state. | AC-B-155 |
| 3 | The "Cancelled" chip look for a request-cancel vs a direct cancel is the same frame family. | NFRS-026 |

### B5.3 Receipt Confirmation and Automatic Completion

| Item | Value |
|---|---|
| SRS | FR-SC-B-024 |
| User story | US-B-022 Confirm Receipt of Delivered Order |
| Acceptance criteria | AC-B-159 to AC-B-162 |
| Figma block | STORY US-B-022 [2522:15572](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15572) |

#### 1. Screens and states (all on SCR-B-11)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Delivered | [2513:19810](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19810) | "Your order was delivered" · "Please confirm that you received it." Question card with confirm button and "Report a problem" | AC-B-159 |
| Awaiting buyer confirmation (report submitted) | [2513:19904](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19904) | "Problem report recorded"; completion date shown; "Report RP-20318 · Submitted" with "View report" | AC-B-161 |
| Completed after report | [2513:20004](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20004) | "Order Completed"; report stays Submitted | AC-B-162 |
| Completed | [2513:20467](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20467) | "You confirmed that you received this order on Oct 15. You can report a problem until Oct 21 (7 days) or Dec 13…" | AC-B-160 |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Confirm receipt | Primary in the question card (label not read; confirm) |
| Report a problem | Link or Secondary button (opens B7.1 form) |
| View report | Link |

#### 3. Navigation

```
SCR-B-11 Delivered --confirm--> SCR-B-11 Completed
SCR-B-11 --Report a problem--> SCR-C-08 (B7.1) --Submit--> SCR-B-11 Awaiting buyer confirmation
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| Delivered | "Did you receive your order?" · "ABC Hardware Store marked it Delivered on Oct 14, 3:10 PM. Confirm that you received it, or report a problem." |
| Report recorded | "Problem report recorded" · "This order now completes automatically on Oct 21, 3:10 PM (7 days after delivery) unless you confirm earlier." |
| Completed | "Order Completed" |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note still says "completes after 72 hours" next to 7 days. Decision 17 Nov 2026: the app keeps the frozen rule, 7 days (168 hours) after a Submitted report (BR-101); nothing changes in the app. Figma text edited 17 Nov 2026 (72 hours changed to 7 days on 2513:19808, 2513:19816, 2513:20465, 2513:18717, 2513:19902 and the matching copies 2517:14689, 2517:14697, 2517:14784); the 72-hour redelivery and pickup texts are other rules and were not touched. Dates on screen are samples. | AC-B-161 |
| 2 | Delivered question card: confirm button label not read. | Figma |
| 3 | Completed text cuts at "or Dec 13"; check the full wording. | Figma |

### B5.4 Fulfillment Updates and Exceptions

| Item | Value |
|---|---|
| SRS | FR-SC-B-025 (FR-SC-B-026 Replacement and Refund is Future Build) |
| User story | US-B-023 Receive Order Updates |
| Acceptance criteria | AC-B-163, AC-B-164, AC-B-173 (replacement offer AC-B-166 is later) |
| Figma block | STORY US-B-023 [2522:15577](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15577) |

#### 1. Screens and states (SCR-B-11 unless noted)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cancelled, no answer in 24 hours | [2513:19244](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19244) | "Cancelled: no answer within 24 hours" | AC-B-164 |
| Declined | [2513:19411](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19411) | "Declined by the supplier" · "Reason: …" | none |
| Pickup not collected | [2513:20730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20730) | "Cancelled: not collected" · collect-by date | AC-B-173 |
| Order cancelled notice (SCR-C-05) | [2513:21266](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21266) | Notification row for the cancellation | AC-B-174 |

#### 2. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Replacement offer | [2513:20635](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20635) | AC-B-166 |

#### 3. Navigation

```
SCR-C-05 notice --tap--> SCR-B-11 (current status shown)
Declined or Cancelled --Browse--> SCR-B-02
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| No answer | "Cancelled: no answer within 24 hours" · "ABC Hardware Store did not accept or decline within 24 hours, so this order is cancelled." |
| Declined | "Declined by the supplier" · "Reason: not enough stock for the steel bars right now." |
| Not collected | "Cancelled: not collected" |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Declined frame has no AC label. | Figma |
| 2 | Failed delivery and "Ready for pickup" buyer states are not drawn on their own. | AC-B-163 |
| 3 | Declined frame still sits near the replacement offer flow (Release 2). | SRS v7 |

### B5.5 Order History

| Item | Value |
|---|---|
| SRS | FR-SC-B-027 |
| User story | US-B-024 View Order History and Previous Order Details |
| Acceptance criteria | AC-B-176 to AC-B-178 |
| Figma block | STORY US-B-024 [2522:15582](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15582) |

#### 1. Screens and states (SCR-B-10 Orders)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Empty tab | [2513:18116](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18116) | `Feedback / Empty state` Orders: "No orders yet" · "Orders you place will show here." with Browse products | AC-B-178 |
| Loading | [2513:18130](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18130) | Grey blocks in place of cards | none |
| Cannot load | [2513:18144](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18144) | Error with Try again; no order lost | none |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Browse products | Primary in empty state |
| Try again | Primary in cannot-load state |
| Order cards and tabs | as B5.1 |

#### 3. Navigation

```
SCR-B-10 --card--> SCR-B-11 ; Empty --Browse products--> SCR-B-02
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Loading and Cannot load frames have no AC label. | NFRS-033 |
| 2 | Default Orders list with several statuses is on B5.1; no state shows an old completed order beyond the card. | AC-B-176 |
| 3 | "Previous order details" for old orders reuse SCR-B-11. | AC-B-177 |

## B6. Notification Management

### B6.1 Buyer Notifications

| Item | Value |
|---|---|
| SRS | FR-SC-B-030 |
| User story | US-B-030 View Notifications (US-B-029 new message notices are Future Release) |
| Acceptance criteria | AC-B-174, AC-B-175, AC-B-197 to AC-B-200 |
| Figma block | STORY US-B-030 [2522:15612](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15612) |

#### 1. Screens and states (SCR-C-05 Notifications)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:21197](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21197) | Top bar; "Newest first"; "Mark all as read"; rows with type icon, summary, time, unread dot; top row is a pickup reminder | AC-B-197, AC-B-175 |
| Empty | [2513:21404](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21404) | "No notifications yet" · "Updates about your orders will show here." | AC-B-199 |
| Item no longer exists | [2513:21420](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21420) | "This item is gone" · "The order or conversation this notification is about is no longer available." | AC-B-198 |
| Notice older than status | [2513:21436](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21436) | Order details with note "The notification said this order was accepted. It is now being prepared, so the latest status is shown." | none |
| Order cancelled | [2513:21266](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21266) | Row "Order CN-10241 was cancelled: …" | AC-B-174 |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Mark all as read | Text button |
| Notice row | Tap opens the order |
| Bell | `Nav / Top bar` Main, with unread count |

#### 3. Navigation

```
Top bar bell -> SCR-C-05 --row--> SCR-B-11 Order details
Item no longer exists --> back to SCR-C-05
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Sample rows include "Payment received for orders…". Release 1 is cash; reword. | SRS cash only |
| 2 | "Notice older than status" says "being prepared"; Release 1 status names differ. | NFRS-024 |
| 3 | Frame mentions "conversation"; messaging is Future Release. | SRS v7 |
| 4 | No loading or cannot-load state for notifications. | NFRS-033 |

## B7. Complaint and Returns

### B7.1 Problem Report Submission and Viewing

| Item | Value |
|---|---|
| SRS | FR-SC-B-031 (FR-SC-B-032 Resolution and Returns is Future Build) |
| User story | US-B-031 Report a Problem with a Delivered Order |
| Acceptance criteria | AC-B-201, AC-B-202, AC-B-204 to AC-B-207, AC-B-210 |
| Figma block | STORY US-B-031 [2522:15617](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15617) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-11 | Report a problem form entry | [2513:18711](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18711) | Order details with "Report a problem" | AC-B-202 |
| SCR-C-08 Report a problem | Default | [2513:21019](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21019) | "Tell us what went wrong"; Order and item; notice "Change of mind is not covered"; reason, description, photos; Preferred outcome (request) | AC-B-201 |
| SCR-C-08 | Order not received | [2728:272](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2728-272) | Same form; note "Your order still completes on its own" | AC-B-210 |
| SCR-C-08 | Required field missing | [2513:21056](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21056) | Errors under category and description | none |
| SCR-C-08 | Submitted | [2513:21094](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21094) | "We recorded your report" · "Report RP-20318"; status Submitted; "In the first build, reports are recorded only." | AC-B-206 |
| SCR-C-08 | Window closed | [2513:21122](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21122) | "Reporting window closed" and Canvas team contact placeholder | AC-B-205 |
| SCR-C-08 | Report statuses | [2513:21141](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21141) | "Your reports" list, each Submitted | AC-B-207 |
| SCR-B-11 | Problem report open | [2513:20281](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20281) | "Report RP-20318 · Submitted" with "View report" | AC-B-204 |
| SCR-B-11 | Delivered over 60 days ago | [2513:20103](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20103) | Report a problem not offered | AC-B-205 |

#### 2. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Report answered | [2513:20374](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20374) | AC-B-203 |

#### 3. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Order and item | Read-only card | item name, quantity, order number |
| Reason | `Form / Dropdown` | category list (values not read) |
| Description | `Form / Text area` | description |
| Photos | `Form / File upload` | photos |
| Preferred outcome | `Form / Radio card` | Replace · Refund (a request only) |
| Submit | Primary | send report (label not read) |

#### 4. Navigation

```
SCR-B-11 --Report a problem--> SCR-C-08 --Submit--> SCR-C-08 Submitted --> SCR-B-11
SCR-B-11 --View report--> report view ; Account/Orders -> "Your reports" list
```

#### 5. Messages on screen

| Case | Text |
|---|---|
| Not covered | "Change of mind is not covered" · "Report a problem only if the item is wrong, missing or damaged (within 7 days of delivery) or has a defect (within 60 days)…" |
| Submitted | "We recorded your report" · "Your report is recorded with status Submitted." · "In the first build, reports are recorded only." |
| Closed | "Reporting window closed" · "For complaints, contact the Canvas team: [contact to be set, U-04]." |

#### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Contact for complaints is still a placeholder "[contact to be set, U-04]". | Figma |
| 2 | Preferred outcome Replace / Refund is shown but replacement and refund are Release 2. | SRS v7 |
| 3 | Dropdown values, Submit label and required-field error text not read. | Figma |
| 4 | Several frames mention "You can also message the supplier" and "Message supplier"; messaging is Future Release. | SRS v7 |
| 5 | Window text differs from older notes (7 days vs 60 days). Check final wording. | AC-B-205 |


---

## S1. Login and Registration (Supplier)

### S1.1 Supplier Registration

| Item | Value |
|---|---|
| SRS | FR-SC-S-001 (FR-SC-S-002 OCR and FR-SC-S-003 Admin decisions are 2nd Semester) |
| User story | US-S-001 Supplier Registration |
| Acceptance criteria | AC-S-001 to AC-S-008, AC-S-013 to AC-S-017, AC-S-158 to AC-S-160 |
| Figma block | STORY US-S-001 [2522:15625](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15625) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-01 Supplier registration | Default | [2513:22134](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22134) | "Tell us about your business"; business email, date of birth, password, store name, mobile number; permit upload with expiry date; supplier terms agreement; Submit application | AC-S-001, AC-S-013, AC-S-014 |
| SCR-S-01 | Field errors | [2513:22159](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22159) | Email and mobile already used, store name taken, past expiry date | AC-S-005, AC-S-016 |
| SCR-S-01 | Password errors | [2747:41575](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2747-41575) | Password rule error and passwords do not match | AC-S-159, AC-S-158 |
| SCR-S-01 | Terms not ticked | [2513:22185](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22185) | "Please tick the agreement to continue" | AC-S-006 |
| SCR-S-01 | Wrong file type | [2513:22214](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22214) | Message under the upload asks for an accepted type | none |
| SCR-S-01 | Upload in progress | [2513:22239](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22239) | Progress shows; Submit stays off until done | AC-S-007 |
| SCR-S-01 | Submitting | [2513:22264](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22264) | Button Disabled "Submitting application" | AC-S-004 |
| SCR-S-01 | Under 18 | [2788:1218](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2788-1218) | Error under Date of birth | AC-S-006 |
| SCR-S-01 | Code sent | [2729:5315](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2729-5315) | Email notification with the code (simulated in prototype) | AC-S-017 |
| SCR-S-01 | Supplier Terms and Conditions sheet | [2874:12391](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2874-12391) | Bottom sheet with I agree | none |
| SCR-S-01 | Privacy Policy sheet | [2874:12442](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2874-12442) | Bottom sheet, X only | none |
| SCR-C-02 OTP verification | shared | see B1.2 | same screen | AC-S-019 |
| SCR-S-13 Registration successful | Default | [2652:15848](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2652-15848) | "You are registered" · "Your seller account is ready. Set up your store so buyers can find your products." · "Status: Active (auto-approved)" | AC-S-160 |

Frames drawn for 2nd Semester (do not build in Release 1): SCR-S-02 Account status · Rejected [2513:22355](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22355) (AC-S-009), Suspended [2513:22377](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22377) (AC-S-010).

#### 2. Fields and buttons

| Control | Component | Note |
|---|---|---|
| Business email, store name, date of birth | `Form / Text field` | |
| Mobile number | `Form / Mobile number` | as B1.1 |
| Password, confirm | `Form / Password` | |
| Business permit | `Form / File upload` + expiry date field | PDF, PNG or JPEG |
| Agreement | `Form / Checkbox` | Supplier Terms and Conditions and Privacy Policy as links |
| Submit application | Primary, full width | "Submit application" |

#### 3. Navigation

```
SCR-C-01 Seller tab --Create one--> SCR-S-01 --Submit--> Code sent --> SCR-C-02 --Verify--> SCR-S-13 --button--> SCR-S-03 Store setup (S2.1)
SCR-S-01 terms or privacy link --> sheet --X / I agree--> SCR-S-01
```

#### 4. Messages on screen

| Case | Text |
|---|---|
| Terms not ticked | "Please tick the agreement to continue" |
| Under 18 | "You must be 18 or older to register." (as buyer; confirm in frame) |
| Permit privacy line | "Only you and authorized Canvas team members can see your permit." |

#### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Field error texts, wrong file type text and upload progress text not read from the frames; copy from Figma. | Figma |
| 2 | Terms wording is placeholder (lorem ipsum). | AC-S-013 |
| 3 | The button on SCR-S-13 reads as a store-setup button; label not read. | AC-S-160 |
| 4 | Supplier mobile, email "business email" naming differs from buyer "Email". | NFRS-024 |

### S1.2 Login and Email Code Verification

| Item | Value |
|---|---|
| SRS | FR-SC-S-004 |
| User story | US-S-002 Supplier Login with OTP Verification (no frames; shares US-B-002) |
| Acceptance criteria | AC-S-018 to AC-S-020, AC-S-022 to AC-S-024 (AC-S-021 is 2nd Semester) |
| Figma block | Shared with B1.2: STORY US-B-002 [2522:15472](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15472) |

Same screens as B1.2. Use the Seller tab on SCR-C-01 ([2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139) Buyer tab, [2634:15378](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2634-15378) Seller tab) and SCR-C-02 OTP verification (frames in B1.2). After Verify the supplier goes to the supplier home, shown in Figma as "supplier Account status" SCR-S-13.

#### Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The US-S-002 block has no frames of its own; labels AC-S-018 to AC-S-024 sit on the buyer frames. | Figma |
| 2 | Where a supplier lands after Verify is not drawn clearly (home vs Account status). | Figma note 2513:13306 |

### S1.3 Forgot and Reset Password

| Item | Value |
|---|---|
| SRS | FR-SC-S-005 |
| User story | US-S-003 (no frames; shares US-B-003) |
| Acceptance criteria | AC-S-025 to AC-S-034 |
| Figma block | Shared with B1.3: STORY US-B-003 [2522:15477](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15477) |

Same screens as B1.3 (SCR-C-03 Forgot password, SCR-C-04 Reset password). Frames carry AC-S labels beside the AC-B labels.

#### Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The US-S-003 block has no frames of its own. | Figma |
| 2 | All gaps of B1.3 apply. | B1.3 |

### S1.4 Logout

| Item | Value |
|---|---|
| SRS | FR-SC-S-006 |
| User story | US-S-004 Supplier Logout |
| Acceptance criteria | AC-S-035 |
| Figma block | STORY US-S-004 [2522:15640](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15640) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-11 Account | Default | [2513:25427](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25427) | Sign out at the bottom of Account | AC-S-035 |
| SCR-S-12 Account · Signed out | Signed out | [2513:25761](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25761) | Sign in screen, Seller tab, empty form | AC-S-035 |

#### 2. Navigation

```
SCR-S-11 Account --Sign out--> SCR-C-01 Sign in (Seller tab, shown as SCR-S-12)
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Note says "lands on Sign in with a message"; no message is visible in the frame text. | Figma note |
| 2 | No confirm step and no "Signing out…" state drawn. | NFRS-030 |

### S1.5 Profile and Password Changes

| Item | Value |
|---|---|
| SRS | FR-SC-S-007 (FR-SC-S-008 Download and FR-SC-S-009 Delete are Future Release) |
| User story | US-S-005 Manage My Account and Data |
| Acceptance criteria | AC-S-036, AC-S-040 |
| Figma block | STORY US-S-005 [2522:15645](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15645) |

#### 1. Screens and states (SCR-S-11)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:25427](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25427) | Rows: Manage my profile, Store location, Change password, Privacy Policy, Terms and Conditions; Sign out | AC-S-036 |
| Edit profile | [2513:25497](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25497) | Mobile and email fields; notes about the code for a new email | AC-S-036 |
| Verify new email | [2513:25516](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25516) | "Verify your new email" · "We sent a 6-digit code to your email. Check your inbox. It expires in 5 minutes." | AC-S-036 |
| Profile updated | [2513:25535](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25535) | Confirmation message | none |
| Change password | [2513:25571](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25571) | Current, New, Confirm; "The new password follows the same rule as when you registered." | AC-S-040 |
| Wrong current password | [2513:25591](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25591) | Error under Current password | none |
| Password breaks the rule | [2513:25611](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25611) | Error under New password | none |
| Password changed | [2513:25631](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25631) | Confirmation; stays signed in | none |

Frames drawn for later releases (do not build in Release 1): Data download [2513:25461](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25461) (AC-S-037), Delete blocked [2513:25667](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25667) (AC-S-039), Delete confirm [2513:25720](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25720) (AC-S-038).

#### 2. Fields and buttons

As B1.5: `Form / Text field`, `Form / Mobile number`, `Form / Password`, Primary Save, Secondary Cancel (labels not read for the supplier frames).

#### 3. Navigation

```
SCR-S-11 --Manage my profile--> Edit profile --Save (email changed)--> Verify new email --> Profile updated
SCR-S-11 --Change password--> form --Save--> Password changed (stays)
SCR-S-11 --Sign out--> S1.4
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Default still lists Download my data and Delete account (Future Release in SRS v7). | SRS Deferred scope |
| 2 | Frame named "Verify new mobile" but text says email. | Figma name |
| 3 | Error texts for wrong password and rule not read. | Figma |
| 4 | "Store location" row is on Account; its screen is not in this block. | Figma |

## S2. Store Management

### S2.1 Store Setup and Publication

| Item | Value |
|---|---|
| SRS | FR-SC-S-010 |
| User story | US-S-006 Create and Edit Store; US-S-007 Publish Store |
| Acceptance criteria | AC-S-041 to AC-S-044, AC-S-046 to AC-S-049 |
| Figma block | STORY US-S-006 [2522:15650](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15650), STORY US-S-007 [2522:15655](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15655) |

#### 1. Screens and states (SCR-S-03 Store setup)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:22411](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22411) | Banner "Finish these to publish"; Store details; Business permit (on file, expiry, Upload new permit); Business address; Operating hours; Delivery or pickup choice; Delivery settings | AC-S-041, AC-S-044, AC-S-015 |
| Required field missing | [2513:22533](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22533) | Message under each missing field; "Add at least one service area." | AC-S-047 |
| Published | [2513:22623](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22623) | "Your store is live" · "Buyers can now find ABC Hardware Store and order from you."; Shown to buyers; View store as a buyer | AC-S-046 |
| Unpublish store | [2513:22573](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22573) | "Store unpublished. Buyers cannot see it. Open orders continue until finished." | AC-S-048 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Store details, address, hours | `Form / Text field` | |
| Business permit | `Form / File upload` | "Upload new permit" |
| Delivery or pickup | `Form / Radio card` | Delivery · Pickup · Delivery and pickup; "Set once for your whole store." |
| Lead time | number field | whole days 0 to 14 |
| Publish / Unpublish | Primary / Secondary | labels not read |
| View store as a buyer | Link | |

#### 3. Navigation

```
SCR-S-13 --button--> SCR-S-03 --Add service area--> S3.1 --Save--> SCR-S-03
SCR-S-03 --Publish--> Published --View store as a buyer--> SCR-B-03
Bottom bar Store -> SCR-S-03
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Publish, Unpublish and Save button labels not read. | Figma |
| 2 | Permit expired state for the supplier is described on the Default; no separate frame. | AC-S-049 |
| 3 | Lead time error text (whole days 0 to 14) not read. | AC-S-047 |
| 4 | Sticker bottom bar has Messages tab; Messaging is Future Release. | SRS v7 |

### S2.2 Cash Payment Settings

| Item | Value |
|---|---|
| SRS | FR-SC-S-011 (FR-SC-S-012 Live Payment Connection is Live Payment, Schedule Pending) |
| User story | US-S-008 Connect PayMongo Account (no frames) |
| Acceptance criteria | AC-S-052 (AC-S-050, AC-S-051, AC-S-053, AC-S-054 are later) |
| Figma block | STORY US-S-008 [2522:15660](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15660) |

No frames. Release 1 is cash only; Store setup states cash on delivery and cash on pickup in the order screens.

#### Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No cash settings screen is drawn. Confirm whether a screen is needed or the text on Store setup is enough. | AC-S-052 |
| 2 | Sticker sheet still has Status / PayMongo account. Not used in Release 1. | Part A 11 |

## S3. Delivery Management (Settings)

### S3.1 Delivery Setting and Capacity

| Item | Value |
|---|---|
| SRS | FR-SC-S-026 (FR-SC-S-031 Overall Capacity Limits is Future Build) |
| User story | US-S-006 (service area part) |
| Acceptance criteria | AC-S-043 to AC-S-045, AC-S-060, AC-S-065 |
| Figma block | STORY US-S-006 [2522:15650](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15650) |

#### 1. Screens and states (SCR-S-03)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Add service area | [2513:22454](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22454) | "Service area"; "A zone is a named group of areas with one delivery fee."; zone name; pick cities or municipalities from a fixed list; one delivery fee | AC-S-044 |
| Add service area · Filled | [2513:22480](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22480) | All filled; Save service area | AC-S-043 |
| Add service area · Required field missing | [2513:22506](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22506) | Message under each empty field | none |
| Delivery settings list (on Unpublish frame) | [2513:22573](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22573) | Rows "Service area: Antipolo City · ₱250" with Remove | AC-S-048 |

#### 2. Navigation

```
SCR-S-03 --Add service area--> form --Save service area--> SCR-S-03 (zone listed under Delivery settings)
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Maximum deliverable quantity is set on the product (S4.2), not here. | AC-S-065 |
| 2 | Overall capacity limits are Future Build; nothing to draw. | SRS v7 |
| 3 | Edit an existing zone is not drawn (only add and Remove). | Figma |
| 4 | Field labels and error text not read. | Figma |

---

## S4. Product Management

### S4.1 Categories and Specification

| Item | Value |
|---|---|
| SRS | FR-SC-S-015 |
| User story | US-S-012 Assign and Organize Products by Category |
| Acceptance criteria | AC-S-076 to AC-S-082 |
| Figma block | STORY US-S-012 [2522:15680](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15680) |

#### 1. Screens and states (SCR-S-06 Product form)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Required specification empty | [2513:23202](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23202) | "Specification: Finish"; hint "Pick an existing value or add a new one."; error "Add the new value or pick an existing one." | AC-S-062, AC-S-076 |
| Specification value entry | [2513:23154](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23154) | Typing "Mat" lists matching existing values; note "A new value is shared with other suppliers and cannot be renamed or deleted later." | AC-S-080, AC-S-079 |
| Number specification error | [2743:17156](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17156) | "Specification: Diameter" · "Enter a number. The unit is fixed." | AC-S-078 |
| New value rejected | [2743:17004](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17004) | "New value: 57 characters. Shorten it, or pick an existing value." | AC-S-082 |

#### 2. Fields and buttons

| Control | Component | Note |
|---|---|---|
| Category, item type | `Form / Dropdown` | |
| Choice specification | `Form / Text field` with suggestion list | existing values first, then add new |
| Number specification | `Form / Text field`, fixed unit shown | |

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Wording for a blank value and an offensive word was not read from the frames. | AC-S-082 |
| 2 | The number range message is cut in the read; check the full text. | AC-S-078 |

### S4.2 Product Creation and Images

| Item | Value |
|---|---|
| SRS | FR-SC-S-013 |
| User story | US-S-009 Add Product and Upload Image |
| Acceptance criteria | AC-S-055 to AC-S-066 |
| Figma block | STORY US-S-009 [2522:15665](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15665) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-05 Products | Store setup incomplete | [2513:22919](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22919) | "Finish your store setup first"; Add product disabled; "Go to Store setup" | AC-S-057 |
| SCR-S-06 Product form | Connection lost | [2513:23026](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23026) | Product not saved; typed values kept; can try again | AC-S-066 |
| SCR-S-06 | Photo rejected | [2513:23070](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23070) | "This file is over 5 MB. Use a JPG or PNG up to 5 MB." | AC-S-059 |
| SCR-S-06 | Field errors | [2513:23116](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23116) | "Add at least one photo."; errors on empty fields; stock must be a whole number, 0 or more | AC-S-058, AC-S-084 |
| SCR-S-06 | Required specification empty | [2513:23202](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23202) | see S4.1 | AC-S-062 |

#### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Photos | "Photos (at least one)" · "+ Add" · "JPG or PNG, up to 5 MB each. 3 of 9 added. The first photo is the cover." |
| Product details | "Specifications go in the fields below." |
| Price and stock | "Stock of 0 shows Out of stock to buyers." |
| Save | Primary (label not read) |

#### 3. Navigation

```
SCR-S-05 --Add product--> SCR-S-06 --Save--> SCR-S-05
SCR-S-05 Store setup incomplete --Go to Store setup--> SCR-S-03
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No empty new-product form is drawn; the Default on US-S-010 is a filled edit form. | Figma |
| 2 | Save button label and a saving state were not read. | Figma |
| 3 | Connection-lost message text was not read. | AC-S-066 |

### S4.3 Product Changes and Removal

| Item | Value |
|---|---|
| SRS | FR-SC-S-014 |
| User story | US-S-010 Edit Product and Update Description; US-S-011 Remove Product |
| Acceptance criteria | AC-S-067 to AC-S-075 |
| Figma block | STORY US-S-010 [2522:15670](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15670), STORY US-S-011 [2522:15675](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15675) |

#### 1. Screens and states (SCR-S-06)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default (edit) | [2513:22983](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22983) | Filled product: category, item type, specifications, pieces and price per sale unit, stock, maximum deliverable quantity | AC-S-067, AC-S-063, AC-S-060, AC-S-064, AC-S-065 |
| In open orders | [2513:23253](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23253) | "This product is in 2 open orders" · "Placed orders keep their price and details. Your changes apply to new orders only." | AC-S-070 |
| Remove confirm | [2513:23302](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23302) | "Remove this product?" · "Buyers will no longer see it. Carts that hold it show it as unavailable. Placed orders are…" | AC-S-072 |

#### 2. Navigation

```
SCR-S-05 row --> SCR-S-06 edit --Save--> SCR-S-05
SCR-S-06 --Remove--> dialog --confirm--> SCR-S-05
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Remove and dialog button labels were not read. | Figma |
| 2 | The remove dialog text is cut in the read; check the full wording. | AC-S-072 |

### S4.4 Price Inventory and Availability

| Item | Value |
|---|---|
| SRS | FR-SC-S-016 (FR-SC-S-017 Flagged Products is Future Release) |
| User story | US-S-013 Set Product Price and Availability (US-S-014 has no frames) |
| Acceptance criteria | AC-S-083 to AC-S-087, AC-S-090, AC-S-091, AC-S-119 |
| Figma block | STORY US-S-013 [2522:15685](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15685) |

#### 1. Screens and states (SCR-S-05 Products)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:22840](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22840) | Filters "Category: All" and "Status: All"; rows with name, category, price per pack, stock; Add product | AC-S-085 |
| Empty | [2513:22903](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22903) | No products yet; asked to add the first | AC-S-089 |

Frames drawn for later releases (do not build in Release 1): Flagged [2513:22941](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22941) (AC-S-088).

Price and stock fields live in the product form (S4.2). A row with stock 0 uses `Status / Product` Out of stock.

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Empty state text and button were not read. | Figma |
| 2 | US-S-014 Update Product Price and Availability has no frames; edit uses the S4.3 form. | Figma |
| 3 | No loading or cannot-load state for the Products list. | NFRS-033 |

---

## S5. Order Management (Supplier)

### S5.1 Order Visibility

| Item | Value |
|---|---|
| SRS | FR-SC-S-018 |
| User story | US-S-015 View Orders and Order Details |
| Acceptance criteria | AC-S-092 to AC-S-100 |
| Figma block | STORY US-S-015 [2522:15695](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15695) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-07 Orders | Default | [2513:23358](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23358) | Status tabs (All, Awaiting Acceptance, Accepted, Ready for pickup, Ready for delivery, Out for delivery, Completed, Cancelled, Declined); cards with buyer name, order number and date, total, "Cash on delivery" | AC-S-092 |
| SCR-S-07 | Loading | [2513:23437](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23437) | Grey blocks in place of cards | AC-S-098 |
| SCR-S-07 | Empty tab | [2513:23450](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23450) | This tab has no orders; new orders come with a notification | AC-S-094 |
| SCR-S-07 | No orders yet | [2743:17430](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17430) | Never received an order | AC-S-099 |
| SCR-S-08 Order details | Pending | [2513:23524](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23524) | Items, total, delivery contact and address, status; Accept and Decline | AC-S-093 |

#### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Status tabs | `Nav / Order status tabs` | list above |
| Order card | Card | opens SCR-S-08 |
| Accept / Decline | Primary / Secondary | labels not read |

#### 3. Navigation

```
Bottom bar Orders -> SCR-S-07 --card--> SCR-S-08 Order details --Decline--> SCR-S-09 (S5.2)
SCR-C-05 notice -> SCR-S-08
```

#### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The tab list in SCR-S-07 Default and in the Delivered tab frame differ (Pending / Confirmed vs Awaiting Acceptance / Accepted). | NFRS-024 |
| 2 | Order details Pending frame shows "Delivered" in its status line while the order is Pending; check the sample. | Figma [2513:23524](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23524) |
| 3 | No cannot-load state for the orders list. | NFRS-033 |

### S5.2 Acceptance and Decline

| Item | Value |
|---|---|
| SRS | FR-SC-S-019 |
| User story | US-S-016 Confirm or Decline Order |
| Acceptance criteria | AC-S-101 to AC-S-106, AC-S-108 |
| Figma block | STORY US-S-016 [2522:15700](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15700) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-08 Order details | Confirmed | [2513:23593](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23593) | Order accepted; tracker moves to Accepted | AC-S-101 |
| SCR-S-08 | Two buyers, last stock | [2513:23853](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23853) | "Not enough stock" notice; option to decline as out of stock | AC-S-103 |
| SCR-S-08 | Decline reason | [2513:24078](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24078) | Decline shown with a reason | none |
| SCR-S-08 | Status changed elsewhere (auto-cancel) | [2513:24952](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24952) | "Cancelled automatically · No answer within 24 hours" | AC-S-106 |
| SCR-S-09 Decline order | Default | [2513:25013](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25013) | Order summary; Reason field; "No payment taken · This cash on delivery order was not paid. The buyer will see your reason." | AC-S-102 |
| SCR-S-09 | Reason list open | [2513:25071](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25071) | Out of stock · Cannot deliver · Cannot meet the ready-by date · Other | AC-S-102 |
| SCR-S-09 | Reason missing | [2513:25109](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25109) | Error under Reason | AC-S-104 |
| SCR-S-09 | Other needs a note | [2513:25138](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25138) | Note field required | none |
| SCR-S-09 | No longer Pending | [2513:25168](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25168) | "Order is no longer Awaiting Acceptance" · "It was already accepted, so it can’t be declined now. Current status: Accepted." | AC-S-105 |
| SCR-S-09 | Confirm dialog | [2513:25204](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25204) | "Decline this order?" · "The buyer will see your reason. This cannot be undone." | none |

#### 2. Navigation

```
SCR-S-08 Pending --Accept--> SCR-S-08 Confirmed
SCR-S-08 Pending --Decline--> SCR-S-09 --pick reason--> Confirm dialog --confirm--> SCR-S-07 Declined tab
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Reason list on screen includes "Cannot meet the ready-by date"; the note lists out of stock, cannot deliver, other. | Figma [2513:25071](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25071) |
| 2 | Accept button label and any accept confirm not read. | Figma |
| 3 | A 24-hour countdown for the supplier is described but its on-screen text was not read. | AC-S-093 |

### S5.3 Cancellation Request

| Item | Value |
|---|---|
| SRS | FR-SC-S-021 |
| User story | US-S-017 Update Order Status (cancellation part) |
| Acceptance criteria | AC-S-114 to AC-S-117 |
| Figma block | STORY US-S-017 [2522:15705](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15705) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cancellation request from the buyer | [2513:24457](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24457) | "Cancellation request from the buyer" · "The buyer asked to cancel this accepted order before it is Ready. Accept or decline the re…" | AC-S-114 |

#### 2. Navigation

```
SCR-S-08 request banner --Accept or Decline--> SCR-S-08 updated
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Only one frame; accept and decline results are not drawn. | AC-S-115 |
| 2 | Button labels not read. | Figma |

### S5.4 Preparation and Ready Status

| Item | Value |
|---|---|
| SRS | FR-SC-S-020 |
| User story | US-S-017 Update Order Status |
| Acceptance criteria | AC-S-109 to AC-S-111, AC-S-117 |
| Figma block | STORY US-S-017 [2522:15705](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15705) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Ready for delivery / Out for Delivery (COD) | [2516:12173](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2516-12173) | Order packed at the store; supplier selects Out for delivery when it leaves | AC-S-109 |
| Status changed elsewhere | [2513:23796](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23796) | "Action not done" · "This order was cancelled by the buyer, so it can no longer be accepted. Only valid actions…" | AC-S-110 |
| Pickup ready | [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) | "Hand over after payment" · "Hand over the goods only after you collect the full amount due and record it."; Ready for pickup; "Collect within 7 days from Ready for pickup"; "Cash on pickup" | AC-S-112 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The tracker on SCR-S-08 shows both Out for delivery and Delivered steps; Release 1 names are Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. | NFRS-024 |
| 2 | Frame names say "Out for Delivery (COD)" for a pickup frame; rename. | Figma [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) |
| 3 | Ready for delivery / pickup action buttons not read. | Figma |

### S5.5 Supplier Failure Records

| Item | Value |
|---|---|
| SRS | FR-SC-S-022 |
| User story | none of its own (part of US-S-016, US-S-017, US-S-022 frames) |
| Acceptance criteria | AC-S-106, AC-S-107, AC-S-113, AC-S-134 to AC-S-136 |
| Figma block | STORY US-S-017 [2522:15705](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15705) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Unable to fulfill | [2513:24512](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24512) | "Unable to fulfill" · "The order is cancelled and the buyer is told the reason. This counts as one failure on you…"; Reason (required) | AC-S-116 |
| Auto-cancel (no answer) | [2513:24952](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24952) | see S5.2 | AC-S-106 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No screen shows a supplier's failure count or list. | AC-S-136 |
| 2 | Unable to fulfill frame name is "Two buyers, last stock" (copied); rename. | Figma |

---

## S6. Delivery Management (Dispatch)

### S6.1 Dispatch Delivery and Privacy

| Item | Value |
|---|---|
| SRS | FR-SC-S-027 |
| User story | US-S-021 View Delivery Information; US-S-022 Update Delivery Status |
| Acceptance criteria | AC-S-100, AC-S-126 to AC-S-129, AC-S-138 |
| Figma block | STORY US-S-021 [2522:15725](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15725), STORY US-S-022 [2522:15730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15730) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Out for delivery (COD) | [2513:23661](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23661) | Order has left the store; supplier records cash and can mark Delivered | AC-S-138, AC-S-097 |
| Delivered | [2513:23730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23730) | "Delivered Oct 14, 3:10 PM. The buyer will confirm receipt." No proof of delivery is asked | AC-S-129 |
| After completion | [2513:24392](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24392) | Buyer phone and address hidden | AC-S-127, AC-S-100 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The "phone and address hidden" state shows the same tracker; the hiding is not visible in the text read. | AC-S-127 |
| 2 | Mark delivered and Out for delivery button labels not read. | Figma |

### S6.2 Failed Delivery and Redelivery

| Item | Value |
|---|---|
| SRS | FR-SC-S-028 |
| User story | US-S-022 Update Delivery Status |
| Acceptance criteria | AC-S-130, AC-S-131, AC-S-134 to AC-S-136, AC-S-138 |
| Figma block | STORY US-S-022 [2522:15730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15730) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Failed delivery attempt | [2513:24587](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24587) | "First delivery attempt failed" · reason and time recorded; one more attempt within 72 hours; order stays Out for delivery | AC-S-130 |
| Record failed attempt · Reason (sheet) | [2732:6](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2732-6) | Bottom sheet "Record failed attempt"; reasons grouped BUYER SIDE and SUPPLIER SIDE; "Buyer refused the order? Use Buyer refused instead." | AC-S-130, AC-S-134 |
| Record buyer refusal | [2513:24659](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24659) | "Buyer refused the order"; REASON field; order is cancelled at once | AC-S-131 |
| Order cancelled · Buyer refused delivery | [2513:24738](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24738) | "Order cancelled: buyer refused delivery"; Goods back in store action | AC-S-131, AC-S-119 |
| Goods back in store | [2732:229](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2732-229) | "Goods back in store"; tick the lines to add back to stock | AC-S-119 |

#### 2. Navigation

```
SCR-S-08 Out for delivery --Record failed attempt--> reason sheet --save--> Failed delivery attempt
reason sheet --Buyer refused--> Record buyer refusal --> Order cancelled --Goods back in store--> Goods back in store
```

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Sheet button labels and the full reason list not read. | AC-S-134 |
| 2 | A second failed attempt result is not drawn. | AC-S-130 |

### S6.3 Cash Collection

| Item | Value |
|---|---|
| SRS | FR-SC-S-029 |
| User story | none of its own (US-S-022 frames) |
| Acceptance criteria | AC-S-132 to AC-S-134 |
| Figma block | STORY US-S-022 [2522:15730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15730) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cash amount differs | [2513:23928](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23928) | "Record cash collected" · "Not saved as Paid unless the cash you keep equals the amount due."; Delivered cannot be marked | AC-S-133 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The cash-record form (amount field and button) for the matching case is not clearly drawn as its own frame. | AC-S-132 |
| 2 | Text on the "Payment short" reason is not read. | AC-S-133 |

### S6.4 Pickup Handover and Expiry

| Item | Value |
|---|---|
| SRS | FR-SC-S-030 |
| User story | none of its own (US-S-017 frame) |
| Acceptance criteria | AC-S-112, AC-S-113 |
| Figma block | STORY US-S-017 [2522:15705](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15705) |

#### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Pickup ready | [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) | see S5.4 | AC-S-112 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No supplier frame shows the pickup order after 7 days (auto-cancelled "not collected"). | AC-S-113 |
| 2 | No 12-hour reminder frame for pickup on the supplier side. | AC-S-152 |

---

## S7. Order Management (Completed and Testing)

### S7.1 Completed and Previous Orders

| Item | Value |
|---|---|
| SRS | FR-SC-S-023 (FR-SC-S-024 Customer Reviews is Future Release) |
| User story | US-S-018 View Completed and Previous Orders |
| Acceptance criteria | AC-S-120, AC-S-121 |
| Figma block | STORY US-S-018 [2522:15710](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15710) |

#### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-07 Orders | Completed tab | [2513:23403](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23403) | Completed orders as cards; tap opens details | AC-S-120 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The tab list in this frame differs from S5.1. | NFRS-024 |
| 2 | Frame name says "Delivered tab" but the note says Completed tab. | Figma |

### S7.2 Timer Testing

| Item | Value |
|---|---|
| SRS | FR-SC-S-025 (Testing Only) |
| User story | none |
| Acceptance criteria | AC-S-118 |
| Figma block | none |

No frames exist. SRS requires accelerated timers to be labelled (NFRS-035).

#### Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No screen or label is drawn for timer testing. | AC-S-118, NFRS-035 |

---

## S8. Notification Management (Supplier)

### S8.1 Supplier Notifications

| Item | Value |
|---|---|
| SRS | FR-SC-S-034 |
| User story | US-S-027 View Notifications (US-S-025 and US-S-026 have no frames) |
| Acceptance criteria | AC-S-147 to AC-S-153 |
| Figma block | STORY US-S-027 [2522:15755](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15755) |

#### 1. Screens and states (SCR-C-05 Notifications, supplier)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Supplier | [2513:21335](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21335) | Notification list with order and account notices. Sample text: "New order CN-10260 received.", "12 hours left to accept order CN-10260.", "Your business permit has expired…", "Payment received for order CN-10241." | AC-S-152, AC-S-015, AC-S-149 |

#### 2. Navigation

| From | Action | To |
|---|---|---|
| Notifications | Tap a notice | The screen the notice is about (for example Orders) |
| Bottom bar | Tap Notifications | SCR-C-05 |

#### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | "Payment received for order CN-10241." is online-payment wording. Release 1 is cash only. | AC-S-152 |
| 2 | US-S-025 and US-S-026 have no frames. | AC-S-147 |

---

## S9. Problem Reports (Supplier)

### S9.1 View a Problem Report

| Item | Value |
|---|---|
| SRS | FR-SC-S-035 |
| User story | US-S-028 View a Problem Report |
| Acceptance criteria | AC-S-156 (Report answered: AC-S-154, Future Build) |
| Figma block | STORY US-S-028 [2522:15760](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15760) |

#### 1. Screens and states

| State | Frame | What shows | Ref |
|---|---|---|---|
| Problem report | [2513:24000](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24000) | Report details as filed by the buyer, read only | AC-S-156 |
| Report answered | [2513:24158](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24158) | Answered state. Future Build. | AC-S-154 |

#### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Report answered frame belongs to a Future Build feature. | AC-S-154 |


---

# Part C. Gaps list

All gaps copied from the component sections. Fix in the Figma frames or decide in the SRS.

### B1.2 Login and Email Code Verification

| # | Gap | Ref |
|---|---|---|
| 1 | The resend wait and limit states say the length is "still to be confirmed" in Figma notes; SRS now sets them (FRS-B-011). The Figma notes need updating. | FRS-B-011 |
| 2 | No "Simulated code (no email sent)" display is drawn for Testing Only mode. | FRS-B-013, NFRS-036 |
| 3 | The Buyer / Seller switch is not a sticker sheet component. | Sticker Sheet |
| 4 | Code expired state has no visible "time left" counter, unlike Forgot password Enter code. | AC-B-015 |
| 5 | Resend limit and Submitting states carry no AC label. | Figma labels |
| 6 | The suspended state is drawn but belongs to 2nd Semester. | AC-B-013 |

### B1.3 Forgot and Reset Password

| # | Gap | Ref |
|---|---|---|
| 1 | The rule message does not say the rule. SRS now gives it (8 to 72 characters, a letter and a number). | FRS-B-021, AC-B-024 |
| 2 | Wording differs from registration: "Passwords don’t match" here, "The passwords do not match. Type the same password again." on SCR-B-01. | NFRS-024 |
| 3 | No cooldown or resend-limit state on Enter code (drawn only on SCR-C-02). | FRS-B-019 |
| 4 | Passwords do not match frame shows "Enter your password" as the confirm placeholder, not "Type it again". | Figma 2513:13528 |
| 5 | Saving state has no AC label. | Figma labels |

### B1.4 Logout

| # | Gap | Ref |
|---|---|---|
| 1 | No confirm step is drawn before signing out. Confirm whether none is wanted. | Figma |
| 2 | No "Signing out…" state is drawn. | NFRS-030 |
| 3 | SCR-B-23 is a copy of SCR-C-01; build it as the same Sign in screen, not a new one. | Figma |

### B1.5 Profile Addresses and Password Changes

| # | Gap | Ref |
|---|---|---|
| 1 | Account Default still shows "Download my data" and "Delete account" rows. Hide them in Release 1 or mark them. | SRS Deferred scope |
| 2 | Password rule text "[set in the SRS]" still in the error. | FRS-B-005 |
| 3 | The Password changed frame still shows Current password in Error. | Figma 2513:21936 |
| 4 | Toast position: note says "at the top"; sticker rule says bottom, above the bottom bar. | System Feedback |
| 5 | No edit flow for an existing saved address is drawn (only add and delete). | AC-B-032 |
| 6 | Two states are both named "Account · Default" in Figma (2513:21787 and 2513:21839). | Figma names |
| 7 | Some Account frames show a "Messages" tab; Messaging is Future Release. | SRS Deferred scope |
| 8 | Find address screens have no loading, no-results or no-connection state. | NFRS-033 |

### B2.1 Product Search and Browsing

| # | Gap | Ref |
|---|---|---|
| 1 | Home sample ad still says "Try Project Costing" and "Compare supplier prices for your project list." Project Costing is removed. | Costing removed 07.11.2026 |
| 2 | "Delivery fee not set" appears on a card, but stores cannot publish without fees (memory of the 02.11 decision). Confirm whether this text stays. | Coverage badges frame |
| 3 | "Pending supplier confirmation" coverage chip is used in the frame; no AC names it. | Status / Coverage |
| 4 | Two loading states (Loading and Skeleton loading) look alike; keep one. | Figma |
| 5 | Out of stock item state has no AC label. | Figma labels |
| 6 | The orange price fails text contrast (2.90:1). | Part A 9.1 |

### B2.2 Product Filtering and Sorting

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note: Price range, Shipping option, Brand and Shipped from were requested but are not in the business rules or ACs. Only Category and the delivery toggle are backed (AC-B-049, AC-B-050). | Figma note 2513:14014 |
| 2 | Sort labels differ from the note: "Latest" on screen vs "newest" in the note. | Figma 2513:14104 |
| 3 | Brand and Shipped from values are made-up samples. | Figma note |
| 4 | No state shows active filter count or chips on SCR-B-02 after Apply. | AC-B-047 |
| 5 | Sheet button labels were not read from the frame text; confirm "Reset" / "Apply" wording in Figma. | Figma |

### B2.3 Supplier Store Browsing

| # | Gap | Ref |
|---|---|---|
| 1 | Rating "4.0" shows on the store; reviews are Future Release. Hide in Release 1 or keep as placeholder. | SRS Deferred scope |
| 2 | No "cannot load" state for the store. | NFRS-033 |
| 3 | Store unavailable note mentions suspension (2nd Semester). | AC-B-054 |

### B3.1 Product Details Price and Availability

| # | Gap | Ref |
|---|---|---|
| 1 | Out of stock frame is labelled AC-B-091 (a cart AC); no product-details AC is on it. | Figma label |
| 2 | Out of stock frame still shows "Wrong category or specification? Flag it" link; flagging is Future Release. | SRS Deferred scope |
| 3 | Flag frames show "Message supplier" and a Messages tab; Messaging is Future Release. | SRS Deferred scope |
| 4 | No loading or cannot-load state for product details. | NFRS-033 |
| 5 | Photo gallery behavior (swipe, count) is not drawn. | AC-B-055 |

### B4.1 Add Product and View Cart

| # | Gap | Ref |
|---|---|---|
| 1 | Frame [2513:15093](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15093) "Cart from costing" (AC-B-089) still in the block; Project Costing is removed. | Costing removed |
| 2 | Cart button reads "Place order", same as the Checkout button (SCR-B-07). | Figma |
| 3 | Delete cart has no confirm dialog drawn. | AC-B-215 |
| 4 | No empty single-cart state (empty cart cannot reach SCR-B-05, AC-B-083 has no screen). | Figma |
| 5 | No loading or cannot-load state for carts. | NFRS-033 |
| 6 | Invalid quantity frame shows the message only in the note; confirm the on-screen text. | AC-B-213 |

### B4.2 Quantity Removal and Fulfillment Choice

| # | Gap | Ref |
|---|---|---|
| 1 | Fulfillment choice (Delivery / Pickup) is drawn on SCR-B-07 and SCR-B-06; no separate screen exists for this subcomponent. | Figma |
| 2 | Exact on-screen text for the stock-limit message was not read from the frame. | AC-B-094 |
| 3 | Over delivery limit frame cites AC-B-095 only; fulfillment choice per supplier is not labelled with an AC. | Figma labels |

### B4.3 Delivery Information

| # | Gap | Ref |
|---|---|---|
| 1 | Checkout stays address-only: no recipient fields (decision of 03.11). Frame still shows a Recipient card; confirm it is read-only. | Decision 03.11 |
| 2 | Required-field error texts are in the frame but were not read here; copy them from Figma into the build. | AC-B-097 |
| 3 | No loading or connection state for this screen. | NFRS-033 |
| 4 | Supplier out of reach is marked "safety net only". | AC-B-098 |

### B4.4 Review Confirm and Place Orders

| # | Gap | Ref |
|---|---|---|
| 1 | Default frame is labelled AC-B-132, an online payment AC. | Figma label |
| 2 | Connection lost frame has no visible error text beyond the delivery line in the dump; confirm the message. | AC-B-117 |
| 3 | Pickup order note says 7 days to collect (SRS and US-AC agree). | AC-B-113 |
| 4 | Dialog button labels not read. | Figma |

### B4.5 Cash Payment

| # | Gap | Ref |
|---|---|---|
| 1 | No payment selection control: payment is fixed text "Cash only". Fine for Release 1. | SRS FR-SC-B-019 |
| 2 | Online payment (FR-SC-B-020) and its AC-B-111, AC-B-118, AC-B-120 to AC-B-140 are Live Payment (Schedule Pending); no frames needed. | SRS v7 |
| 3 | The Figma Payment status component values (Paid, Failed, Refund…) are not used in Release 1. | Part A 11 |

### B4.6 Order Confirmation

| # | Gap | Ref |
|---|---|---|
| 1 | Screen says "This is an order summary, not an official receipt" only in the note, not on screen. | Figma note |
| 2 | Buttons under the summary were not read; confirm them. | Figma |
| 3 | None created frame says "Something went wrong"; no retry action named. | AC-B-141 |

### B5.1 Order and Payment Status

| # | Gap | Ref |
|---|---|---|
| 1 | Tabs on the sticker sheet use old status names (Confirmed, Preparing, Delivered). The tracker on SCR-B-11 uses Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. Pick one list. | NFRS-024 |
| 2 | Orders list frame shows payment but the status chip text was not read. | Figma |
| 3 | No buyer view of "Ready for pickup" order list state besides [2513:20730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20730). | AC-B-173 |
| 4 | Orders list states Empty, Loading, Cannot load are under B5.5. | Figma |

### B5.2 Cancellation

| # | Gap | Ref |
|---|---|---|
| 1 | Cancel dialog button labels and the reason field wording were not read. | Figma |
| 2 | Once Ready, no cancel control must show; no frame shows that state. | AC-B-155 |
| 3 | The "Cancelled" chip look for a request-cancel vs a direct cancel is the same frame family. | NFRS-026 |

### B5.3 Receipt Confirmation and Automatic Completion

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note still says "completes after 72 hours" next to 7 days. Decision 17 Nov 2026: the app keeps the frozen rule, 7 days (168 hours) after a Submitted report (BR-101); nothing changes in the app. Figma text edited 17 Nov 2026 (72 hours changed to 7 days on 2513:19808, 2513:19816, 2513:20465, 2513:18717, 2513:19902 and the matching copies 2517:14689, 2517:14697, 2517:14784); the 72-hour redelivery and pickup texts are other rules and were not touched. Dates on screen are samples. | AC-B-161 |
| 2 | Delivered question card: confirm button label not read. | Figma |
| 3 | Completed text cuts at "or Dec 13"; check the full wording. | Figma |

### B5.4 Fulfillment Updates and Exceptions

| # | Gap | Ref |
|---|---|---|
| 1 | Declined frame has no AC label. | Figma |
| 2 | Failed delivery and "Ready for pickup" buyer states are not drawn on their own. | AC-B-163 |
| 3 | Declined frame still sits near the replacement offer flow (Release 2). | SRS v7 |

### B5.5 Order History

| # | Gap | Ref |
|---|---|---|
| 1 | Loading and Cannot load frames have no AC label. | NFRS-033 |
| 2 | Default Orders list with several statuses is on B5.1; no state shows an old completed order beyond the card. | AC-B-176 |
| 3 | "Previous order details" for old orders reuse SCR-B-11. | AC-B-177 |

### B6.1 Buyer Notifications

| # | Gap | Ref |
|---|---|---|
| 1 | Sample rows include "Payment received for orders…". Release 1 is cash; reword. | SRS cash only |
| 2 | "Notice older than status" says "being prepared"; Release 1 status names differ. | NFRS-024 |
| 3 | Frame mentions "conversation"; messaging is Future Release. | SRS v7 |
| 4 | No loading or cannot-load state for notifications. | NFRS-033 |

### B7.1 Problem Report Submission and Viewing

| # | Gap | Ref |
|---|---|---|
| 1 | Contact for complaints is still a placeholder "[contact to be set, U-04]". | Figma |
| 2 | Preferred outcome Replace / Refund is shown but replacement and refund are Release 2. | SRS v7 |
| 3 | Dropdown values, Submit label and required-field error text not read. | Figma |
| 4 | Several frames mention "You can also message the supplier" and "Message supplier"; messaging is Future Release. | SRS v7 |
| 5 | Window text differs from older notes (7 days vs 60 days). Check final wording. | AC-B-205 |

### S1.1 Supplier Registration

| # | Gap | Ref |
|---|---|---|
| 1 | Field error texts, wrong file type text and upload progress text not read from the frames; copy from Figma. | Figma |
| 2 | Terms wording is placeholder (lorem ipsum). | AC-S-013 |
| 3 | The button on SCR-S-13 reads as a store-setup button; label not read. | AC-S-160 |
| 4 | Supplier mobile, email "business email" naming differs from buyer "Email". | NFRS-024 |

### S1.2 Login and Email Code Verification

| # | Gap | Ref |
|---|---|---|
| 1 | The US-S-002 block has no frames of its own; labels AC-S-018 to AC-S-024 sit on the buyer frames. | Figma |
| 2 | Where a supplier lands after Verify is not drawn clearly (home vs Account status). | Figma note 2513:13306 |

### S1.3 Forgot and Reset Password

| # | Gap | Ref |
|---|---|---|
| 1 | The US-S-003 block has no frames of its own. | Figma |
| 2 | All gaps of B1.3 apply. | B1.3 |

### S1.4 Logout

| # | Gap | Ref |
|---|---|---|
| 1 | Note says "lands on Sign in with a message"; no message is visible in the frame text. | Figma note |
| 2 | No confirm step and no "Signing out…" state drawn. | NFRS-030 |

### S1.5 Profile and Password Changes

| # | Gap | Ref |
|---|---|---|
| 1 | Default still lists Download my data and Delete account (Future Release in SRS v7). | SRS Deferred scope |
| 2 | Frame named "Verify new mobile" but text says email. | Figma name |
| 3 | Error texts for wrong password and rule not read. | Figma |
| 4 | "Store location" row is on Account; its screen is not in this block. | Figma |

### S2.1 Store Setup and Publication

| # | Gap | Ref |
|---|---|---|
| 1 | Publish, Unpublish and Save button labels not read. | Figma |
| 2 | Permit expired state for the supplier is described on the Default; no separate frame. | AC-S-049 |
| 3 | Lead time error text (whole days 0 to 14) not read. | AC-S-047 |
| 4 | Sticker bottom bar has Messages tab; Messaging is Future Release. | SRS v7 |

### S2.2 Cash Payment Settings

| # | Gap | Ref |
|---|---|---|
| 1 | No cash settings screen is drawn. Confirm whether a screen is needed or the text on Store setup is enough. | AC-S-052 |
| 2 | Sticker sheet still has Status / PayMongo account. Not used in Release 1. | Part A 11 |

### S3.1 Delivery Setting and Capacity

| # | Gap | Ref |
|---|---|---|
| 1 | Maximum deliverable quantity is set on the product (S4.2), not here. | AC-S-065 |
| 2 | Overall capacity limits are Future Build; nothing to draw. | SRS v7 |
| 3 | Edit an existing zone is not drawn (only add and Remove). | Figma |
| 4 | Field labels and error text not read. | Figma |

### S4.1 Categories and Specification

| # | Gap | Ref |
|---|---|---|
| 1 | Wording for a blank value and an offensive word was not read from the frames. | AC-S-082 |
| 2 | The number range message is cut in the read; check the full text. | AC-S-078 |

### S4.2 Product Creation and Images

| # | Gap | Ref |
|---|---|---|
| 1 | No empty new-product form is drawn; the Default on US-S-010 is a filled edit form. | Figma |
| 2 | Save button label and a saving state were not read. | Figma |
| 3 | Connection-lost message text was not read. | AC-S-066 |

### S4.3 Product Changes and Removal

| # | Gap | Ref |
|---|---|---|
| 1 | Remove and dialog button labels were not read. | Figma |
| 2 | The remove dialog text is cut in the read; check the full wording. | AC-S-072 |

### S4.4 Price Inventory and Availability

| # | Gap | Ref |
|---|---|---|
| 1 | Empty state text and button were not read. | Figma |
| 2 | US-S-014 Update Product Price and Availability has no frames; edit uses the S4.3 form. | Figma |
| 3 | No loading or cannot-load state for the Products list. | NFRS-033 |

### S5.1 Order Visibility

| # | Gap | Ref |
|---|---|---|
| 1 | The tab list in SCR-S-07 Default and in the Delivered tab frame differ (Pending / Confirmed vs Awaiting Acceptance / Accepted). | NFRS-024 |
| 2 | Order details Pending frame shows "Delivered" in its status line while the order is Pending; check the sample. | Figma [2513:23524](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23524) |
| 3 | No cannot-load state for the orders list. | NFRS-033 |

### S5.2 Acceptance and Decline

| # | Gap | Ref |
|---|---|---|
| 1 | Reason list on screen includes "Cannot meet the ready-by date"; the note lists out of stock, cannot deliver, other. | Figma [2513:25071](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25071) |
| 2 | Accept button label and any accept confirm not read. | Figma |
| 3 | A 24-hour countdown for the supplier is described but its on-screen text was not read. | AC-S-093 |

### S5.3 Cancellation Request

| # | Gap | Ref |
|---|---|---|
| 1 | Only one frame; accept and decline results are not drawn. | AC-S-115 |
| 2 | Button labels not read. | Figma |

### S5.4 Preparation and Ready Status

| # | Gap | Ref |
|---|---|---|
| 1 | The tracker on SCR-S-08 shows both Out for delivery and Delivered steps; Release 1 names are Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. | NFRS-024 |
| 2 | Frame names say "Out for Delivery (COD)" for a pickup frame; rename. | Figma [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) |
| 3 | Ready for delivery / pickup action buttons not read. | Figma |

### S5.5 Supplier Failure Records

| # | Gap | Ref |
|---|---|---|
| 1 | No screen shows a supplier's failure count or list. | AC-S-136 |
| 2 | Unable to fulfill frame name is "Two buyers, last stock" (copied); rename. | Figma |

### S6.1 Dispatch Delivery and Privacy

| # | Gap | Ref |
|---|---|---|
| 1 | The "phone and address hidden" state shows the same tracker; the hiding is not visible in the text read. | AC-S-127 |
| 2 | Mark delivered and Out for delivery button labels not read. | Figma |

### S6.2 Failed Delivery and Redelivery

| # | Gap | Ref |
|---|---|---|
| 1 | Sheet button labels and the full reason list not read. | AC-S-134 |
| 2 | A second failed attempt result is not drawn. | AC-S-130 |

### S6.3 Cash Collection

| # | Gap | Ref |
|---|---|---|
| 1 | The cash-record form (amount field and button) for the matching case is not clearly drawn as its own frame. | AC-S-132 |
| 2 | Text on the "Payment short" reason is not read. | AC-S-133 |

### S6.4 Pickup Handover and Expiry

| # | Gap | Ref |
|---|---|---|
| 1 | No supplier frame shows the pickup order after 7 days (auto-cancelled "not collected"). | AC-S-113 |
| 2 | No 12-hour reminder frame for pickup on the supplier side. | AC-S-152 |

### S7.1 Completed and Previous Orders

| # | Gap | Ref |
|---|---|---|
| 1 | The tab list in this frame differs from S5.1. | NFRS-024 |
| 2 | Frame name says "Delivered tab" but the note says Completed tab. | Figma |

### S7.2 Timer Testing

| # | Gap | Ref |
|---|---|---|
| 1 | No screen or label is drawn for timer testing. | AC-S-118, NFRS-035 |

### S8.1 Supplier Notifications

| # | Gap | Ref |
|---|---|---|
| 1 | "Payment received for order CN-10241." is online-payment wording. Release 1 is cash only. | AC-S-152 |
| 2 | US-S-025 and US-S-026 have no frames. | AC-S-147 |

### S9.1 View a Problem Report

| # | Gap | Ref |
|---|---|---|
| 1 | Report answered frame belongs to a Future Build feature. | AC-S-154 |

