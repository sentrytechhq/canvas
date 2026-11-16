# Canvas Product Requirements Document (PRD)

| Item | Value |
|---|---|
| File | docs/PRD.md |
| Owner | Project Lead (per CANVAS v9 SDD Main Guide, Phase 1, section 1A) |
| Status | Draft for review, 16 November 2026. Not approved. Not pushed to the repository. |
| What this file is | A short summary of the approved sources. It does not change the SRS, the business rules or the user stories. Where they disagree, the item goes to [decisions.md](baseline/decisions.md). |
| Main sources | SRS v7 alignment (10 Nov 2026); Project Charter (file v1, Revision 3, Nov 12 2026); Project Context v4; Business Rules and Policies Manual (file v5, inside v1.15); HTA (file v7, inside v10.0); User Stories with Acceptance Criteria (file v7, inside Version 8); Prioritization v3 (inside "Canvas Business Steps" v5); System Components list. See [sources.md](baseline/sources.md) and [source-alignment.md](baseline/source-alignment.md). |
| This user's part | Frontend only: screens, navigation, UI states and on-screen text. Backend, API and database items are listed only so the scope is complete; they are marked "Out of scope for this part". |

---

## 1. Purpose

Canvas is a mobile app for ordering construction supplies. It connects buyers (mainly homeowners) with suppliers (hardware retailers) in one place (Charter, Project Summary and Goals).

The problem it answers, in the words of the Project Context v4 general problem: "How can the fragmented process of sourcing, ordering and delivering construction and renovation materials between buyers, particularly homeowners, and suppliers be made more convenient and efficient through a centralized ordering and management application for buyers, suppliers and administrators?"

The Project Context (specific problem 7) also says the app does not try to replace how buyers and suppliers already work. Its value is putting those steps in one place that is easier and faster to use.

Name: the app is **Canvas**. "BuildHubPH" is an earlier name still found in the Project Context overview line (see decision D-006).

## 2. Users

From SRS v7, User Requirements:

| User | What they do in the app | Release |
|---|---|---|
| Buyer | Manage the account, browse and compare construction supplies, check availability and delivery coverage, buy with delivery or pickup, track orders and payment, confirm receipt, report problems. Reference: US-B-001 to US-B-031. | Release 1 (1st Semester) for the parts listed in section 4 |
| Supplier | Register and manage the account, keep the store and listings, set prices and stock, accept or decline orders, handle delivery or pickup, record cash, answer cancellation requests, view problem reports. Reference: US-S-001 to US-S-028. | Release 1 (1st Semester) for the parts listed in section 4 |
| System Administrator | Manage users, catalog and reports; read-only order monitoring. Reference: US-A-001 to US-A-012. | 2nd Semester. Not built in Release 1. |

In Release 1 there is no administrator. Accounts, stores and listings are approved automatically, and the team prepares the product catalog data (Charter, System Components C; Manual BR-001, BR-112).

## 3. Main journeys

The order of work follows the Prioritization v3 business steps (in HTA v10.0 Part 1 order). Buyer and supplier both appear in it.

| Step | Journey | Who |
|---|---|---|
| 1 | Register and sign in | Buyer, Supplier |
| 2 | Set up store and list products | Supplier |
| 3 | Find products and build the cart | Buyer |
| 4 | Check out and pay (cash) | Buyer |
| 5 | Accept or decline the order | Supplier |
| 6 | Prepare and deliver (or hand over at pickup) | Supplier |
| 7 | Track the order and confirm receipt | Buyer |
| 8 | Manage the account and read notifications | Buyer, Supplier |

Screen-by-screen flows for each role are in [navigation.md](navigation.md).

## 4. Release 1 scope (approved sources)

Release 1 is the 1st Semester mobile app for buyers and suppliers. Its key limits, as the sources state them:

- **Cash only.** Cash on delivery and cash on pickup. Online payment (PayMongo) is not in Release 1 (SRS FR-SC-B-019, FR-SC-B-020; Prioritization v3, section A; Manual BR-056).
- **Email one-time codes.** Sign-in codes go to email. The mobile number is not verified (Manual BR-105, BR-127).
- **In-app notices only** (Manual BR-126; Prioritization v3, section A).
- **Project Costing is removed** (SRS v7 Revision Notes: "Project Costing remains removed"; HTA v10.0 removes the materials comparison goal, old B16, and rules BR-025 to BR-036; US-AC Admin sheet: "costing wording removed").
- **Problem reports are recorded only.** The buyer may record a Replace or Refund preference, but nothing is paid back or replaced in Release 1 (SRS FRS-B-098, FRS-B-117; Manual BR-100; Prioritization v3, section C).
- **Test aids are labelled.** Test data and timer fast-forward are for testing only (Manual BR-117, BR-118; SRS FR-SC-S-025).

The table lists every Release 1 subcomponent. Numbers and names come from the System Components list; SRS ids, step ranges and release labels come from the SRS v7 functional requirements table. Each one has a frontend design spec.

| No. | System component | Subcomponent (System Components list) | SRS v7 subcomponent | SRS v7 steps | SRS v7 release | Design spec |
|---|---|---|---|---|---|---|
| B1.1 | Login and Registration | Buyer Registration | FR-SC-B-001 Buyer Registration | FRS-B-001 to FRS-B-008 | 1st Sem (To Implement) | [design-spec](../specs/B1.1-buyer-registration/design-spec.md) |
| B1.2 | Login and Registration | Login and Email Code Verification | FR-SC-B-002 Login and Email Code Verification | FRS-B-009 to FRS-B-014 | 1st Sem (To Implement) | [design-spec](../specs/B1.2-login-and-email-code-verification/design-spec.md) |
| B1.3 | Login and Registration | Forgot and Reset Password | FR-SC-B-004 Forgot and Reset Password | FRS-B-017 to FRS-B-022 | 1st Sem (To Implement) | [design-spec](../specs/B1.3-forgot-and-reset-password/design-spec.md) |
| B1.4 | Login and Registration | Logout | FR-SC-B-005 Logout | FRS-B-023 to FRS-B-024 | 1st Sem (To Implement) | [design-spec](../specs/B1.4-logout/design-spec.md) |
| B1.5 | Login and Registration | Profile Addresses and Password Changes | FR-SC-B-006 Profile Addresses and Password Changes | FRS-B-025 to FRS-B-030 | 1st Sem (To Implement) | [design-spec](../specs/B1.5-profile-addresses-and-password-changes/design-spec.md) |
| B2.1 | Product Browsing | Product Search and Browsing | FR-SC-B-009 Product Search and Browsing | FRS-B-036 to FRS-B-039 | 1st Sem (To Implement) | [design-spec](../specs/B2.1-product-search-and-browsing/design-spec.md) |
| B2.2 | Product Browsing | Product Filtering and Sorting | FR-SC-B-010 Product Filtering and Sorting | FRS-B-040 to FRS-B-042 | 1st Sem (To Implement) | [design-spec](../specs/B2.2-product-filtering-and-sorting/design-spec.md) |
| B2.3 | Product Browsing | Supplier Store Browsing | FR-SC-B-011 Supplier Store Browsing | FRS-B-043 to FRS-B-045 | 1st Sem (To Implement) | [design-spec](../specs/B2.3-supplier-store-browsing/design-spec.md) |
| B3.1 | Product Selection | Product Details Price and Availability | FR-SC-B-013 Product Details Price and Availability | FRS-B-047 to FRS-B-049 | 1st Sem (To Implement) | [design-spec](../specs/B3.1-product-details-price-and-availability/design-spec.md) |
| B4.1 | Order Placement | Add Product and View Cart | FR-SC-B-015 Add Products and View Cart | FRS-B-052 to FRS-B-056 | 1st Sem (To Implement) | [design-spec](../specs/B4.1-add-product-and-view-cart/design-spec.md) |
| B4.2 | Order Placement | Quantity Removal and Fulfillment Choice | FR-SC-B-016 Quantity Removal and Fulfillment Choice | FRS-B-057 to FRS-B-059 | 1st Sem (To Implement) | [design-spec](../specs/B4.2-quantity-removal-and-fulfillment-choice/design-spec.md) |
| B4.3 | Order Placement | Delivery Information | FR-SC-B-017 Delivery Information | FRS-B-060 to FRS-B-063 | 1st Sem (To Implement) | [design-spec](../specs/B4.3-delivery-information/design-spec.md) |
| B4.4 | Order Placement | Review Confirm and Place Orders | FR-SC-B-018 Review Confirm and Place Orders | FRS-B-064 to FRS-B-070 | 1st Sem (To Implement) | [design-spec](../specs/B4.4-review-confirm-and-place-orders/design-spec.md) |
| B4.5 | Order Placement | Cash Payment | FR-SC-B-019 Cash Payment | FRS-B-071 to FRS-B-074 | 1st Sem (To Implement) | [design-spec](../specs/B4.5-cash-payment/design-spec.md) |
| B4.6 | Order Placement | Order Confirmation | FR-SC-B-021 Order Confirmation | FRS-B-077 to FRS-B-078 | 1st Sem (To Implement) | [design-spec](../specs/B4.6-order-confirmation/design-spec.md) |
| B5.1 | Order Management | Order and Payment Status | FR-SC-B-022 Order and Payment Status | FRS-B-079 to FRS-B-084 | 1st Sem (To Implement) | [design-spec](../specs/B5.1-order-and-payment-status/design-spec.md) |
| B5.2 | Order Management | Cancellation | FR-SC-B-023 Cancellation | FRS-B-085 to FRS-B-090 | 1st Sem (To Implement) | [design-spec](../specs/B5.2-cancellation/design-spec.md) |
| B5.3 | Order Management | Receipt Confirmation and Automatic Completion | FR-SC-B-024 Receipt Confirmation and Automatic Completion | FRS-B-091 to FRS-B-094 | 1st Sem (To Implement) | [design-spec](../specs/B5.3-receipt-confirmation-and-automatic-completion/design-spec.md) |
| B5.4 | Order Management | Fulfillment Updates and Exceptions | FR-SC-B-025 Fulfillment Updates and Exceptions | FRS-B-095 to FRS-B-098 | 1st Sem (To Implement) | [design-spec](../specs/B5.4-fulfillment-updates-and-exceptions/design-spec.md) |
| B5.5 | Order Management | Order History | FR-SC-B-027 Order History | FRS-B-102 to FRS-B-103 | 1st Sem (To Implement) | [design-spec](../specs/B5.5-order-history/design-spec.md) |
| B6.1 | Notification Management | Buyer Notifications | FR-SC-B-030 Buyer Notifications | FRS-B-110 to FRS-B-113 | 1st Sem (To Implement) | [design-spec](../specs/B6.1-buyer-notifications/design-spec.md) |
| B7.1 | Complaint and Returns | Problem Report Submission and Viewing | FR-SC-B-031 Problem Report Submission and Viewing | FRS-B-114 to FRS-B-120 | 1st Sem (To Implement) | [design-spec](../specs/B7.1-problem-report-submission-and-viewing/design-spec.md) |
| S1.1 | Login and Registration | Supplier Registration | FR-SC-S-001 Supplier Registration | FRS-S-001 to FRS-S-009 | 1st Sem (To Implement) | [design-spec](../specs/S1.1-supplier-registration/design-spec.md) |
| S1.2 | Login and Registration | Login and Email Code Verification | FR-SC-S-004 Login and Email Code Verification | FRS-S-013 to FRS-S-017 | 1st Sem (To Implement) | [design-spec](../specs/S1.2-login-and-email-code-verification/design-spec.md) |
| S1.3 | Login and Registration | Forgot and Reset Password | FR-SC-S-005 Forgot and Reset Password | FRS-S-018 to FRS-S-021 | 1st Sem (To Implement) | [design-spec](../specs/S1.3-forgot-and-reset-password/design-spec.md) |
| S1.4 | Login and Registration | Logout | FR-SC-S-006 Logout | FRS-S-022 to FRS-S-023 | 1st Sem (To Implement) | [design-spec](../specs/S1.4-logout/design-spec.md) |
| S1.5 | Login and Registration | Profile and Password Changes | FR-SC-S-007 Profile and Password Changes | FRS-S-024 to FRS-S-027 | 1st Sem (To Implement) | [design-spec](../specs/S1.5-profile-and-password-changes/design-spec.md) |
| S2.1 | Store Management | Store Setup and Publication | FR-SC-S-010 Store Setup and Publication | FRS-S-033 to FRS-S-039 | 1st Sem (To Implement) | [design-spec](../specs/S2.1-store-setup-and-publication/design-spec.md) |
| S2.2 | Store Management | Cash Payment Settings | FR-SC-S-011 Cash Payment Settings | FRS-S-040 to FRS-S-042 | 1st Sem (To Implement) | [design-spec](../specs/S2.2-cash-payment-settings/design-spec.md) |
| S3.1 | Delivery Management | Delivery Setting and Capacity | FR-SC-S-026 Delivery Settings and Capacity | FRS-S-092 to FRS-S-096 | 1st Sem (To Implement) | [design-spec](../specs/S3.1-delivery-setting-and-capacity/design-spec.md) |
| S4.1 | Product Management | Categories and Specification | FR-SC-S-015 Categories and Specifications | FRS-S-056 to FRS-S-059 | 1st Sem (To Implement) | [design-spec](../specs/S4.1-categories-and-specification/design-spec.md) |
| S4.2 | Product Management | Product Creation and Images | FR-SC-S-013 Product Creation and Images | FRS-S-045 to FRS-S-051 | 1st Sem (To Implement) | [design-spec](../specs/S4.2-product-creation-and-images/design-spec.md) |
| S4.3 | Product Management | Product Changes and Removal | FR-SC-S-014 Product Changes and Removal | FRS-S-052 to FRS-S-055 | 1st Sem (To Implement) | [design-spec](../specs/S4.3-product-changes-and-removal/design-spec.md) |
| S4.4 | Product Management | Price Inventory and Availability | FR-SC-S-016 Price Inventory and Availability | FRS-S-060 to FRS-S-064 | 1st Sem (To Implement) | [design-spec](../specs/S4.4-price-inventory-and-availability/design-spec.md) |
| S5.1 | Order Management | Order Visibility | FR-SC-S-018 Order Visibility | FRS-S-067 to FRS-S-069 | 1st Sem (To Implement) | [design-spec](../specs/S5.1-order-visibility/design-spec.md) |
| S5.2 | Order Management | Acceptance and Decline | FR-SC-S-019 Acceptance and Decline | FRS-S-070 to FRS-S-073 | 1st Sem (To Implement) | [design-spec](../specs/S5.2-acceptance-and-decline/design-spec.md) |
| S5.3 | Order Management | Cancellation Request | FR-SC-S-021 Cancellation Requests | FRS-S-078 to FRS-S-081 | 1st Sem (To Implement) | [design-spec](../specs/S5.3-cancellation-request/design-spec.md) |
| S5.4 | Order Management | Preparation and Ready Status | FR-SC-S-020 Preparation and Ready Status | FRS-S-074 to FRS-S-077 | 1st Sem (To Implement) | [design-spec](../specs/S5.4-preparation-and-ready-status/design-spec.md) |
| S5.5 | Order Management | Supplier Failure Records | FR-SC-S-022 Supplier Failure Records | FRS-S-082 to FRS-S-085 | 1st Sem (To Implement) | [design-spec](../specs/S5.5-supplier-failure-records/design-spec.md) |
| S6.1 | Delivery Management | Dispatch Delivery and Privacy | FR-SC-S-027 Dispatch Delivery and Privacy | FRS-S-097 to FRS-S-100 | 1st Sem (To Implement) | [design-spec](../specs/S6.1-dispatch-delivery-and-privacy/design-spec.md) |
| S6.2 | Delivery Management | Failed Delivery and Redelivery | FR-SC-S-028 Failed Delivery and Redelivery | FRS-S-101 to FRS-S-105 | 1st Sem (To Implement) | [design-spec](../specs/S6.2-failed-delivery-and-redelivery/design-spec.md) |
| S6.3 | Delivery Management | Cash Collection | FR-SC-S-029 Cash Collection | FRS-S-106 to FRS-S-109 | 1st Sem (To Implement) | [design-spec](../specs/S6.3-cash-collection/design-spec.md) |
| S6.4 | Delivery Management | Pickup Handover and Expiry | FR-SC-S-030 Pickup Handover and Expiry | FRS-S-110 to FRS-S-112 | 1st Sem (To Implement) | [design-spec](../specs/S6.4-pickup-handover-and-expiry/design-spec.md) |
| S7.1 | Order Management | Completed and Previous Orders | FR-SC-S-023 Completed and Previous Orders | FRS-S-086 to FRS-S-087 | 1st Sem (To Implement) | [design-spec](../specs/S7.1-completed-and-previous-orders/design-spec.md) |
| S7.2 | Order Management | Timer Testing | FR-SC-S-025 Timer Testing | FRS-S-090 to FRS-S-091 | 1st Sem (To Implement) · Restriction: Testing Only | [design-spec](../specs/S7.2-timer-testing/design-spec.md) |
| S8.1 | Notification Management | Supplier Notifications | FR-SC-S-034 Supplier Notifications | FRS-S-119 to FRS-S-122 | 1st Sem (To Implement) | [design-spec](../specs/S8.1-supplier-notifications/design-spec.md) |
| S9.1 | Complaints and Returns | View Problem Reports | FR-SC-S-035 View Problem Reports | FRS-S-123 to FRS-S-126 | 1st Sem (To Implement) | [design-spec](../specs/S9.1-view-a-problem-report/design-spec.md) |

## 5. Not in Release 1

These SRS v7 buyer and supplier subcomponents are not built in Release 1. The label is copied from the SRS. The user's working names for them are "Release 2" items; the exact label mapping is decision D-013.

| SRS v7 subcomponent | Name | SRS v7 release label |
|---|---|---|
| FR-SC-B-003 | Suspended Account Access | 2nd Sem (To Implement) |
| FR-SC-B-007 | Download Account Data | Future Release (Not Scheduled) |
| FR-SC-B-008 | Account Deletion | Future Release (Not Scheduled) |
| FR-SC-B-012 | Suspended Supplier Stores | 2nd Sem (To Implement) |
| FR-SC-B-014 | Flag Incorrect Product Information | Future Release (Not Scheduled) |
| FR-SC-B-020 | Online Payment | Live Payment (Schedule Pending) |
| FR-SC-B-026 | Replacement and Refund Processing | Future Build (Schedule Pending) |
| FR-SC-B-028 | Reviews and Ratings | Future Release (Not Scheduled) |
| FR-SC-B-029 | Buyer Messaging and Blocking | Future Release (Not Scheduled) |
| FR-SC-B-032 | Resolution and Returns | Future Build (Schedule Pending) |
| FR-SC-S-002 | Optical Character Recognition (OCR) | 2nd Sem (To Implement) |
| FR-SC-S-003 | Administrative Account Decisions | 2nd Sem (To Implement) |
| FR-SC-S-008 | Download Account Data | Future Release (Not Scheduled) |
| FR-SC-S-009 | Account Deletion | Future Release (Not Scheduled) |
| FR-SC-S-012 | Live Payment Connection | Live Payment (Schedule Pending) |
| FR-SC-S-017 | Flagged Products | Future Release (Not Scheduled) |
| FR-SC-S-024 | Customer Reviews and Replies | Future Release (Not Scheduled) |
| FR-SC-S-031 | Overall Capacity Limits | Future Build (Schedule Pending) |
| FR-SC-S-032 | Proof of Delivery Collection | Not Planned |
| FR-SC-S-033 | Supplier Messaging and Blocking | Future Release (Not Scheduled) |
| FR-SC-S-036 | Report Decisions and Remedies | Future Build (Schedule Pending) |


Also not in Release 1:

- **All administrator functions** (FR-SC-A-001 to FR-SC-A-013, SRS label "2nd Sem (To Implement)"). The guide's mobile-first setup does not create an Admin web project in Release 1.
- **Messaging.** SRS v7 keeps it at Future Release (Not Scheduled). The SDD guide (1F, Step 1) asks to record messaging as "pending for R1 after the core order flow works". These two do not agree; see decision D-009. Until it is decided, the frontend hides every Messages tab and "Message supplier" link (navigation.md G-21).
- **Replacement, refunds and return shipping** (FR-SC-B-026, FR-SC-B-032, FR-SC-S-036; Manual BR-048, BR-049, BR-089 to BR-095, BR-124).
- **Reviews and ratings**, **flags**, **download my data** and **account deletion** (see the table above).

## 6. Exclusions (not built in any planned release)

| Item | Source |
|---|---|
| Proof of delivery in the app (signature or photo). It stays with the supplier's own process. | SRS FR-SC-S-032 "Not Planned"; Manual BR-085; Prioritization v3, section D |
| Project Costing | SRS v7 Revision Notes; HTA v10.0 (old goal B16 and BR-025 to BR-036 removed) |
| Verification of certifications or clearances | Manual BR-122 |
| Guest (signed-out) flows | HTA v10.0, Notes for B2 ("user decision, Oct 12") |
| AI-assisted estimation, recommendations and analytics | Project Context v4, specific problem 7, lists them. SRS v7 has no functional requirement for them, so they are not in scope. (Team note: on hold.) |

## 7. Pending items inside Release 1

These are not decided yet. They are tracked in [decisions.md](baseline/decisions.md) and must not be guessed in the build.

- SRS v7 "Pending decisions and evidence" list: search test data and timing, deadline recovery, complaint contact and notice wording, retention and policy decisions, Manual footer version.
- SRS items marked "Pending Approval" or "Pending Definition and Approval" (for example the touch target size for NFRS-038 and the accessibility test owner).
- Screen gaps found in the design specs: style-guide.md Part A section 11 and Part C, and navigation.md G-01 to G-22.

## 8. Success criteria

The sources do not set a numeric success target, so none is given here.

What the sources do set:

- Charter Milestone 4 (Testing Phase) lists a Functional Test Plan, a Non-Functional Test Plan and a System Usability Scale (SUS) questionnaire, results and summary. No target score is stated.
- SRS v7 NFR-SC-009 to NFR-SC-016 set usability, state and accessibility checks for Release 1 (navigation, error feedback, consistent state names, input kept, action feedback, loading and empty states, test labels, accessibility).

Proposed working rule for this documentation phase (needs Lead approval): Release 1 frontend is ready for Phase 5 when every Release 1 screen in the design specs is built with its states, and every Release 1 acceptance criterion in [traceability.md](baseline/traceability.md) has a planned check that later passes with recorded evidence.

## 9. Dependencies

| Dependency | Owner | Status |
|---|---|---|
| API contracts for each screen action (feature tech-spec.md, API sections) | Backend Developer | Not written. Out of scope for this part. Frontend uses agreed mocks until then. |
| Database plan (data.md, tech-spec.md database sections) | Database Developer | Not written. Out of scope for this part. |
| architecture.md and security.md | Backend Developer, with Database | Not written. Out of scope for this part. |
| Figma fixes listed in style-guide.md Part C | Frontend / UI/UX | Open |
| Sources not yet registered in sources.md: SRS v7, System Components list, Sticker Sheet v1, High Fidelity v5, System Model v3, Technology Stack, Component Mapping, Tech-Aligned Prioritization, checklists, Privacy Policy v2, Terms v2 | Project Lead | Open (decision D-008) |
| Feature spec.md, plan.md, tasks.md and verification.md per feature | Project Lead | Not started |

## 10. Links

- Source register: [baseline/sources.md](baseline/sources.md)
- Source alignment: [baseline/source-alignment.md](baseline/source-alignment.md)
- Decisions and conflicts: [baseline/decisions.md](baseline/decisions.md)
- Traceability: [baseline/traceability.md](baseline/traceability.md)
- Shared rules: [constitution.md](constitution.md)
- Style guide and design specs: [style-guide.md](style-guide.md)
- Navigation map: [navigation.md](navigation.md)
