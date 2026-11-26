# Source copy: Business Rules and Policies Manual v5

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



> Markdown copy of a source file for the CANVAS SDD docs. Everything below the line is the source text, converted as-is. It is not a summary and adds no requirements. If this copy and the original file differ, the original file governs.
>
> - **Original file (as uploaded):** `Canvas Business Rules and Policies Manual-v5.7.11.2026 3.docx`
> - **Version and date in the filename:** v5, 7.11.2026
> - **Version and date stated inside the file:** Document Control says Version 1.15, Date Prepared Nov 3, 2026, Status Draft, Reviewed By Pending, Approved By Pending. The page header says "BRPM-CAN-001 v1.8".
> - **SHA-256 of the uploaded file:** `644745144af17399d313e97d389c20c83e3783c480e5adcd3adc0e0e87b24025`
> - **Converted:** Nov 16, 2026 (pandoc and a table clean-up script; text checked word-for-word against the original, no words missing)
> - **Review status:** Collected, converted to Markdown. Not yet read for alignment. No approval is claimed.
>
> **Conversion notes**
>
> - The page header text ("Canvas Business Rules and Policies Manual · BRPM-CAN-001 v1.8 · Page") and its logo image are not part of the body and are only recorded here.
> - The Table of Contents is kept as text with its page numbers.
> - In the rule index and the open-items list, the source itself has no space between some parts (for example "**BR-001**Rule 1.1.1Automatic approval..."). This is how the text is stored in the file; it was not changed.
> - Headings keep the Word heading levels (Heading 1 to 4).
> - Word tables with merged cells were turned into plain Markdown tables: the merged text sits in the first cell and the cells it covered are left blank. Line breaks inside a cell are shown as `<br>`. Cell colours, fonts, highlights, column widths and page layout are not kept.

---

**Business Rules and Policies Manual**

Canvas: Construction Supply Ordering and Management Application

## Document Title

| **Canvas Business Rules and Policies Manual** | BRPM-CAN-001 | Nov 3, 2026 |
|-----------------------------------------------|--------------|-------------|

## Document Control

| **Document Control** |                                                                                                                                                                                               |
|----------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Project Name:**    | Canvas: Construction Supply Ordering and Management Application                                                                                                                               |
| **Document ID:**     | BRPM-CAN-001                                                                                                                                                                                  |
| **Version:**         | 1.15                                                                                                                                                                                          |
| **Status:**          | Draft                                                                                                                                                                                         |
| **Prepared By:**     | Business Analysis Team                                                                                                                                                                        |
| **Date Prepared:**   | Nov 3, 2026                                                                                                                                                                                   |
| **Source Document:** | Canvas Business Rules Catalog BRC-CAN-001 v1.2 (Oct 23, 2026); this manual (v1.15) differs from it in the rules listed in the Change History and prevails until the catalog is updated (S3.3) |
| **Reviewed By:**     | Pending                                                                                                                                                                                       |
| **Approved By:**     | Pending                                                                                                                                                                                       |

## Table of Contents

**Preliminary Matters** 4

> P1. Introduction 4
>
> P2. Purpose and Objectives 4
>
> P3. Scope and Applicability 4
>
> P4. Definitions and Interpretation 7
>
> P5. General Principles and Governance 9

**Substantive Rules** 10

> Article I. Accounts, Eligibility and Access 10
>
> Section 1.1. Approval of accounts 10
>
> Section 1.2. Supplier registration 10
>
> Section 1.3. Buyer registration 11
>
> Section 1.4. Contact between buyers and suppliers 11
>
> Article II. Product Listings and Inventory 13
>
> Section 2.1. Product categories and item types 13
>
> Section 2.2. Product specifications 13
>
> Section 2.3. Other listing details 14
>
> Section 2.4. Packs and sale units 15
>
> Section 2.5. Stock 15
>
> Section 2.6. Changes to products and stores 16
>
> Article III. Pricing 17
>
> Section 3.1. Prices 17
>
> Article IV. Order Placement 21
>
> Section 4.1. Creating orders 21
>
> Section 4.2. Changes after Place Order 21
>
> Section 4.3. Order summary 22
>
> Article V. Order Acceptance and Fulfillment 23
>
> Section 5.1. Supplier acceptance 23
>
> Section 5.2. Deadlines and failures after acceptance 24
>
> Section 5.3. Replacement after a failed or declined order 24
>
> Section 5.4. Order and payment statuses 25
>
> Section 5.5. Completing an order 25
>
> Section 5.6. Notifications 25
>
> Article VI. Payment 27
>
> Section 6.1. Payment methods 27
>
> Section 6.2. Online payment window and status 27
>
> Section 6.3. Cash payments 28
>
> Section 6.4. Live payment 29
>
> Article VII. Delivery and Pickup 31
>
> Section 7.1. Delivery arrangements 31
>
> Section 7.2. Service areas, addresses and delivery fees 31
>
> Section 7.3. Delivery limits 32
>
> Section 7.4. Delivery deadlines and failed attempts 33
>
> Section 7.5. Proof of delivery 34
>
> Section 7.6. Pickup 34
>
> Article VIII. Cancellation and Refunds 35
>
> Section 8.1. Cancellation by the buyer 35
>
> Section 8.2. Refunds 35
>
> Section 8.3. Buyer-caused failures and failed refunds 36
>
> Article IX. Problem Reports and Reviews 38
>
> Section 9.1. Reporting a problem 38
>
> Section 9.2. Handling of reports in the first build 38
>
> Section 9.3. Reviews 39
>
> Section 9.4. Return shipping 40
>
> Article X. Data Privacy and Security 41
>
> Section 10.1. Sign-in 41
>
> Section 10.2. Access to personal data 41
>
> Section 10.3. Account deletion and personal data 41
>
> Section 10.4. Security 41
>
> Article XI. Administration and Team-Prepared Data 43
>
> Section 11.1. Administrator functions (2nd Semester) 43
>
> Section 11.2. Team-prepared data 43
>
> Section 11.3. Testing aids 44
>
> Article XII. Scope, Approval and Legal Position 45
>
> Section 12.1. First-version scope 45
>
> Section 12.2. Approval of scope changes 45
>
> Section 12.3. Legal position 45

**Supplementary Matters** 46

> S1. Exceptions and Special Cases 47
>
> S2. Compliance, Violations and Enforcement 48
>
> S3. Rule Amendments and Version Control 48
>
> S4. References 49

**Appendices** 49

> Appendix A. Cross-Reference of Rule Identifiers 51
>
> Appendix B. Assumptions and Unresolved Decisions 54
>
> Appendix C. Scenarios 57

# PRELIMINARY MATTERS

## **P1. Introduction**

Canvas is a proposed construction supply ordering and management application. It brings homeowners of construction materials and hardware retailers together in one place: homeowners set their delivery address, find products from retailers that deliver to them, and place orders that each supplier accepts, prepares and delivers on its own.

Canvas responds to the general problem stated in the project: how the fragmented process of sourcing, ordering and delivering construction materials between buyers and suppliers can be made more convenient and efficient through a centralized ordering and management application. The application has a buyer module and a supplier module, built in the first semester, and an administrator module, built in the second semester.

This Business Rules and Policies Manual sets out the proposed business rules, operating policies and identified constraints that govern the processes covered by Canvas. It presents the same rules as the Canvas Business Rules Catalog (BRC-CAN-001 v1.2) in the form of a handbook: grouped into Articles and Sections, with each rule numbered for reading and keeping its original BR-### identifier for traceability.

## **P2. Purpose and Objectives**

This manual serves as a common reference for business analysis, system design, development, testing and later maintenance of Canvas. Its objectives are to:

- give one consistent set of business rules for Canvas's buyers, suppliers and administrators;

- state the limits and conditions that govern ordering, payment, delivery, cancellation, refunds and problem reports;

- serve as a reference for user stories, acceptance criteria and test cases;

- keep each rule traceable to its source, its release and the related user stories and acceptance criteria; and

- reduce ambiguity when requirements are read and when unusual cases occur.

## **P3. Scope and Applicability**

### **P3.1 Users and processes covered**

This manual covers the business rules for Canvas's buyers, suppliers and administrators: accounts, product listings, pricing, ordering, payment, delivery and pickup, cancellations, refunds, problem reports and reviews, privacy and security, and administration. It covers the first-semester prototype and records which rules wait for the second semester, the Second Build, live payment or Release 2.

**Proposal status.** Canvas is a business proposal, so every rule in this manual is a **proposal**. A rule becomes an approved business policy only after the Proponent approves it. Examples (names, prices, quantities) are made up for illustration and are labelled as such.

### **P3.2 Releases**

Every rule states when it applies, using one of the following release labels.

**(a)"1st Semester"** means built in the first-semester prototype ("First Build" in the user stories).

**(b)"2nd Semester"** means the administrator module (Charter components 4.1 to 4.6).

**(c)"Second Build"** means a later improvement to the buyer or supplier side; its semester is not yet fixed.

**(d)"Live Payment"** means the rule applies once real PayMongo payment replaces the simulated screens.

**(e)"Release 2"** means later work with no committed date.

**(f)"Not planned"** means deliberately left outside the app.

### **P3.3 Delimitations**

Canvas is limited to a smaller scale so that the first version can be completed and tested. "Release 2" means later work with no committed date. "Second semester" means the administrator functions only.

- **Homeowners and DIY buyers.** The primary users are homeowners and DIY buyers. Reason: bulk logistics are unvalidated, and most respondents were homeowners and retailers. Future: Release 2, after bulk delivery is researched. (How contractors and engineers are treated is still to be settled; see Appendix B.)

- **Hardware retailers as suppliers.** Suppliers are hardware retailers, not large distributors. Reason: no contact with large suppliers, and retailer-level respondents. Future: Release 2.

- **No bulk or negotiated orders.** Prices are fixed and listed. Quantities follow each supplier's stock and per-item delivery limit. Reason: time, and bulk delivery fees are not understood yet. Future: Release 2.

- **No request for quotation (RFQ).** Special requests go through messaging. Reason: follows from the exclusion of bulk and negotiated orders. Future: Release 2.

- **Delivery handled by suppliers.** No third-party courier, logistics or tracking service is used, as the client prefers. Each supplier sets its own areas, fee per zone, lead time and optional pickup. Future: Release 2, if a courier partner becomes available.

- **No bulky or specialized hauling.** Sand, gravel and aggregates, ready-mix concrete and heavy equipment are not sold, because they need truck hauling, load planning and weight-based fees. The first version covers 12 of the client's 13 categories. Future: Release 2.

- **No scheduled delivery, no split delivery and pickup.** Delivery is by lead time. An order is delivery or pickup, not both. Future: Release 2.

- **Proof of delivery is outside the app.** The app does not collect a photo or signature. Proof of delivery follows the supplier's own delivery procedures. In the app, the buyer confirms receipt, or the order completes after 72 hours. Future: not planned.

- **Returns are not arranged by Canvas.** Canvas provides no courier, reverse logistics or return tracking. When a problem that is the supplier's fault leads to a return of goods, Rule 9.4.1 says the supplier bears the return-shipping cost; the rule applies once supplier answers exist. Future: Second Build.

- **Whole-order acceptance only.** Suppliers accept or decline a whole supplier order. There is no partial acceptance or substitution. Future: Release 2.

- **No verification of certifications or clearances.** The app does not check ICC, PS or other marks and does not review business permits in the first build, because there is no government database access. RA 11967 Sec. 21 is the team's pointer on seller vetting; the text was only partly checked and section numbers are not confirmed. Future: Release 2, if verification sources become available.

- **Administrator functions.** All administrator functions, including account review, listing oversight, order monitoring, problem-report handling and reports, are built in the second semester.

- **Prototype payment.** Online payment is shown through simulated screens only, with cash on delivery and cash on pickup handled by the supplier. Future: live online payment and refunds after the provider's behavior is verified.

- **Scope changes.** Only the client may approve changes to the business proposal for the minimum viable product. The development team decides what it can build within the available time.

### **P3.4 Limitations**

The following constraints affected how far the first version of Canvas could be developed and validated.

**1. Project time.** The project runs within a limited timeframe alongside other courses, so the team prioritizes the core ordering process over secondary features.

**2. Client communication.** Feedback from the client was not always available within the ideal timeframe, so some decisions are based on the team's best judgment and are marked as pending confirmation.

**3. Respondents.** Most buyer respondents were homeowners, and most supplier respondents were hardware retailers, with one contractor and some medium-sized retailers. The survey covered user experience, not logistics or bulk purchasing.

**4. No logistics or large-supplier partners.** Their processes, delivery fees and bulk handling are not validated. The client prefers not to use third-party couriers, and retailers differ in vehicle and delivery capacity.

**5. Laws and verification.** The team follows RA 11967 (Internet Transactions Act) as a guide but has no access to government databases. Certification markings and clearances cannot be verified. A permit upload and a supplier terms agreement support seller credibility instead; the permit is stored but not reviewed, and accounts are approved automatically. The legal sufficiency of this approach is still to be confirmed with the adviser or counsel.

**6. Data and payment.** Real retailers are not yet signed up, so the app uses web-collected reference data (labelled with source and date) and synthetic test data. Online payment is simulated; PayMongo's live behavior has not been tested.

**7. Rules are prototype assumptions.** Time limits (such as 24 hours to accept an order or 72 hours to confirm receipt) and example prices and fees are the team's design choices or made-up test data, to be validated with real suppliers.

**8. Unhandled cases in the first build.** Buyer problem reports and disputes are recorded but not resolved, and supplier failures are stored but not reviewed, until the admin side exists. Auto-completed orders are an administrative status, not proof of receipt. Canvas cannot confirm that a delivery happened: an "Order not received" report records the buyer's claim but does not stop a supplier from falsely marking an order delivered or paid.

**9. Limits of the first-build safeguards.** Canvas cannot stop deals or payments arranged outside the app, and there is no "temporarily closed" switch for stores (unpublishing is the way to pause, Rule 2.6.2). Values added by suppliers are reviewed by the team only during testing, so two names for the same value may stay separate and the products may not be compared; merging values is for the 2nd Semester admin module. Canvas cannot stop a supplier that uses a different mobile number and email from reviewing its own products, or a supplier that lowers its stock to decline an order and raises it again later. A buyer that deletes its account and registers again starts with no buyer-side count. Canvas does not check that a permit expiry date is true.

**10. Accessibility and language (interim).** WCAG 2.2 Level AA is a reference for registration, search, cart, checkout and order status; Canvas makes no claim of conformance without a full evaluation. The app is in English for Release 1. The Terms and Privacy Notices are in plain English, with a short Filipino summary only if it is accurate; the summary never replaces the full text and is not treated as proof that the user understood it.

### **P3.5 Relationship to the Business Rules Catalog**

The Business Rules Catalog (BRC-CAN-001 v1.2) remains the register of 123 rules, with each rule's full field table and scenarios. This manual changes the arrangement and numbering. Since version 1.2 it carries the law-basis wording and the supplier-responsibility sentence of Rule 1.2.2; since version 1.3 it carries Rule 9.4.1 (BR-124) and the payment-retry wording; since version 1.4 it carries the decisions of the Oct 31, 2026 review and new Rules 5.2.4 (BR-125) and 5.6.1 (BR-126); since version 1.5 it carries 130 rules, with the decisions of the Oct 31 to Nov 1, 2026 review and new Rules 1.1.2 (BR-127), 1.3.2 (BR-130), 1.4.2 (BR-129) and 10.4.1 (BR-128); and since version 1.15 it carries 118 rules, because Rules BR-025 to BR-036 are removed. The catalog v1.2 differs from this manual in these points. Until the catalog is updated, this manual prevails (S3.3), and the Change History lists each difference. Otherwise rule statements are kept in the catalog's wording, and each rule is shown with its BR-### identifier. Appendix A maps every BR-### identifier to its rule number in this manual.

## **P4. Definitions and Interpretation**

### **P4.1 Definitions**

As used in this manual, the following terms have the meanings given below.

**P4.1.1"Buyer"** means a registered user who sets a delivery address, browses products and places orders. The first version is designed for homeowners and DIY buyers (Rule 12.1.1).

**P4.1.2"Supplier"** means a registered seller that sets up a store, lists products, accepts or declines orders and delivers its own orders. In the first version, suppliers are hardware retailers (Rule 12.1.1).

**P4.1.3"Administrator"** means a Canvas role for account review, product oversight, order monitoring and reports. All administrator functions are built in the second semester (Rule 11.1.1).

**P4.1.4"Canvas team"** means the project team that prepares the fixed data (categories, item types, specifications, location list) and tests the prototype.

**P4.1.5"Proponent (client)"** means the client of the business proposal. The Proponent approves the rules in this manual and changes to the business proposal (Rule 12.2.1).

**P4.1.6"Listing"** means a supplier's entry for one product, with its category, item type, required specifications, brand, condition, country of origin, pieces per pack, price, photos, stock and maximum deliverable quantity.

**P4.1.7"Item type"** means a kind of product within a category, defined by the Canvas team. Each item type has a team-defined list of required specifications (Rule 2.1.2).

**P4.1.8"Specification"** means a required detail of an item type. A number specification (such as length, diameter or thickness) is a number with a fixed unit; a choice specification (such as type, material, grade or finish) is a value picked from a list, to which suppliers may add values (Rules 2.2.2 and 2.2.3).

**P4.1.10"Pieces per pack"** means the number of pieces in one pack of a listing, a whole number of 1 or more. Items sold individually have 1 piece per pack. The listed price is the price of one pack (Rule 2.4.1).

**P4.1.11"Sale unit"** means the unit a listing is sold in (for example bag or pack of 100). Stock, order quantity and maximum deliverable quantity all use it (Rule 2.4.2).

**P4.1.13"Checkout"** means the step in which the buyer places the orders in the cart. One checkout creates one separate order for each supplier in the cart, and "order" in this manual means a supplier order unless stated otherwise (Rule 4.1.1).

**P4.1.14"Service area"** means the list of cities or municipalities a supplier delivers to, chosen from a fixed list (Rule 7.2.1).

**P4.1.15"Zone"** means a named group of areas in a supplier's service area with one delivery fee (Rule 7.2.1).

**P4.1.16"Lead time"** means the whole number of days, from 0 to 14, that a supplier needs to prepare an order. It is set once per supplier and locked for each order at Place Order (Rule 7.2.1).

**P4.1.17"Ready-by deadline"** means the supplier's lead time plus a 24-hour grace period, counted from acceptance, by which the order must be marked Ready for delivery or Ready for pickup (Rule 5.2.1).

**P4.1.18"Maximum deliverable quantity"** means the largest quantity of a product a supplier will deliver in one order; 0 means pickup only (Rule 7.3.1).

**P4.1.19"Order status and payment status"** means the two separate status lists of an order, given in Rule 5.4.1.

**P4.1.20"Supplier failure count"** means the count of a supplier's failures, defined in Rule 5.2.3. It is recorded only in the first build.

**P4.1.21"Problem report"** means a buyer's report of a wrong, missing or damaged item or a product defect (Article IX).

**P4.1.22"Recorded only"** means stored with status Submitted; nobody handles or resolves it in the first build.

**P4.1.23"Design choice"** means a value or rule decided by the team; no law or outside source sets it (Rule 12.3.2).

**P4.1.24"Buyer-side count"** means the count of a buyer's orders that ended as refused, not collected, payment short or buyer not reachable, defined in Rule 5.2.4. It is recorded only in the first build.

**P4.1.25"Unfinished order"** means an order in any status other than Completed, Cancelled, Declined or Expired, and a refused online-paid order until its payment status shows Refund pending (Rule 10.3.1). A refund hold (Rule 10.3.1) also blocks account deletion but does not make an order unfinished.

**P4.1.26"Status note"** means a time-stamped note shown on an order's current status for an in-between step, such as a failed first attempt or a pending cancellation request. It is derived from stored events and is not a status (Rule 5.4.1).

**P4.1.27"Completion-start time"** means the recorded Mark delivered time for a delivery order and the recorded hand-over time for a pickup order. Normal auto-complete runs 72 hours after it (Rules 5.5.1, 5.5.2), and 168 hours after it if a problem report is submitted while the order is Awaiting buyer confirmation (Rule 9.2.2). It does not change the 7-day and 60-day report windows (Rule 9.1.1).

### **P4.2 Interpretation**

Rule statements keep the wording of the Business Rules Catalog, which uses "must" and "cannot" rather than "shall" and "shall not". The following words and forms are read as stated.

**P4.2.1"Must"** states a mandatory requirement. It has the same meaning as "shall".

**P4.2.2"Cannot", "must not" and "never"** state a prohibition. They have the same meaning as "shall not".

**P4.2.3"May"** states a permitted action or choice; it is not required.

**P4.2.4"Should"** is not used in rule statements. It appears only in context notes to explain why a rule exists.

**P4.2.5"Subject to", "only if" and "only when"** mean the rule applies only when the stated condition is met.

**P4.2.6The present tense ("is", "are", "shows")** describes how Canvas behaves and is as binding as "must".

**P4.2.7"In the first build" and "in the first semester"** refer to the first-semester prototype only.

**P4.2.8"Made-up example"** marks an illustration only; its numbers are not real prices or fees.

**P4.2.9Time limits.** All time limits in this manual are counted in exact hours from the recorded time stamp of the event that starts them. One day means 24 hours, so N days is N × 24 hours, and a lead time of N days plus the 24-hour grace period is (N × 24) + 24 hours. Canvas uses one server clock: an action's recorded time is the server time when Canvas receives it, not the device time. Deadlines are calculated from stored time stamps and shown to the buyer and the supplier as a date and time in Philippine time (UTC+8). An action recorded at or before its deadline is on time, and automatic processing never overrides it at the same instant. Where a rule sets its own order for events at the same moment, that rule takes precedence; for example, under Rule 8.1.2 a cancellation request takes precedence over the ready-by deadline when both expire together. After the deadline, Canvas refuses the action and the automatic outcome applies, even if it has not yet run. A paused deadline (Rule 8.1.2) resumes with its remaining hours. Exception: orders are not expired while a payment result is unknown (Rule 6.2.1). Date-only checks, such as a permit expiry date, compare Philippine calendar dates. The fast-forward demo moves the same server clock and follows the same rules. After any downtime, overdue automatic outcomes run at once, in deadline order, with the original deadline and the processing time recorded. Before applying an outcome, the server checks the current state and any action recorded on time, and an on-time action always stands. Ties follow the specific rules (for example Rule 8.1.2); otherwise they follow the order in which the events were recorded. Each job is safe to retry and never applies an outcome twice, and deadlines are never extended for downtime.

### **P4.3 How each rule is written**

Articles group rules by subject, Sections group rules by process, and each rule is numbered by Article, Section and order (for example, Rule 2.4.1 is the first rule of Section 2.4 in Article II). Each rule shows:

- **Rule number, name and BR-### identifier.** The BR-### identifier is the stable reference used in user stories, acceptance criteria and test cases. If a rule moves to another section, its rule number changes but its BR-### identifier does not.

- **Rule statement.** The rule itself, in the catalog's wording.

- **Context.** Why the rule exists.

- **Rule details.** Short paragraphs below the rule giving its source, where it applies, its exceptions, its release and priority, its related references and remarks. A detail whose value is "None" is left out.

Priorities (Must, Should, Could) are proposed by the Business Analysis Team and are not yet confirmed. Must means the process does not work without the rule; Should means it is important but the process still works; Could means deferred or optional. Scenarios (use cases, edge cases and human errors) are collected in Appendix C.

## **P5. General Principles and Governance**

- **Proposals until approved.** Every rule in this manual is a proposal until the Proponent approves it. No rule is an approved business policy while a related item in Appendix B is open.

- **Release first.** Each rule applies only in the release it names. A rule labelled 2nd Semester, Second Build, Live Payment or Release 2 does not apply to the first-semester prototype.

- **Sources are labelled.** Each rule names its source: a client or user decision, a design choice, or a law or other source with its verification label (Verified, Partially verified or Not found).

- **Law and legal rights.** Time limits, counts and windows are Canvas design choices unless a law is named, and laws are cited only for outcomes (Rule 12.3.2). The app's reporting windows do not limit a buyer's legal rights (Rule 9.1.4). Canvas does not describe its rules as legally compliant; legal questions are listed in Appendix B for the adviser or counsel.

- **Scope changes.** Only the client may approve changes to the business proposal for the minimum viable product. The development team decides what it can build within the available time (Rule 12.2.1).

- **Made-up examples.** Prices, fees, names and quantities used as examples are made up and labelled as such (Rule 11.3.1).

- **Traceability.** Rules are referred to by their BR-### identifiers in other project documents. BR-### numbers are never reused; a rule that is dropped keeps its number and is marked as dropped.

# SUBSTANTIVE RULES

## **Article I. Accounts, Eligibility and Access**

9 rules

Who may use Canvas and what each role must do before it can act: registration, the documents and agreements a supplier provides, and who may contact whom. Because the admin side is built in the second semester, the first build approves accounts automatically.

### **Section 1.1. Approval of accounts**

#### **Rule 1.1.1. Automatic approval of accounts, stores and listings** BR-001

In the first semester, buyer accounts, supplier accounts, stores and product listings are approved automatically, with no review by an administrator.

> **Context.** The admin module is built in the second semester, so nobody can review applications in the first build. Automatic approval lets the team test the full buyer and supplier flow now. It is a prototype shortcut, not a final policy.
>
> **Source.** Design choice (team) (user decision, Oct 22, 2026). Law context: RA 11967 Sec. 21(b) asks e-marketplaces for merchant identity details before listing, so far as practicable (Partially verified; Supreme Court E-Library copy, implementing rules not read).
>
> **Applies to.** Every new buyer and supplier registration, store and listing in the first build.
>
> **Exceptions.** Rejecting or suspending accounts comes with the admin module (2nd Semester).
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.1, 4.3; US-S-001: AC-S-004, AC-S-008; 2nd Semester ACs: AC-S-009 to AC-S-012, AC-S-021, AC-B-013; registration complete screens: US-B-001: AC-B-214; US-S-001: AC-S-160.
>
> **Remarks.** Review of applications is deferred to the administrator module (2nd Semester). The first build is not described as compliant; the adviser is asked whether this phasing is acceptable (see Appendix B).

#### **Rule 1.1.2. Mobile number and email: formats and one account each** BR-127

Registration accepts a Philippine mobile number as 09XXXXXXXXX or +639XXXXXXXXX. Spaces and dashes are removed before the check, and the number is stored as +639XXXXXXXXX. A number written 639XXXXXXXXX without the plus, and any other format, is refused. Emails are trimmed and compared ignoring capitals. Each normalized mobile number and each normalized email can belong to only one account across both roles (buyer and supplier). Canvas checks this on the server at registration and on every change of contact details. Mobile numbers are not verified in Release 1, so a mobile number change needs no code. A changed email is saved only after a code sent to the new email is verified and the uniqueness check passes. The old email gets a notice without the code; in the prototype this is an in-app notice labelled simulated. A new email-change attempt cancels any earlier change code. The 5-minute expiry and the rate limits of Rule 10.4.1 apply. When an account is deleted, its number and email are freed. The store contact number is separate: it must be a Philippine mobile number in the same formats, stored as +639XXXXXXXXX, and the uniqueness check does not apply to it.

> **Context.** Email now carries every one-time code (Rule 10.1.1), so a mistyped email would lock a user out, and two accounts with the same contact would weaken the self-review check (Rule 9.3.1).
>
> **Source.** Design choice (team) (Manual review R1, U-27, email-change decision, Oct 31, 2026; applied in v1.5, Nov 1, 2026). Whether one person may hold both a buyer and a supplier account with shared contacts is an adviser question (U-27). Revised Nov 1, 2026 (Manual v1.8: store contact number is mobile only, at the user's request).
>
> **Applies to.** All buyer and supplier accounts.
>
> **Exceptions.** An exception for shared contacts only if the adviser confirms a legitimate need.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-001, US-B-005, US-S-001, US-S-005; ACs updated in the US-AC file (manual v1.5).
>
> **Remarks.** Known limitation: a person who wants both a buyer and a supplier account needs different contact details for each. Registration still says that an email or number is already in use (Rule 10.1.2 remark); this is protected by rate limits and is to be revisited before implementation.

### **Section 1.2. Supplier registration**

#### **Rule 1.2.1. Business permit upload at supplier registration** BR-002

A supplier must upload a business permit (PDF, PNG or JPEG, with an expiry date not earlier than today) to register. Canvas stores the permit but does not review or verify it in the first build. Each permit upload needs an expiry date that is not earlier than today. Canvas stores the date entered by the supplier and treats the permit as expired from the next Philippine calendar date after it. Canvas sends the supplier one reminder 30 days before the expiry date, or at once if 30 days or fewer are left at upload (including an upload on the expiry date itself), only while that permit is the current one. When the permit expires, Canvas shows the supplier a notice to upload a new permit and sends one in-app notification, with no repeats. The supplier may upload a new permit and expiry date at any time; the new one becomes current and clears the notice, and earlier permits are kept. Only the supplier sees these notices. In Release 1 an expired permit does not block publishing, the store or its orders. Review and enforcement are for the 2nd Semester admin module. The business permit is the required document in Release 1. Canvas stores it but does not verify it, so storing it does not show that the supplier is legitimate. The store shows "Business permit on file" with the note "Not verified by Canvas". Once the permit has expired, the label changes to "Business permit expired" and nothing is blocked; a new upload restores "Business permit on file". The label never shows the permit number, the expiry date or the file. Store pages also carry the notice "Test prototype: suppliers are not verified by Canvas" (interim, U-03). A BIR Certificate of Registration is not collected in Release 1 (U-23).

> **Context.** Canvas has no access to government databases, so it cannot check a permit. Collecting the permit still gives a record of what the supplier claims and prepares for review once the admin module exists.
>
> **Source.** Law basis: RA 11967 Sec. 21(b), which asks e-marketplaces for identity details before listing: a government ID for individuals or business registration documents for businesses, plus address and contact details (Partially verified; Supreme Court E-Library copy, implementing rules not read). Design choice: using the business permit as the document, its file types and the expiry check (user decision, Oct 22, 2026). Revised Oct 31, 2026 (Manual review L20). Revised Nov 1, 2026 (Manual v1.5: N2, adviser sheet A2; permit label and notice).
>
> **Applies to.** Every supplier registration.
>
> **Exceptions.** Review of permits by an administrator comes with the admin module (2nd Semester).
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.1; US-S-001: AC-S-003, AC-S-005, AC-S-014.
>
> **Remarks.** The permit is not checked against any government record. Review is deferred to the administrator module (2nd Semester). Sec. 21(b) also lists a government ID for individuals, an address and contact details, which this rule does not collect (see Appendix B, U-23). The 30-day reminder is a team-set choice, not an industry standard. Canvas does not check that the entered expiry date is true.

#### **Rule 1.2.2. Supplier terms agreement** BR-003

A supplier must accept the supplier terms agreement at registration. Canvas records the acceptance with its date and time and tells the supplier that Canvas does not verify certifications or clearances. In the agreement the supplier is responsible for the accuracy of its listings, the quality and conformity of its products, and its permits and clearances, to the extent attributable to the supplier and subject to applicable law. The agreement does not remove Canvas's own legal duties. The supplier also confirms that it owns, or has permission to use, all listing text and images, and that images accurately represent the listed product; a manufacturer image is allowed if it is authorized and accurate, and misleading images are prohibited. The exact terms wording goes to the adviser. The acceptance is recorded with its version (Rule 1.3.2).

> **Context.** The certification field was dropped because Canvas cannot verify marks such as ICC or PS. The terms agreement puts the duty on the supplier to sell only what it may legally sell.
>
> **Source.** Design choice (team) (user decision 11, Oct 22, 2026). Law basis: RA 11967 Sec. 23 and 25 (a merchant answers for goods matching their description and is primarily liable to the buyer) and Sec. 26 (good-faith reliance on supplier representations and documents, which needs evidence of reasonable effort to check them) (Partially verified; Supreme Court E-Library copy, implementing rules not read). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 4, L3).
>
> **Applies to.** Every supplier registration.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.1; US-S-001: AC-S-013, AC-S-006.
>
> **Remarks.** Draft clauses are in the file "Canvas Supplier Terms and Agreement draft clauses 25.10.2026.md". An agreement cannot remove Canvas's own duties under RA 11967 Sec. 21, 26 and 27. Checking of permits is deferred to the administrator module (2nd Semester). Whether the agreement is enough is an adviser question (see Appendix B).

#### **Rule 1.2.3. Store setup before products** BR-005

A supplier can add products only after its store setup is complete, and a store can be published only when every required store field is filled. The required fields are: store name, store address from the fixed location list, store contact number, fulfillment type (delivery, pickup or both), delivery settings if delivery is offered (service areas, zone fees and lead time), and a business permit on file. The logo, banner, description and opening hours are optional. The server checks the required fields before publishing.

> **Context.** A product page without store, delivery and pickup details leaves buyers unable to order, so store setup comes first.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: N3/G6).
>
> **Applies to.** All suppliers.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.2, 3.3; US-S-007: AC-S-047; US-S-009: AC-S-057.

### **Section 1.3. Buyer registration**

#### **Rule 1.3.1. Terms and Privacy Notice agreement for buyers** BR-004

A buyer account is created only after the buyer ticks the Terms and Privacy Notice agreement. The agreement, the date of birth check and the recorded version follow Rule 1.3.2.

> **Context.** Canvas collects names, addresses and phone numbers. The buyer must agree to how that data is used before an account exists.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: L3).
>
> **Applies to.** Every buyer registration.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.1; US-B-001: AC-B-006.
>
> **Remarks.** The Terms and Privacy Notice texts are not yet written.

#### **Rule 1.3.2. Terms, Privacy Notice, versions and age** BR-130

Before any personal data is collected, buyers and suppliers see a Privacy Notice. The notices and Terms are linked on the registration forms (before any field, including the permit upload), in account settings and in the app footer. Each Privacy Notice states at least the purpose, the data collected, the retention period (pending the adviser, U-05), the data-subject rights and a privacy contact. The buyer Terms cover at least orders and payment, cancellation and refunds, delivery and pickup, report windows, complaints that are recorded only, reviews, account deletion, that the order summary is not an invoice, and that payment is simulated in the prototype. The team drafts all texts and the adviser reviews them before implementation. Each acceptance records the text version and the time, for buyers and suppliers. After a material change, the user accepts the new version at the next sign-in, and earlier acceptances are kept. Each order records the Terms and Privacy Notice versions accepted at Place Order and continues under them. A user who refuses a new version cannot place new orders (a buyer) or receive new orders (the supplier's store is hidden, as in Rule 2.6.2), but can finish open orders and see history. Registrants enter their date of birth; anyone under 18 sees the error "You must be 18 or older to register" and cannot register, and a business supplier registers through an adult representative (provisional; user decision Nov 5, 2026 replacing the 18+ tick). One tick box reads "I agree to the Terms and have read the Privacy Notice" (provisional). This list is the team's minimum content, not a claim of Data Privacy Act compliance.

> **Context.** Users must know what data Canvas collects and what they agree to before they register, and an order must stay under the text its user accepted.
>
> **Source.** Design choice (team) (Manual review L3, U-21, E1 to E5, Oct 31, 2026; Batch 5 item 3, Nov 1, 2026; applied in v1.5). INTERIM: the 18+ requirement, the single tick box and whether changed Terms need fresh agreement are adviser questions (U-30, U-33).
>
> **Applies to.** All buyers and suppliers.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-001: AC-B-006; US-S-001: AC-S-013; ACs updated in the US-AC file (manual v1.5).
>
> **Remarks.** The texts are not yet written (U-21). Rule 1.3.1 and Rule 1.2.2 name the agreements; this rule holds the common content and version rules.

### **Section 1.4. Contact between buyers and suppliers**

#### **Rule 1.4.1. Supplier may write to a buyer only after contact** BR-006

A supplier may start a conversation with a buyer only while that buyer has an unfinished order with the supplier that the supplier can see (Rule 5.1.1). An order is unfinished as defined in Rule 10.3.1, including a refused online-paid order until its payment status shows Refund pending. Once every such order is finished, the supplier may only reply after the buyer writes. The one exception: a supplier may start a conversation about a Submitted problem report on that order, even if the order is Completed (Rule 9.2.1). A block by the buyer wins over this exception (Rule 1.4.2).

> **Context.** Buyers did not ask to hear from suppliers. One-way messages would become spam, so the buyer or an order must open the conversation.
>
> **Source.** Design choice (team). Revised Oct 31, 2026 (Manual review L21). Revised Nov 1, 2026 (Manual v1.5: R2/C4, Batch 5 item 1).
>
> **Applies to.** All supplier-to-buyer messaging.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Should (proposed).
>
> **References.** Charter 3.6; US-S-023: AC-S-140.

#### **Rule 1.4.2. Report and block in messages** BR-129

Either party may report a message. The report is recorded only and is never shown as reviewed or resolved. Either party may block the other. A block stops new direct messages only. It never changes an order, stops order notices (Rule 5.6.1), changes Rule 1.4.1 or deletes records, and the server enforces it. A block wins over the exception for problem reports in Rule 1.4.1: a blocked supplier cannot start a conversation about a report, and the buyer is told "The supplier cannot message you while blocked. Unblock to discuss your report." The report stays recorded and visible to the supplier. A shared open order is an order between the two accounts that is unfinished under Rule 10.3.1; a refund hold, a Submitted report and a "refund needed" flag do not count. If no shared open order exists, the block is Active at once. Otherwise it is Scheduled and becomes Active at the server time when the last order that existed at the request time reaches a final status. Messages about those orders continue while the block is Scheduled. Orders placed after the request do not extend the block; when a buyer who blocked a store places a new order with it, the checkout says "You blocked this store. It cannot message you about this order." A supplier blocking a buyer works the same way. The person who blocked may cancel a Scheduled block, and reporting a message stays available at any time. Scheduled and Active describe the block, not the order, and no new order status is added. Messages are not filtered for words (Rule 2.2.4).

> **Context.** Buyers need a way to stop unwanted contact, and an order must still be fulfilled, so a block cannot cut off a delivery in progress.
>
> **Source.** Design choice (team) (Batch 4 item 5, Oct 31, 2026; Batch 5 items 1 and 2, Nov 1, 2026; applied in v1.5). The delay of a Scheduled block is bounded by the order timers (about 30 days at most; Partially verified).
>
> **Applies to.** All buyer and supplier accounts.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Should (proposed).
>
> **References.** US-B-027, US-B-028, US-S-023, US-S-024; ACs updated in the US-AC file (manual v1.5).
>
> **Remarks.** Replaces the earlier limitation that blocking and reporting were not in Release 1. Reports of messages are recorded only, like other reports (Rule 9.2.1). Nov 5, 2026: messaging, reporting a message and blocking move to Candidate for Release 2 to match the final SRS v5.

## **Article II. Product Listings and Inventory**

15 rules

How products are listed and how stock is counted: which categories can be sold, the fields every listing must fill so that products can be compared, how suppliers add new values, and when stock is checked or deducted.

### **Section 2.1. Product categories and item types**

#### **Rule 2.1.1. Sellable categories in the first version** BR-007

Suppliers may sell in 12 of the client's 13 product categories. Sand, gravel and aggregates are not sold. Ready-mix concrete (inside "Cement and concrete products") and heavy equipment (inside "Tools and construction equipment") are not sold.

> **Context.** The client's proposal names 13 categories. Three kinds of goods need trucks, load planning and weight-based fees, which the team cannot validate with real suppliers, so they are left out of the first version.
>
> **Source.** Client (category names from the business proposal); exclusions are a design choice (team) (Oct 22, 2026).
>
> **Applies to.** All listings.
>
> **Exceptions.** Hauled and bulky items may be added in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.3; SOP P6; concept paper delimitation "No bulky or specialized hauling".
>
> **Remarks.** Client still to confirm the category list in writing.

#### **Rule 2.1.2. Item types and required specifications are set by the team** BR-008

Each category has item types defined by the team, and each item type has a team-defined list of required specifications. Suppliers cannot create item types or specifications.

> **Context.** Buyers can search and filter products only when they are described with the same fields. If every supplier invented its own fields, filters would not work.
>
> **Source.** Design choice (team) (Oct 23, 2026). Similar practice: eBay item specifics (Verified); Lazada (Partially verified).
>
> **Applies to.** All listings.
>
> **Exceptions.** An administrator screen for item types comes in the 2nd Semester.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.3, 4.4; US-S-012: AC-S-076, AC-S-077; US-A-003: AC-A-006.
>
> **Remarks.** The specification lists are prepared by research or web scraping (see the data preparation rule).

### **Section 2.2. Product specifications**

#### **Rule 2.2.1. Required specifications before publishing** BR-009

A listing cannot go live until every required specification for its item type is filled.

> **Context.** A listing with missing specifications leaves the buyer without the details needed to judge the product.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.3; US-S-009: AC-S-062.

#### **Rule 2.2.2. Number specifications use a fixed unit** BR-010

A number specification (such as length, diameter or thickness) is entered as any valid number next to a fixed unit set for that specification, and is stored as number plus unit. A value must be greater than 0, with at most 2 decimals, and inside the range the team sets in the lists of Rule 11.2.1; the server checks it. Matching is exact, with no unit conversion. If a range changes, existing out-of-range values are flagged for review and never deleted silently.

> **Context.** Without a fixed unit, "12" could mean 12 mm or 12 cm. A fixed unit per specification keeps measurements comparable.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: G5).
>
> **Applies to.** All number specifications.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-012: AC-S-078.

#### **Rule 2.2.3. Suppliers may add values to choice specifications** BR-011

For a choice specification (such as type, material, grade or finish), a supplier picks an existing value or adds a new one. A new value is live at once and shared with other suppliers. Existing values are suggested first, ignoring capitals and extra spaces. Similar spellings are not merged automatically. Before a new value is saved, Canvas shows the supplier the existing values of the same specification that contain the typed text or share its first 3 letters, ignoring capitals, spaces and punctuation. If the typed text has fewer than 3 letters after ignoring capitals, spaces and punctuation, only the contains match is used. If any values are shown, the supplier confirms that none of them fits before the new value is saved. Canvas records the new value with the supplier, the time and the values shown. This step does not merge or match values. A supplier cannot rename or delete a value; it can only change its own product to another value.

> **Context.** The team's lists cannot cover every product a real store sells. Letting suppliers add values keeps them selling, and the suggestion step limits duplicates.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L22).
>
> **Applies to.** All choice specifications.
>
> **Exceptions.** Merging similar values (for example galvanized and galvanised) waits until the team confirms they are the same.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-012: AC-S-079, AC-S-080; US-B-006: AC-B-044.
>
> **Remarks.** Duplicate spellings and wrong entries can still happen.

#### **Rule 2.2.4. Checks on supplier-added values** BR-012

A supplier-added value is rejected if it is blank, longer than 50 characters, or on the team's list of abusive words. The same list applies to reviews, review edits, supplier replies and store text, and a match is refused with "Please remove offensive words". Messages are not filtered; they can be reported and blocked (Rule 1.4.2). The filter is a simple check and does not count as full moderation; the team tests the list with sample text.

> **Context.** Added values are shared with every supplier, and there is no admin yet to clean them up, so a minimum check runs when the value is entered.
>
> **Source.** Design choice (team) (Oct 23, 2026). The 50-character limit is a team choice. Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 7).
>
> **Applies to.** Every new value a supplier adds.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-012: AC-S-082.
>
> **Remarks.** The abusive-word list is not yet prepared.

### **Section 2.3. Other listing details**

#### **Rule 2.3.1. Brand, condition and country of origin** BR-013

Brand, condition and country of origin are required on every listing. Brand is free text and is not used for matching. Condition is New.

> **Context.** Buyers want to know the brand, but brand names are written in too many ways to match automatically. Condition is New because Canvas sells new goods.
>
> **Source.** Design choice (team).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-009: AC-S-061; US-S-012: AC-S-076.

#### **Rule 2.3.2. Product description is not used for matching** BR-014

The product description is for details only and is never used to match products.

> **Context.** Descriptions are free text written differently by every supplier. Using them would produce wrong matches.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-009: AC-S-064.
>
> **Remarks.** Reading specifications out of descriptions automatically is deferred; if added, it would only suggest values for the supplier to confirm.

#### **Rule 2.3.3. Listing price and photos** BR-017

A listing must have a price above 0 and 1 to 9 photos in JPG or PNG, each up to 5 MB. The first photo is the cover. Each listing shows "Item price set by the supplier". The cart and checkout show the item subtotal, the delivery fee and the total on separate lines, and no VAT wording appears until the adviser answers (U-06). Buyers may flag suspected infringing or misleading content (recorded only, Rule 11.2.4). During testing the team removes content that is clearly infringing or misleading; Canvas does not claim to settle legal disputes.

> **Context.** Buyers decide from price and photos. The photo limits keep files small enough for a mobile app.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: Batch 4 items 3 and 4).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-009: AC-S-058, AC-S-059.

### **Section 2.4. Packs and sale units**

#### **Rule 2.4.1. Pieces per pack and price per pack** BR-015

Every listing has a required "pieces per pack" value (a whole number of 1 or more; items sold individually are 1), and the listed price is the price of one pack.

> **Context.** Hardware is sold individually and by the pack or box. Buyers need to know how many pieces one price covers.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-009: AC-S-063; US-B-009: AC-B-058.

#### **Rule 2.4.2. One sale unit per listing** BR-016

Stock, order quantity and maximum deliverable quantity all use the listing's sale unit (for example bag or pack of 100) and are never mixed with pieces.

> **Context.** Stock, order quantity and delivery limits would not agree if one used bags and another used pieces.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-009: AC-S-065; US-S-013: AC-S-084; US-B-015: AC-B-094; US-B-014: AC-B-213.

### **Section 2.5. Stock**

#### **Rule 2.5.1. Stock is not reserved before acceptance** BR-018

Stock is not reserved while an order awaits payment or supplier acceptance, and Canvas does not count other buyers' unpaid or unaccepted orders. At Place Order the server checks, in one all-or-none step, the current stock of every line in every supplier order, together with product availability, store status, prices and delivery fees. If any check fails, no order is created and the buyer sees every failed line, with the available quantity for a stock shortage. Quantities are never cut silently. Stock is checked again when payment is confirmed and when the supplier accepts. At acceptance the server checks and deducts every order line in one step; if any line is short, the acceptance is refused and the supplier must decline with "Out of stock" (Rule 5.1.3). Stock is never partly deducted. An order is confirmed only when the supplier accepts it.

> **Context.** Holding stock for unpaid or unaccepted orders would let one buyer block everyone else. The team checks stock at the two points that matter: payment and acceptance.
>
> **Source.** Design choice (team) (Oct 23, 2026; decision D-2 closed). Revised Nov 1, 2026 (Manual v1.5: G1-H1 to G1-H5).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-109; US-S-016: AC-S-108; US-B-018: AC-B-136.

#### **Rule 2.5.2. Stock after a cancelled order** BR-019

Stock is added back automatically only when an accepted order, whose stock was already deducted, is cancelled before Ready through an accepted cancellation request, including a request counted as accepted after 24 hours without an answer (Rule 8.1.2). Before acceptance no stock was deducted, so a cancellation, a decline or an expiry adds nothing back. After Unable to fulfill, a missed deadline or Ready, stock comes back only through the supplier's restock action; when the supplier records Goods back in store (Rule 8.2.2), Canvas offers that action for the order's lines in the same step. Nothing else is added back automatically.

> **Context.** Goods from an order cancelled early are normally still on the shelf. After Ready, or after a failure, the goods may be missing, so the supplier decides.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: G1-H1, R8, Batch 5 item 4).
>
> **Applies to.** All cancelled supplier orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-013: AC-S-087.

### **Section 2.6. Changes to products and stores**

#### **Rule 2.6.1. Product changes do not affect placed orders** BR-020

Changing, deactivating or removing a product never changes orders already placed. Carts show a removed or inactive product as unavailable. At Place Order the order stores a fixed copy of the delivery address and contact, the store name, the product names and specifications, the quantities, unit prices, line totals, delivery fee, order total and locked lead time. Later edits to the profile, the store or a listing never change this copy. The copy follows Rule 10.2.1 (contact details hidden from the supplier after a final status, enforced on the server) and Rule 10.3.1 (names hidden after an account is deleted); it does not give continued access to hidden personal data. Any allowed order change follows an explicit rule and is logged.

> **Context.** A placed order must match what the buyer agreed to. Later edits apply only to new orders.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 13).
>
> **Applies to.** All product edits and removals.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-010: AC-S-069, AC-S-070; US-S-011: AC-S-072; US-B-014: AC-B-084.

#### **Rule 2.6.2. Unpublishing a store** BR-021

When a supplier unpublishes its store, the store and its products are hidden from buyers, and its open orders continue until they are finished. An unpaid order of an unpublished store can still be paid until its payment deadline, and then continues under Article V. Items of an unpublished store in a buyer's cart cannot be checked out. There is no "temporarily closed" switch in Release 1: unpublishing is the way to pause a store (limitation, P3.4). A store hidden because its supplier refused new Terms follows the same rule (Rule 1.3.2).

> **Context.** A supplier may pause its store, but buyers who already ordered must still receive their goods.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L16). Revised Nov 1, 2026 (Manual v1.5: Batch 5 items 3 and 6).
>
> **Applies to.** All suppliers.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-007: AC-S-048; US-B-008: AC-B-054.

## **Article III. Pricing**

3 rules

How prices are shown: fixed prices, the cart price check and the price lock at Place Order.

### **Section 3.1. Prices**

#### **Rule 3.1.1. Fixed listed prices only** BR-022

Prices are the supplier's fixed listed prices. There is no negotiation, bulk pricing or request for quotation; special requests will go through messaging once it is added (Candidate for Release 2). Messages do not change an order's items, quantities, prices or fees. To change an order, the buyer cancels it under the cancellation rules (Rules 8.1.1 and 8.1.2) and places a new one (Rule 4.2.1). Order totals use listed prices only. Canvas records and refunds only amounts recorded on the order; anything agreed or paid outside the order is not covered.

> **Context.** Bulk and negotiated deals need quoting and logistics that the team cannot validate in the first version, so prices stay as listed and special requests go through messaging.
>
> **Source.** Design choice (team) (RFQ removed on purpose, Oct 22, 2026). Revised Oct 31, 2026 (Manual review L21).
>
> **Applies to.** All products and orders.
>
> **Exceptions.** Bulk procurement and quotations may come in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.6, 3.3; US-B-027; concept paper delimitations "No bulk or negotiated orders" and "No request for quotation".

#### **Rule 3.1.2. Cart price snapshot and acknowledgment** BR-023

The cart keeps the price shown when an item was added. If the price changes, the buyer sees the old and new price and must acknowledge each change before placing the order. If the delivery fee or the supplier's lead time changes while items are in the cart, the buyer sees the previous and new value and must confirm the updated order before Place Order. The cart cannot save a quantity above current stock and shows "Only N available". An item with stock 0 cannot be added and shows "Out of stock". If stock later drops below a quantity already in the cart, the line stays, is flagged "Only N available" or "Out of stock", and is never removed or reduced silently; the buyer must edit the line before checkout.

> **Context.** Prices can change while items sit in a cart. Showing the old and new price avoids a surprise at payment.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L08, L18). Revised Nov 1, 2026 (Manual v1.5: G1-H3).
>
> **Applies to.** All carts and checkouts.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-014: AC-B-085; US-B-017: AC-B-105.

#### **Rule 3.1.3. Price locks at Place Order** BR-024

Item prices, the delivery fee and the supplier's lead time are locked when the buyer selects Place Order. Canvas checks the current fee again at Place Order; if it changed, the buyer sees the difference and confirms before the order is created. Later checks look at stock only and never change the price or the fee. Prices and fees are whole centavos (at most 2 decimals in pesos); anything else is rejected. All totals are calculated on the server and the same stored values are shown everywhere. If a percentage-based charge is ever added, a rounding rule must be defined first.

> **Context.** The buyer and the supplier need one agreed amount from the moment the order is placed.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L08, L18). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 2).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-115; US-B-018: AC-B-136; US-S-010: AC-S-070.

## **Article IV. Order Placement**

5 rules

How an order is created at checkout, what may change after Place Order, and what the buyer receives after placing an order.

### **Section 4.1. Creating orders**

#### **Rule 4.1.1. One checkout, one order per supplier** BR-037

One checkout creates one separate order for each supplier in the cart, and each supplier sees only its own order. If any order cannot be created, none is created.

> **Context.** Advisers asked whether a buyer can purchase from several suppliers in one transaction. One checkout and one payment is simple for the buyer, while per-supplier orders let each supplier act on its own.
>
> **Source.** Design choice (team) (Oct 22, 2026). Adviser concern: "Can buyers purchase from multiple suppliers in one transaction?".
>
> **Applies to.** Every checkout.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.4, 3.4; US-B-017: AC-B-106, AC-B-107; US-B-014: AC-B-215 (All carts, one card per supplier); SOP P3.

#### **Rule 4.1.2. An order exists only after Place Order** BR-038

An order is created only when the buyer selects Place Order and all checks pass. Place Order and each payment confirmation, including repeated payment callbacks, carry a one-time request key tied to the user and the operation. The server processes each key once and returns the original result if the key is sent again, using transactions and uniqueness checks. A new checkout with the same contents as an earlier one is not treated as a duplicate.

> **Context.** Nothing should exist or be charged until the buyer finally confirms.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 1).
>
> **Applies to.** Every checkout.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-110; US-B-019: AC-B-141.

#### **Rule 4.1.3. No order while a delivery fee is pending** BR-040

A buyer cannot place an order while any delivery fee in it is not set by the supplier.

> **Context.** The buyer must know the whole amount before committing.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** Every checkout with delivery.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-114, AC-B-108.

### **Section 4.2. Changes after Place Order**

#### **Rule 4.2.1. No edits after Place Order** BR-039

Orders cannot be edited after Place Order. To change an order the buyer cancels it under the cancellation rules and places a new one.

> **Context.** Changing items after acceptance would break stock, price and delivery checks, so the buyer cancels and orders again.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-116.

### **Section 4.3. Order summary**

#### **Rule 4.3.1. Order summary is not a receipt** BR-054

After placing an order the buyer gets an order summary, which is not an official receipt or invoice. The order summary is not an invoice. The supplier issues its own invoice outside the app. This wording is interim and waits for the adviser (U-06).

> **Context.** Whether Canvas or the supplier must issue official receipts is not known yet, so the app does not claim to issue them.
>
> **Source.** Design choice (team) (gap review S12, Oct 23, 2026). BIR rules: Not checked. Revised Nov 1, 2026 (Manual v1.5: L1 (interim)).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-019: AC-B-142, AC-B-143.
>
> **Remarks.** Pending adviser review (see Appendix B).

## **Article V. Order Acceptance and Fulfillment**

15 rules

How an order moves after it is placed: supplier acceptance and its time limits, deadlines and failures after acceptance, the supplier failure and buyer-side counts, replacements, the order and payment status lists, how an order is completed, and the notifications and reminders that go with it.

### **Section 5.1. Supplier acceptance**

#### **Rule 5.1.1. Online orders reach suppliers once Paid** BR-044

An online-payment order is shown to the supplier only after it is Paid. Cash on delivery and cash on pickup orders are shown at once.

> **Context.** Suppliers should not prepare goods that may never be paid for.
>
> **Source.** Design choice (team).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-015: AC-S-095.

#### **Rule 5.1.2. Whole-order acceptance** BR-041

A supplier accepts or declines its whole order. It cannot accept only part of it or substitute items.

> **Context.** Partial acceptance makes refunds complicated. The team keeps it all or nothing.
>
> **Source.** Design choice (team) (Oct 22, 2026).
>
> **Applies to.** All supplier orders.
>
> **Exceptions.** Partial acceptance and substitutions may come in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.4; US-S-016: AC-S-101, AC-S-103; SOP P5.

#### **Rule 5.1.3. Decline needs a reason** BR-042

A supplier must give a reason to decline an order. If stock is short at acceptance, the supplier cannot accept and must decline with the reason "Out of stock". A supplier may decline with "Out of stock" only before acceptance. It marks each short product line and enters that product's current stock in the same step. Canvas checks on the server that each entered stock is below the ordered quantity of that line, and saves the decline and the new stock together or not at all. Only the marked lines can be changed in this step. The whole supplier order is declined, and the buyer is told which items were short. After acceptance, a shortage is handled as Unable to fulfill (Rule 5.2.2).

> **Context.** The buyer should know why an order was declined, and the team gets data about stock problems.
>
> **Source.** Design choice (team) (Oct 22, 2026). Revised Oct 31, 2026 (Manual review L17). Limitation: Canvas cannot stop a supplier from raising its stock again later.
>
> **Applies to.** All declines.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-016: AC-S-102, AC-S-103, AC-S-104, AC-S-108.

#### **Rule 5.1.4. 24 hours to accept or decline** BR-043

A supplier must accept or decline an order within 24 hours of it reaching the supplier: at placement for cash on delivery or cash on pickup, or once Paid for online payment. Otherwise the order is cancelled automatically.

> **Context.** Advisers asked what happens if the seller fails to fulfill an order. Without a time limit a buyer could wait indefinitely.
>
> **Source.** Design choice (team) (decision D-3, settled Oct 22, 2026). No law sets this time.
>
> **Applies to.** All supplier orders awaiting acceptance.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-016: AC-S-106; US-B-023: AC-B-164; US-S-015: AC-S-095.

### **Section 5.2. Deadlines and failures after acceptance**

#### **Rule 5.2.1. Ready-by deadline after acceptance** BR-045

After accepting, the supplier must mark the order Ready for delivery or Ready for pickup by its lead time plus a 24-hour grace period. The buyer sees this deadline. If it is missed, the order is cancelled automatically.

> **Context.** A supplier could accept an order and then do nothing. The deadline gives the buyer a way out.
>
> **Source.** Design choice (team) (approved Oct 22, 2026). Similar practice: Shopee shipping-deadline auto-cancel (Verified on Shopee Singapore help page; Partially verified for the Philippines).
>
> **Applies to.** All accepted orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-020: AC-B-148; US-S-017: AC-S-111.
>
> **Remarks.** The app checks only that the status was updated, not that the goods were prepared. Check the grace period with real retailers if possible.

#### **Rule 5.2.2. Unable to fulfill** BR-046

After accepting, a supplier may mark an order Unable to fulfill and must give a reason. The order is cancelled.

> **Context.** A supplier that accepted but cannot deliver needs an honest way to say so instead of letting a deadline pass.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** Accepted orders not yet delivered.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-017: AC-S-116.

#### **Rule 5.2.3. Supplier failure count** BR-047

Each failed delivery attempt must record a reason from the fixed list in Rule 7.4.2, marked as buyer side or supplier side. A missed 24-hour response, a missed ready-by or delivery deadline, Unable to fulfill and an order cancelled after a supplier-side failed delivery attempt each qualify for one supplier failure. Each order adds at most one supplier failure, however many qualifying events it has. For a delivery cancelled after failed attempts, a supplier failure counts only if the final failed attempt was supplier side. If the supplier records no second attempt before the redelivery deadline, the order counts as a missed delivery deadline, whatever the side of the first attempt. Buyer-side reasons, refusals, pickup no-shows, unanswered cancellation requests and declines before acceptance do not count. Weather and road conditions are supplier-side reasons. Each stock decline is stored with the reason "Out of stock", the time, and for each affected product line the product and the stock value entered. In Release 1 it is recorded only: it does not count as a failure and brings no penalty. Its review is for the 2nd Semester.

> **Context.** Administrators will later need to see which suppliers are unreliable. The first build only stores the count; nobody reviews it.
>
> **Source.** Design choice (team) (Oct 22 to 23, 2026). Revised Oct 31, 2026 (Manual review L05, L17).
>
> **Applies to.** All supplier orders.
>
> **Exceptions.** Declines for low stock are not counted, but their reason is stored.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-016: AC-S-107; AC-S-134, AC-S-113, AC-S-115; SOP P5.
>
> **Remarks.** In the first semester the count is only stored. Nobody reviews it and no penalty is set.

#### **Rule 5.2.4. Buyer-side count** BR-125

Canvas records a buyer-side count for each buyer account. Each order whose final outcome is refused, not collected (Rule 7.6.1), payment short, or buyer not reachable on the final delivery attempt adds one count, with the reason and time recorded. Only one count is added per order, and only once the outcome is final: a failed attempt followed by a successful delivery adds nothing. The final outcome decides the side, so an order never gets both a buyer-side count and a supplier failure (Rule 5.2.3). Nothing else counts: buyer cancellations and cancellation requests at any stage, Expired orders and problem reports do not. In Release 1 the count is recorded only. It is not shown to suppliers, it does not block orders, and it does not change any refund or refund eligibility. A buyer-side count never becomes a supplier failure and never restricts an account. Review of the count and any penalty are for the 2nd Semester and Second Build.

> **Context.** Refusals, no-shows and short cash cost the supplier a wasted trip. Keeping a count gives the future admin evidence without penalizing buyers before a review or appeal process exists.
>
> **Source.** Design choice (team) (Manual review L12, Oct 31, 2026).
>
> **Applies to.** All buyer accounts and orders.
>
> **Exceptions.** Buyer cancellations, cancellation requests, Expired orders and problem reports never count.
>
> **Release.** 1st Semester (recording only); review and any penalty 2nd Semester and Second Build; priority Must (proposed).
>
> **References.** New rule; user stories and ACs to be added.
>
> **Remarks.** Not notified to the buyer as a count; the cancellation notice gives the reason (Rule 5.6.1). A buyer that deletes its account and registers again starts with no count (P3.4).

### **Section 5.3. Replacement after a failed or declined order**

#### **Rule 5.3.1. Replacement offer after a failed or declined order** BR-048

When a supplier order ends because of the supplier (a decline, a missed 24-hour response deadline, a missed ready-by or delivery deadline, Unable to fulfill, out of stock at payment, or a supplier-side failed delivery under Rule 5.2.3), Canvas offers a replacement only if one other supplier can supply the whole affected supplier order by the same method (delivery to the same address, or pickup). No replacement is offered after the buyer cancels, refuses, does not collect, is short of cash, or after an order Expires. The offer covers only the affected supplier order. The buyer decides; nothing is ordered without approval.

> **Context.** Without an offer, the buyer would have to search again after a failure.
>
> **Source.** Design choice (team) (Oct 22, 2026). Revised Oct 31, 2026 (Manual review L09). Revised Nov 5, 2026 (Manual v1.14): moved to Release 2 with online payment, refunds and replacement (final SRS v5, FRS-B-099).
>
> **Applies to.** Cancelled or declined supplier orders.
>
> **Exceptions.** If no single supplier can cover the whole order, the buyer is told none is available.
>
> **Release.** Release 2 (later, not scheduled); replacement offers. In Release 1 the buyer is told why the order ended and can search again.
>
> **References.** US-B-023: AC-B-166; US-S-017: AC-S-116.

#### **Rule 5.3.2. Approved replacement is a new checkout** BR-049

An approved replacement opens a new checkout prefilled with the items at current prices, with its own payment and its own 24-hour acceptance window. Any refund of the failed order is handled separately. When the buyer approves, the replacement supplier's stock, price and delivery fee are checked again; if any changed, the buyer sees the revised details and confirms again before Place Order. The replacement is paid as a new checkout with a new payment (any payment method allowed for it). The refund of the failed order runs separately and is never moved to the replacement or netted against it; the replacement checkout shows that the original refund is still processing.

> **Context.** A replacement is a new purchase with its own payment and timers. Keeping it separate avoids mixing it with the refund of the failed order.
>
> **Source.** Design choice (team) (gap review M7, Oct 23, 2026). Revised Oct 31, 2026 (Manual review L09). Revised Nov 5, 2026 (Manual v1.14): moved to Release 2 with online payment, refunds and replacement (final SRS v5, FRS-B-099).
>
> **Applies to.** Approved replacements.
>
> **Release.** Release 2 (later, not scheduled); replacement offers. In Release 1 the buyer is told why the order ended and can search again.
>
> **References.** US-B-023: AC-B-166.

### **Section 5.4. Order and payment statuses**

#### **Rule 5.4.1. Order status and payment status are separate** BR-050

Each order has an order status (Awaiting Payment, Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Ready for pickup, Awaiting buyer confirmation, Completed, Cancelled, Declined, Expired) and a separate payment status (Unpaid, Paid, Payment failed, Refund pending, Refunded, Refund failed). A failed payment attempt shows Payment failed in the payment status while the order stays Awaiting Payment (Rule 6.2.1). Some in-between steps are shown as a time-stamped note on the current status, not as new statuses: a failed first delivery attempt with its redelivery deadline; a pending cancellation request with its response deadline, noting that the ready-by deadline is paused (Rule 8.1.2); a submitted problem report, including Order not received, with its auto-completion time; and a refused online-paid order awaiting return of goods with its refund-start deadline (Rule 8.2.2). Each note shows the deadline of the rule that applies at that moment. The buyer and the supplier see the same note. An order shows at most one note at a time. Notes do not replace the order status or the event history. Canvas stores each event and its time stamp, derives the note from those records, and removes the note from the current view when the step ends. Out for delivery applies to delivery orders only: the supplier selects it when the order leaves the store for the buyer, and Mark delivered, a failed attempt and a refusal are offered only after it. A failed first attempt keeps the status Out for delivery with its redelivery note. Out for delivery does not start, restart or extend any deadline. "Delivered" is not a status. The supplier uses Mark delivered to record the delivery and its time stamp, which starts the timers under Rules 5.5.1 and 9.2.2. For pickup orders, the supplier uses Record hand-over, and the recorded hand-over time starts the timers under Rule 5.5.2. In Release 1 only the payment statuses Unpaid and Paid are used. Awaiting Payment, Payment failed and the refund statuses start in Release 2 with online payment.

> **Context.** Earlier drafts mixed order progress and money status in one label, which caused conflicts. Two lists keep each clear.
>
> **Source.** Design choice (team) (gap review S1, Oct 23, 2026). Payment failed removed from the order status list on Oct 25, 2026 with the payment-retry decision (Rule 6.2.1). Revised Oct 31, 2026 (Manual review L13). Revised Nov 1, 2026 (Manual v1.6: Out for delivery added at the user's request). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-020: AC-B-149, AC-B-146; US-B-018: AC-B-131.

#### **Rule 5.4.2. Only valid actions are offered** BR-051

Buyers and suppliers see only the actions valid for the order's current status. If two events happen close together, the first valid event recorded stands.

> **Context.** Offering an action that no longer applies, such as cancelling an order the supplier just accepted, creates conflicting records.
>
> **Source.** Design choice (team) (gap review S4, Oct 23, 2026).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-020: AC-B-147; US-B-021: AC-B-154; US-S-017: AC-S-110, AC-S-117.
>
> **Remarks. AC-S-110 (US-AC v7) adds that a repeated status action, such as pressing Mark delivered twice or refreshing, changes the status only once, shows the current status and keeps the recorded delivery time. Rule 4.1.2 names the one-time request key for Place Order and payment confirmations only; how repeated status actions are handled is left to the SRS.**

### **Section 5.5. Completing an order**

#### **Rule 5.5.1. Buyer confirmation or auto-complete after 72 hours** BR-052

When the supplier records delivery with Mark delivered, the order shows Awaiting buyer confirmation. The buyer confirms receipt, or the order becomes Completed automatically 72 hours after the completion-start time (P4.1.27). Auto-complete is a status change, not proof of receipt.

> **Context.** Canvas has no proof of delivery in the app. The buyer's confirmation closes the order, and auto-complete stops orders from hanging.
>
> **Source.** Design choice (team) (decision D-6 closed, Oct 22, 2026). Similar practice: Shopee PH non-Mall 3-day auto-complete (Verified). Revised Nov 1, 2026 (Manual v1.5: R6).
>
> **Applies to.** All delivered orders.
>
> **Exceptions.** A problem report moves the auto-complete to 168 hours after the recorded Delivered time (Rule 9.2.2).
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.5; US-B-022: AC-B-159, AC-B-160; US-B-020: AC-B-147 (Confirm receipt while Awaiting buyer confirmation); US-S-022: AC-S-129; SOP P4.

#### **Rule 5.5.2. Pickup hand-over and buyer confirmation** BR-053

When the supplier records the hand-over of a pickup order, after collecting any amount due, the order shows Awaiting buyer confirmation and follows Rule 5.5.1 and Rule 9.2.2, counted from the recorded hand-over time. If the buyer does not confirm, the order auto-completes after 72 hours. If a report is submitted, the order auto-completes 168 hours after the recorded hand-over time (Rule 9.2.2). The buyer may report Order not received while the order is Awaiting buyer confirmation. A hand-over cannot be recorded once the order is cancelled as not collected (Rule 7.6.1).

> **Context.** Only the supplier records the hand-over, so the buyer confirms receipt as for delivery orders. This also lets a buyer report a problem or Order not received after a pickup.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L11). Revised Nov 1, 2026 (Manual v1.5: R6).
>
> **Applies to.** All pickup orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-017: AC-S-112.

### **Section 5.6. Notifications**

#### **Rule 5.6.1. Notifications and reminders** BR-126

Order notifications and reminders are in-app only; SMS and email are not used for them in Release 1 (one-time codes are sent by email, Rule 10.1.1). Each notification names the order, the new state and the reason, and goes only to the party it concerns. The buyer and the supplier are told when the order status changes, when a note is added (Rule 5.4.1), and when the order is cancelled or expired automatically. Payment and refund changes go to the buyer, and to the supplier only when they affect its order or need its action. For an unpaid online checkout, the buyer gets one notice for the whole checkout. A note that ends because its deadline passed sends no notice of its own; the automatic outcome does. Canvas sends one reminder before each deadline to the party who must act: 1 hour before the payment deadline and 12 hours before every other deadline. If less time is left when a deadline starts or resumes, the reminder is sent at once. Each deadline gets at most one reminder: a reminder already sent is not sent again when a paused deadline resumes. No reminder is sent while a deadline is paused or a payment result is unknown, after the deadline has passed, or after the order reaches its outcome. A missed or unread notification does not change any deadline or outcome. Order notices and message notifications are always on, and no setting turns them off. A notification never contains the buyer's address, phone number or email.

> **Context.** Orders cancel themselves when timers end. Without notices and reminders, a buyer or supplier can miss a deadline without knowing it.
>
> **Source.** Design choice (team) (Manual review L15, Oct 31, 2026). Reminder times are team-set. Revised Nov 1, 2026 (Manual v1.5: R1, R2/C3, Batch 5 item 7).
>
> **Applies to.** All orders. The buyer gets payment and pickup reminders; the supplier gets acceptance, ready-by, delivery, redelivery and cancellation-response reminders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter (notifications); US-B-025, US-B-026, US-S-021 to US-S-025 to be aligned.
>
> **Remarks.** Suppliers are not told about online orders that are unpaid or Expired, which they cannot see (Rule 5.1.1). Message notifications are outside this rule. In Release 1 (cash only) the buyer gets no payment reminder; the 1-hour payment reminder applies only with online payment in Release 2 (AC-B-175, US-AC v7).

## **Article VI. Payment**

15 rules

How buyers pay and how payment is recorded: the simulated prototype payment, the 6-hour payment window, cash on delivery and cash on pickup, and the rules that apply only after live PayMongo payment is connected.

### **Section 6.1. Payment methods**

#### **Rule 6.1.1. Simulated online payment in the prototype** BR-055

In the first build, online payment is shown through payment screens with a test result (success, failed or expired) that the team triggers. No real money moves and nothing depends on PayMongo.

> **Context.** The team does not yet know how PayMongo works. Simulated screens let every process be shown without real money.
>
> **Source.** Design choice (team) (user decision, Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All online payments in the prototype.
>
> **Exceptions.** Live PayMongo payment comes later (see Live Payment rules).
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-138; US-S-008: AC-S-054; SOP P3.

#### **Rule 6.1.2. Payment methods** BR-056

In Release 1 every order is paid in cash. A delivery order is paid by cash on delivery and a pickup order by cash on pickup. The buyer does not choose a payment method, and a supplier does not choose which methods its store accepts. Each store page and the checkout show that payment is cash on delivery or cash on pickup. The payment method cannot change after Place Order. Online payment through PayMongo starts in Release 2.

> **Context.** Hardware buyers commonly pay in cash on delivery or at the store, and online payment adds convenience.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: G3). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Every checkout.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.4; US-B-018: AC-B-122, AC-B-137; US-S-008: AC-S-052.

#### **Rule 6.1.3. One online payment per checkout** BR-057

One online payment covers the whole checkout across all supplier orders. Cash is collected per supplier order. The payment method is chosen once per checkout (Rule 6.1.2).

> **Context.** The buyer pays once even when buying from several suppliers.
>
> **Source.** Design choice (team) (Oct 22, 2026). Revised Nov 1, 2026 (Manual v1.5: G3). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Checkouts paid online.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-120; SOP P3.

### **Section 6.2. Online payment window and status**

#### **Rule 6.2.1. 6-hour payment window** BR-058

An unpaid online order stays Awaiting Payment for 6 hours and then becomes Expired. If a payment attempt fails, the order stays Awaiting Payment and the buyer may pay again on the same order until the 6 hours end. While the result of an attempt is not yet known, the buyer cannot pay again. An Expired or cancelled order cannot be paid or reopened; the buyer places a new order. In the prototype a failed attempt is the failed test result (Rule 6.1.1); with live payment, PayMongo confirms the failure (Rule 6.4.1). When the 6 hours end, every order in the unpaid checkout becomes Expired at the same time. If the result of an attempt is still not known when the 6 hours end, the orders are not expired until the result is known (with live payment, after the status check in Rule 6.4.1). The payment method cannot be changed after Place Order. To pay by another method, the buyer cancels the whole unpaid checkout (Rule 8.1.1) and places a new order. Canvas may offer to put the same items back in the cart; this only restores the items and does not keep the original prices or availability. The new order is checked again for price, stock, delivery fee and lead time.

> **Context.** Unpaid orders should not stay open forever, and a buyer needs enough time to pay. A failed attempt should not force a new order while the order can still be paid. Whether an earlier attempt failed or is still unknown must be clear before another attempt, so a buyer is not charged twice.
>
> **Source.** Design choice (team) (Oct 23, 2026). Retry on the same order: decision of Oct 25, 2026, which closes U-02. Similar practice: Shopee Singapore 6-hour PayNow window (Verified, Singapore only); Shopee PH and Lazada PH: Not found. Revised Oct 31, 2026 (Manual review L02, L19). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Online-payment orders.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-131, AC-B-124, AC-B-125, AC-B-127, AC-B-129; US-B-021: AC-B-158.
>
> **Remarks.** Duplicate charges are not prevented by this rule: one payment session per checkout and the duplicate-charge flag are in Rules 6.4.2 and 6.4.3 (Live Payment) and are not resolved in the first build.

#### **Rule 6.2.2. Payment status wording** BR-059

Release 1 orders are paid in cash. Every new order goes to Awaiting Acceptance with payment status Unpaid and stays Unpaid until the supplier records the cash. Awaiting Payment and the 6-hour payment window start in Release 2 with online payment (Rule 6.2.1).

> **Context.** Nobody should think an unpaid online order is already paid.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-111, AC-B-112.

#### **Rule 6.2.3. Short stock when payment is confirmed** BR-064

If stock is short when online payment is confirmed, only that supplier's order is cancelled with the reason Out of stock and refunded. Other supplier orders continue.

> **Context.** Stock can run out between placing and paying. Only the affected supplier's order should be cancelled.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Online-payment orders.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-136.

### **Section 6.3. Cash payments**

#### **Rule 6.3.1. Exact amount due** BR-060

The buyer and the supplier both see the exact amount due. For cash on delivery the buyer is told to prepare the exact cash.

> **Context.** A clear amount reduces arguments and change problems at the door.
>
> **Source.** Design choice (team) (Oct 23, 2026). Shopee PH exact-cash notice: Partially verified (third-party article).
>
> **Applies to.** All orders.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-B-018: AC-B-132; US-S-015: AC-S-097.

#### **Rule 6.3.2. Cash on delivery collection** BR-061

For cash on delivery, the supplier may mark an order Delivered only when the cash kept equals the amount due. The cash received and the change given are recorded.

> **Context.** The cash record must agree with the order total.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** Cash on delivery orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-022: AC-S-132, AC-S-133.

#### **Rule 6.3.3. Short cash payment at the door** BR-062

If a cash on delivery buyer cannot pay the full amount, the supplier records a failed delivery with the reason "payment short". It follows the failed-delivery rules and is not a supplier failure.

> **Context.** A buyer may arrive without enough cash. The case follows the failed-delivery rules instead of a separate dispute process.
>
> **Source.** Design choice (team) (Oct 23, 2026). Rules from Shopee, Grab, Lalamove, Lazada: Not found.
>
> **Applies to.** Cash on delivery orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-022: AC-S-134, AC-S-130.

#### **Rule 6.3.4. Cash on pickup** BR-063

No pickup order has a delivery fee, whatever the payment method. The amount due is the total locked at Place Order. For an online-paid pickup the amount due at hand-over is ₱0. For cash on pickup, the supplier records the cash only as the full amount due, and Canvas allows the hand-over to be recorded only when the payment status is Paid. If the buyer cannot pay in full, the goods are not handed over and nothing is recorded; the buyer may return within the collection window (Rule 7.6.1), and otherwise the order is cancelled as not collected (one buyer-side count, Rule 5.2.4). In Release 1 the amount due at hand-over is the full total; an online-paid pickup (amount due ₱0) starts in Release 2.

> **Context.** A supplier should not release goods that are not paid for.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L24). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Pickup orders paid in cash.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-017: AC-S-112; US-B-017: AC-B-113.

#### **Rule 6.3.5. Cash on delivery order limit** BR-069

An optional limit on cash on delivery orders is not offered in the first build.

> **Context.** No source supports a specific limit yet, so none is offered.
>
> **Source.** Design choice (team).
>
> **Applies to.** Cash on delivery orders.
>
> **Release.** Second Build; priority Could (proposed).
>
> **References.** US-B-018: AC-B-135.

### **Section 6.4. Live payment**

#### **Rule 6.4.1. Paid only on payment confirmation** BR-065

With live payment, an online order becomes Paid only when PayMongo's confirmation (webhook) arrives, never on the redirect back to the app. Before expiring an order, Canvas checks the payment status with PayMongo.

> **Context.** A redirect back to the app can happen without a successful payment, and a late confirmation must not cancel a paid order.
>
> **Source.** PayMongo documentation (Verified for webhook-only confirmation); status check is a design choice (team). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Live online payment only.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-139, AC-B-128.
>
> **Remarks.** Not built in the prototype. The exact PayMongo status call is unconfirmed.

#### **Rule 6.4.2. One payment session per checkout** BR-066

With live payment, one PayMongo payment session is created per checkout and a retry reuses it. A new session is made only after the old one expired or failed.

> **Context.** Two sessions for one checkout could charge the buyer twice.
>
> **Source.** PayMongo rejects further payments on a paid session (Verified). Rest is a design choice (team). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Live online payment only.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-130.

#### **Rule 6.4.3. Wrong amount or duplicate online payment** BR-067

With live payment, a payment whose amount differs from the amount due is not marked Paid. Any money received is flagged "refund needed" until the refund is completed, following the Second Build handling used for duplicate payments. Underpayment and overpayment are treated the same, and neither is partly accepted. The payment status shows Payment failed with the note "Amount did not match; refund needed", and then moves to Refund pending and Refunded as the refund progresses. A wrong-amount attempt does not stop the buyer from paying correctly on a new session within the 6-hour window; if that succeeds the checkout is Paid and the wrong amount stays flagged. If no correct payment arrives before the 6-hour deadline, every order in the checkout becomes Expired (Rule 6.2.1). Expired does not mean refunded, and the payment and refund records stay traceable. A duplicate charge is stored with a "refund needed" flag. A payment confirmed for a checkout that is already cancelled or Expired is not marked Paid and does not reopen the orders; it is stored with a "refund needed" flag. The buyer gets one in-app notice per checkout (Rule 5.6.1), with no refund date promised (Rule 8.2.5). The prototype does not simulate wrong amounts.

> **Context.** These cases need a person to return money, and that person only exists once the admin side is built.
>
> **Source.** Design choice (team) (interim, Oct 23, 2026). PayMongo automatic handling: Not found. Revised Oct 31, 2026 (Manual review L02). Revised Nov 1, 2026 (Manual v1.5: R4/D1 to D5). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Live online payment only.
>
> **Exceptions.** Returning the money is a Second Build item.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-018: AC-B-133, AC-B-134.

#### **Rule 6.4.4. Supplier PayMongo connection** BR-068

In the prototype the supplier's Connect PayMongo Account screen is clearly simulated. With live payment, a store accepts online payment only after its PayMongo account is verified. The simulated PayMongo status appears only on supplier screens, and buyers never see it. The simulation never blocks publishing or online payment in the prototype.

> **Context.** The prototype must not suggest that a real PayMongo account was connected.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: N2-G4, G4). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All suppliers.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-S-008: AC-S-054 (prototype); AC-S-050, AC-S-051, AC-S-053 (Live Payment).
>
> **Remarks.** Not known yet whether suppliers connect their own PayMongo accounts or Canvas collects and pays them out (see Appendix B).

## **Article VII. Delivery and Pickup**

17 rules

How goods reach the buyer: supplier-run delivery, service areas, zones and fees, delivery limits, deadlines and failed delivery attempts, and pickup. Proof of delivery stays outside the app.

### **Section 7.1. Delivery arrangements**

#### **Rule 7.1.1. Suppliers deliver their own orders** BR-070

Each supplier delivers its own orders. Canvas uses no third-party courier, logistics or tracking service.

> **Context.** The client prefers not to use third-party couriers, and the team has no logistics partner.
>
> **Source.** Client preference; design choice (team).
>
> **Applies to.** All delivery orders.
>
> **Exceptions.** A courier partner may be considered in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.5; SOP P4; concept paper delimitation "Delivery handled by suppliers".

#### **Rule 7.1.2. Delivery first, pickup optional** BR-071

Each supplier declares whether it offers delivery, pickup or both. Delivery is shown first. Store pickup exists only for suppliers who offer it.

> **Context.** The app exists to deliver goods, but some retailers also serve walk-in buyers.
>
> **Source.** Design choice (team) (Oct 22, 2026; replaces the earlier "pickup mandatory" idea).
>
> **Applies to.** All suppliers.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.5; US-S-006: AC-S-043.

#### **Rule 7.1.3. Lead time instead of delivery slots** BR-077

The buyer gives one address for the checkout and sees each supplier's lead time and ready-by deadline. There are no delivery slots or scheduled delivery dates. Checkout asks only for the delivery address: the recipient name and mobile number are the buyer's account name and mobile, stored with the order (Rule 2.6.1), so no recipient fields are typed (Nov 5, 2026, final SRS v5 FRS-B-060).

> **Context.** Scheduled slots need logistics the team cannot validate. Lead time and a ready-by time are enough for the first version.
>
> **Source.** Design choice (team) (gap review M1, Oct 23, 2026).
>
> **Applies to.** All delivery orders.
>
> **Exceptions.** Scheduled and multi-trip delivery may come in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-016: AC-B-099.

### **Section 7.2. Service areas, addresses and delivery fees**

#### **Rule 7.2.1. Service areas, zones and lead time** BR-072

A supplier's service area is a list of cities or municipalities from a fixed list. A zone is a named group of areas with one delivery fee (one fee for all zones is allowed). Every area in a service area must belong to exactly one zone, and every zone must have a delivery fee of ₱0 or more (₱0 means free delivery) before delivery settings can be saved and the store published. Blank, negative or invalid fees are rejected, and Canvas checks this on the server, not only on the screen. Lead time is set once per supplier. It is required and is a whole number of days from 0 to 14. Canvas refuses any other value on the server, and a store cannot be published without a valid lead time. A lead time of 0 means the order must be ready within the 24-hour grace period. The lead time of each order is locked at Place Order and used for its ready-by deadline (Rule 5.2.1); a later change applies only to new orders (Rule 3.1.2).

> **Context.** Canvas must tell buyers who delivers to them and at what fee. A zone groups areas that share one fee.
>
> **Source.** Design choice (team) (gap review M2, Oct 23, 2026). No Philippine law found that requires this. Revised Oct 31, 2026 (Manual review L08, L18). Remark: the 14-day maximum is a team-set limit for Release 1, chosen for time and testing; it is not an industry standard. Revisit it before implementation if surveyed suppliers need longer.
>
> **Applies to.** All suppliers that deliver.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.5; US-S-006: AC-S-043, AC-S-044.

#### **Rule 7.2.2. Buyer address comes first** BR-073

The buyer sets a delivery address before browsing. Each product shows "Delivers to you" or "Out of reach", buyers can filter to suppliers that deliver to them, and out-of-reach items cannot be added to the cart (except as Pickup only where offered). Products that deliver to the buyer's address come first. Out-of-reach products follow, grouped and badged "Out of reach" ("Pickup only" where offered), and the existing filter can hide them. The default sort is item price, low to high; newest is the alternative; rating sort comes with reviews (Candidate for Release 2, SRS FRS-B-041). There is no paid or sponsored ranking. Search never labels a result "cheapest", because delivery fees differ.

> **Context.** Buyers should not find out at checkout that a supplier cannot deliver to them.
>
> **Source.** Design choice (team) (decision R5, Oct 22, 2026). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 12).
>
> **Applies to.** All buyers.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.2; US-B-006: AC-B-042, AC-B-043; US-B-007: AC-B-050; US-B-014: AC-B-087; SOP P1.

#### **Rule 7.2.3. Address from a fixed location list** BR-074

The buyer chooses province and city or municipality from a fixed list, then barangay and street, so the address can be matched to suppliers' service areas. The list is the PSA's PSGC list for a named test area, with its source and retrieval date recorded; the team names the test area before seed data is loaded. Streets are buyer-entered text and are not part of the PSGC hierarchy.

> **Context.** Free-text addresses cannot be matched reliably to supplier service areas.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: U-10/N6).
>
> **Applies to.** All delivery addresses.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-016: AC-B-101.
>
> **Remarks.** The source of the location list is not chosen (see Appendix B).

#### **Rule 7.2.4. Coverage checked again on address change** BR-075

When the buyer changes the delivery address, the cart is checked again. Items from suppliers that do not deliver to the new address are marked Out of reach and checkout blocks them unless removed or switched to Pickup only.

> **Context.** Coverage depends on the address in use, so a changed address means the cart must be checked again.
>
> **Source.** Design choice (team) (Oct 22, 2026).
>
> **Applies to.** Carts and checkouts.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-014: AC-B-088; US-B-016: AC-B-098.

#### **Rule 7.2.5. Delivery fee for the buyer's zone** BR-076

Each supplier order shows the delivery fee for the buyer's zone. "Delivery fee not set" is shown only if a fee becomes missing after publishing. Checkout for that supplier is then blocked until the fee is restored; a missing fee is never treated as ₱0.

> **Context.** Each supplier sets its own fee per zone, so the fee shown must be the one for the buyer's zone.
>
> **Source.** Design choice (team) (decision R4, Oct 22, 2026). Revised Oct 31, 2026 (Manual review L08).
>
> **Applies to.** Every checkout with delivery.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-017: AC-B-108.

### **Section 7.3. Delivery limits**

#### **Rule 7.3.1. Maximum deliverable quantity per product** BR-078

Every product has a required maximum deliverable quantity per order before it goes live. 0 means pickup only.

> **Context.** Retailers differ in vehicle and delivery capacity. A per-product limit says what a supplier can carry.
>
> **Source.** Design choice (team) (Oct 22, 2026).
>
> **Applies to.** All listings.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 3.5; US-S-009: AC-S-060.

#### **Rule 7.3.2. Item over its delivery limit** BR-079

If any item is over its maximum deliverable quantity, the buyer either switches that supplier's whole order to Pickup only (where offered) or reduces the quantity. One order is either delivery or pickup, never both.

> **Context.** Delivery would fail if the supplier cannot carry the quantity. The buyer needs a clear choice instead.
>
> **Source.** Design choice (team) (gap review S7, Oct 23, 2026).
>
> **Applies to.** Checkouts with delivery.
>
> **Exceptions.** Split delivery and pickup in one order may come in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-015: AC-B-095; SOP P3.

#### **Rule 7.3.3. No supplier-wide order limit yet** BR-080

A supplier-wide limit on the total size of an order is not offered in the first build. Only the per-item limit applies.

> **Context.** The per-item limit covers the first version.
>
> **Source.** Design choice (team) (gap review S10, Oct 23, 2026).
>
> **Applies to.** All suppliers.
>
> **Release.** Second Build; priority Could (proposed).
>
> **References.** US-S-006: AC-S-045.
>
> **Remarks.** The concept paper (problem 5) still says an overall order limit is optional. See Appendix B.

### **Section 7.4. Delivery deadlines and failed attempts**

#### **Rule 7.4.1. Delivery deadline after Ready for delivery** BR-081

After marking an order Ready for delivery, the supplier has 72 hours to select Out for delivery and then to record delivery with Mark delivered or a failed attempt. Out for delivery does not restart or extend the 72 hours. If no delivery or failed attempt is recorded in time, the order is cancelled.

> **Context.** Buyers should not wait without limit once an order is ready.
>
> **Source.** Design choice (team) (gap review M3, Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: R5). Revised Nov 1, 2026 (Manual v1.6: Out for delivery added at the user's request).
>
> **Applies to.** All delivery orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-022: AC-S-135.

#### **Rule 7.4.2. One redelivery after a failed attempt** BR-082

After a failed first delivery attempt (not a refusal), the supplier records the reason and may make one more attempt within 72 more hours. If that also fails or time runs out, the order is cancelled. Each failed attempt records one reason from a fixed list. Buyer side: not home or unreachable; payment short. Supplier side: vehicle problem; weather or road; goods damaged; other. A refusal is recorded under Rule 7.4.3, not as a failed attempt. The 72 more hours count from the recorded failed attempt.

> **Context.** One extra attempt is fair to both sides without allowing endless attempts.
>
> **Source.** One redelivery: Shopee PH help center (Verified). 72 hours: design choice (team). Revised Oct 31, 2026 (Manual review L05). Revised Nov 1, 2026 (Manual v1.5: R5).
>
> **Applies to.** Failed delivery attempts.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-022: AC-S-130, AC-S-136.

#### **Rule 7.4.3. Buyer refuses delivery** BR-083

If the buyer refuses the order on any delivery attempt, the order is cancelled at once. This is not a supplier failure. For an online-paid order, the refund follows Rule 8.2.2: it starts when the supplier records Goods back in store, or automatically 72 hours after the refusal is recorded, whichever comes first; the automatic start does not confirm the goods were returned or resolve a dispute. The buyer may give an optional refusal reason (for example wrong item or damaged item); it is recorded only and does not establish fault or add a supplier failure.

> **Context.** A refusal is a clear decision by the buyer, so the order ends at once.
>
> **Source.** Shopee PH help center (Verified). Revised Oct 31, 2026 (Manual review L10).
>
> **Applies to.** Delivery orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-022: AC-S-131.

#### **Rule 7.4.4. Weather, road and vehicle problems** BR-084

Weather, road problems and vehicle breakdowns are supplier-side reasons under Rule 5.2.3; the refund follows Rule 8.2.1.

> **Context.** The buyer cannot control weather or a vehicle breakdown and should not lose money for them.
>
> **Source.** Design choice (team) (Oct 22, 2026). Revised Oct 31, 2026 (Manual review L05).
>
> **Applies to.** Failed deliveries.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-023: AC-B-165.

### **Section 7.5. Proof of delivery**

#### **Rule 7.5.1. Proof of delivery stays with the supplier** BR-085

Canvas does not collect a photo, signature or other proof of delivery. Proof of delivery follows the supplier's own delivery procedures outside the app.

> **Context.** Each supplier runs its own delivery, so signatures or photos are part of the supplier's own procedure and not an app feature.
>
> **Source.** User decision (Oct 23, 2026).
>
> **Applies to.** All delivery orders.
>
> **Release.** Not planned; priority Must (proposed).
>
> **References.** US-S-022: AC-S-129; SOP P4.
>
> **Remarks.** Replaces the earlier note that proof of delivery would come in Release 2.

### **Section 7.6. Pickup**

#### **Rule 7.6.1. Pickup collection window** BR-086

The buyer has 7 days (168 hours) from Ready for pickup to collect. If not collected, the order is cancelled with the reason "not collected". This is a buyer no-show, not a supplier failure.

> **Context.** Suppliers should not hold goods for ever for a buyer who does not come.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: R5). Revised Nov 5, 2026 (final SRS v5, FRS-B-097 and FRS-S-111): 7 days (168 hours) instead of 72 hours.
>
> **Applies to.** All pickup orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-023: AC-B-173; US-S-017: AC-S-113.

## **Article VIII. Cancellation and Refunds**

9 rules

What happens to an order and to the buyer's money when an order is cancelled, declined or fails: who may cancel and when, the full refund, refund statuses and records, and what is not handled in the first build.

### **Section 8.1. Cancellation by the buyer**

#### **Rule 8.1.1. Buyer cancels before acceptance** BR-087

The buyer may cancel an order while it is Awaiting Payment or Awaiting Acceptance, after a confirmation dialog explaining the cancellation consequences and any applicable refund. For a checkout paid online, while it is Awaiting Payment the buyer can cancel only the whole checkout (every supplier order in it), not one supplier order; to keep some items, the buyer places a new order. Cancel is not offered, and Canvas refuses it, while the result of a payment attempt is not yet known. Once the checkout is Paid, each supplier order may be cancelled on its own under this rule and Rule 8.1.2, and only that supplier's share is refunded (Rule 8.2.1). Cash on delivery and cash on pickup orders are cancelled one supplier order at a time. Expired orders are finished and cannot be cancelled.

> **Context.** The supplier has not committed yet, so cancelling costs nobody.
>
> **Source.** Design choice (team). Revised Oct 31, 2026 (Manual review L02).
>
> **Applies to.** Orders before acceptance.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.5; US-B-021: AC-B-151, AC-B-153, AC-B-158.

#### **Rule 8.1.2. Cancellation request after acceptance** BR-088

After acceptance and until the order is Ready, the buyer may ask to cancel. The supplier accepts or declines. No answer within 24 hours counts as accepted and is not a supplier failure. Once Ready, the buyer can no longer cancel or ask to cancel. Only one cancellation request is allowed per order. While a cancellation request is waiting, the supplier can only accept or decline it; Ready and Unable to fulfill are not offered, and Canvas refuses them, until the request is answered or 24 hours pass. If the 24-hour cancellation-response period expires without a supplier response, the request counts as accepted: the order is cancelled, refunded in full and does not count as a supplier failure. While a cancellation request is pending, the ready-by deadline is paused. It resumes only if the supplier declines the request before the 24-hour period expires, with the time that was left when the request arrived. If the request is accepted or assumed accepted, the order is cancelled and the buyer receives a full refund. If the cancellation-response period and the ready-by deadline expire at the same moment, the cancellation request takes precedence: the order is cancelled and refunded in full, with no supplier failure. When the request is accepted, or counted as accepted, the stock deducted for the order is restored (Rule 2.5.2).

> **Context.** Buyers sometimes need to cancel, but the supplier may already be preparing the order. The supplier answers, and silence counts as yes.
>
> **Source.** Design choice (team) (Oct 23, 2026; closes D-4/OD-6). Similar practice: Shopee Singapore cancellation approval (Verified, Singapore only). Revised Oct 31, 2026 (Manual review L07). Revised Nov 1, 2026 (Manual v1.5: Batch 5 item 4).
>
> **Applies to.** Accepted orders not yet Ready.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-021: AC-B-152, AC-B-155, AC-B-156, AC-B-157; US-S-017: AC-S-114, AC-S-115.
>
> **Remarks.** Charter 2.5 still says "cancel orders not yet accepted" (see Appendix B).

### **Section 8.2. Refunds**

#### **Rule 8.2.1. Full refund including delivery fee** BR-089

Whenever a supplier order is cancelled, declined or fails and was paid online, the buyer is refunded in full for that supplier's items plus its delivery fee. Only that supplier's share of the payment is refunded; other supplier orders are not affected. In Release 1 all orders are paid in cash, so Canvas moves no money and nothing is refunded through the app; this rule applies when online payment starts in Release 2.

> **Context.** If goods did not arrive, the buyer should not pay anything for that supplier's part. Laws set the outcome of a refund, not the amounts or times.
>
> **Source.** Design choice (team) (decisions D-4, D-5, QA-063; confirmed Oct 22, 2026). Laws set outcomes, not amounts or times: RA 7394 Art. 100, Civil Code Art. 1191, RA 11967 (Partially verified). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request). Revised Nov 5, 2026 (Manual v1.14): moved to Release 2 with online payment, refunds and replacement (final SRS v5, FRS-B-099).
>
> **Applies to.** All cancelled, declined or failed online-paid supplier orders, including pickup no-shows and accepted cancellation requests.
>
> **Exceptions.** Cash orders: nothing was paid, so there is nothing to refund.
>
> **Release.** Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-023: AC-B-164, AC-B-165; AC-S-102, AC-S-111, AC-S-135, AC-S-116; SOP P5.

#### **Rule 8.2.2. Refund after refusal** BR-090

When a buyer refuses an online-paid delivery, the supplier must record Goods back in store once the goods return. The refund process starts when this is recorded, or automatically 72 hours after the refusal is recorded, whichever comes first. From that point, the payment status shows Refund pending (Rule 8.2.3). Automatic start does not confirm that the goods were returned and does not resolve any dispute. In Release 1 all orders are paid in cash, so Canvas moves no money and nothing is refunded through the app; this rule applies when online payment starts in Release 2.

> **Context.** The supplier should have its goods back before money is returned.
>
> **Source.** Shopee PH help center, non-COD orders (Verified). Revised Oct 31, 2026 (Manual review L03). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request). Revised Nov 5, 2026 (Manual v1.14): moved to Release 2 with online payment, refunds and replacement (final SRS v5, FRS-B-099).
>
> **Applies to.** Refused online-paid deliveries.
>
> **Release.** Release 2 (later, not scheduled); online payment.
>
> **References.** US-S-022: AC-S-131.

#### **Rule 8.2.3. Refund statuses** BR-092

When a refund starts, the order shows Refund pending; when processing is confirmed it shows Refunded; if it fails it shows Refund failed. In the prototype these are simulated screen states.

> **Context.** The buyer should always know where the money is.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All refunds.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-023: AC-B-170, AC-B-169.

#### **Rule 8.2.4. Refund record** BR-093

Every refund records the amount, the reason and the checkout or supplier order it belongs to. For a refused order it also records the refusal time, who recorded Goods back in store and when (or that the refund started automatically), and the refund amount and status.

> **Context.** Every refund needs a record for later checking and reports.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Oct 31, 2026 (Manual review L03). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** All refunds.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-023: AC-B-171.

#### **Rule 8.2.5. Who makes live refunds** BR-094

With live payment, a designated Canvas operator starts refunds until automatic PayMongo refunds are verified and built. Suppliers never start refunds for online payments collected through Canvas. A refund goes to the original payment method where supported, and no number of days is promised.

> **Context.** Canvas collects the money, so Canvas must return it, and suppliers do not refund online payments.
>
> **Source.** Design choice (team) (Oct 23, 2026). PayMongo refund timing: Not verified. Revised Nov 1, 2026 (Manual v1.5: U-09). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Live online payment only.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-023: AC-B-172.
>
> **Remarks.** The operator has not been named (see Appendix B). With live payment, real refunds are started and tracked through the payment provider, with failed and duplicate refunds handled (U-11). The operator role is named "Payment Operator" and is assigned by the project lead; a person is named only when live payment is scheduled (U-09). This adds no Release 1 requirement.

### **Section 8.3. Buyer-caused failures and failed refunds**

#### **Rule 8.3.1. Charges for buyer-caused failures** BR-091

Withholding the delivery fee for buyer-caused failures and charging redelivery fees are not done in the first build.

> **Context.** Keeping a delivery fee for buyer faults needs evidence and dispute handling that do not exist yet.
>
> **Source.** Design choice (team).
>
> **Applies to.** Failed deliveries.
>
> **Release.** Second Build; priority Could (proposed).
>
> **References.** SOP P5.

#### **Rule 8.3.2. Failed refund complaint is recorded only** BR-095

If a refund fails, the buyer can file a complaint, which is recorded with status Submitted. Nobody handles it in the first build.

> **Context.** No administrator exists yet to act on a complaint, so it is only recorded.
>
> **Source.** Design choice (team) (decision R7, Oct 22, 2026). Revised Nov 1, 2026 (Manual v1.7: online payment and PayMongo moved to Release 2 at the user's request).
>
> **Applies to.** Failed refunds.
>
> **Release.**Release 2 (later, not scheduled); online payment.
>
> **References.** US-B-023: AC-B-169.
>
> **Remarks.** The real complaint channel is pending adviser review.

## **Article IX. Problem Reports and Reviews**

10 rules

How buyers report problems with an order and how reviews work: the reporting windows, the legal-rights notice, the Replace or Refund request, why reports are recorded but not resolved in the first build, and who may write or change reviews.

### **Section 9.1. Reporting a problem**

#### **Rule 9.1.1. Problem report windows** BR-098

A buyer may report a wrong, missing or damaged item within 7 days, or a product defect within 60 days. The window counts from delivery, or from hand-over for pickup orders. While an order is Awaiting buyer confirmation, the buyer may also report Order not received. Such a report starts no automatic refund and does not mean Canvas has found the supplier at fault.

> **Context.** Delivery problems show quickly, while defects may appear weeks later.
>
> **Source.** 7 days: design choice (team) (similar to Shopee PH 7-day window, Verified). 60 days: RA 7394 Art. 68(e), implied warranty of not less than 60 days (Verified). Revised Oct 31, 2026 (Manual review L04).
>
> **Applies to.** All Completed or delivered orders.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.9, 3.8; US-B-031: AC-B-201, AC-B-205; SOP P5.

#### **Rule 9.1.2. Change of mind is not a reason to report** BR-096

Change of mind is not accepted as a reason for a problem report.

> **Context.** Problem reports are for wrong, missing, damaged or defective items.
>
> **Source.** Design choice (team).
>
> **Applies to.** All problem reports.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-B-031: AC-B-202.

#### **Rule 9.1.3. Replace or refund preference** BR-097

When reporting a problem, the buyer may choose Replace or Refund. This is recorded as a request only. Supplier answers, approved replacements and cash refunds with proof come in the Second Build.

> **Context.** The report records what the buyer wants without promising an outcome the first build cannot deliver.
>
> **Source.** Design choice (team) (decision R1, Oct 22, 2026).
>
> **Applies to.** Problem reports.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-031: AC-B-206; Second Build: AC-B-203, AC-B-208, AC-S-154, AC-S-155.

#### **Rule 9.1.4. Notice on legal rights** BR-099

When the reporting window has closed, the buyer is told that the app's window does not limit their legal rights, and is shown the Canvas team contact for complaints (interim, U-04).

> **Context.** The law may give a buyer more time than the app window, so the app must not suggest otherwise.
>
> **Source.** RA 7394 Art. 68(e) (Verified); Civil Code Art. 1571 (Verified through a Supreme Court case).
>
> **Applies to.** Problem reports.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-031: AC-B-205.

### **Section 9.2. Handling of reports in the first build**

#### **Rule 9.2.1. Problem reports are recorded only** BR-100

In the first semester, problem reports are recorded with status Submitted. The supplier can view them but cannot answer them, and nobody resolves them until the admin module exists. A report needs a reason from the fixed list. For wrong, missing, damaged or defective items the buyer marks the affected lines; Order not received is a whole-order report with no lines. Wrong, damaged and defective reports need at least 1 photo; the exception "I can't provide a photo" needs a short reason and never blocks submission. Photos are optional for missing items and for Order not received, and text is optional. The photo limit is set in the SRS and enforced on the server. Photos are visible only to the reporting buyer, that order's supplier and authorized Canvas team members. A photo does not show that a complaint is valid. When messaging is added (Candidate for Release 2), the supplier may start a conversation about a Submitted report (Rule 1.4.1) unless the buyer has blocked it (Rule 1.4.2). The report screen shows a named team contact and email (interim, U-04); this does not establish that the complaint process meets the law.

> **Context.** There is no administrator to handle disputes in the first semester.
>
> **Source.** Design choice (team) (user decision, Oct 22, 2026). Revised Nov 1, 2026 (Manual v1.5: G2, R2/C4, Batch 6 B1). Kept Nov 5, 2026 after the final SRS v5 check: the "I can't provide a photo" exception stays, because a missing photo must not stop a buyer from recording a complaint (Rule 9.1.1 law basis) and Release 1 reports are records only; SRS FRS-B-133 has no exception and the SRS owner aligns it.
>
> **Applies to.** All problem reports.
>
> **Exceptions.** Supplier answers come in the Second Build; administrator handling in the 2nd Semester.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.9, 3.8; US-B-031: AC-B-207; US-S-028: AC-S-156.
>
> **Remarks.** Handling of reports is deferred to the administrator module (2nd Semester). RA 11967 Sec. 21 and 24 expect a redress mechanism (see Appendix B, U-04).

#### **Rule 9.2.2. Problem report and auto-complete** BR-101

A problem report on an order Awaiting buyer confirmation stops the 72-hour auto-complete. The order then completes automatically 7 days (168 hours) after the completion-start time (P4.1.27), unless the buyer confirms receipt earlier. No refund starts automatically. Completing the order does not resolve the report: the report stays Submitted and visible to the buyer and the supplier, and the 60-day defect window (Rule 9.1.1) is not affected.

> **Context.** An order with a reported problem should not complete silently.
>
> **Source.** Design choice (team) (Oct 22 to 23, 2026). Revised Oct 31, 2026 (Manual review L01). Remark: with live payment, whether money is released to the supplier while a report is Submitted is decided with U-11. Revised Nov 1, 2026 (Manual v1.5: R6). Kept Nov 5, 2026 after the final SRS v5 check: SRS FRS-B-094 blocks completion while a report is Submitted with no end date and lists that wait as pending; that would reopen loophole L01 (an order frozen for ever), so the 168 hours stay and the SRS owner aligns FRS-B-094.
>
> **Applies to.** Orders Awaiting buyer confirmation.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-022: AC-B-161, AC-B-162.

### **Section 9.3. Reviews**

#### **Rule 9.3.1. Reviews only after a completed order** BR-103

A buyer can review a product only on a Completed order containing it, once per product per order. A buyer account cannot review a supplier's products if its mobile number or email matches that supplier's account. Canvas checks this on the server when the review is submitted, using the current details of both accounts. Mobile numbers are first converted to one form, +639XXXXXXXXX: spaces and dashes are removed as formatting, and a valid 09XXXXXXXXX or +639XXXXXXXXX number is converted; a number that fits none of these is left unmatched. Emails are compared after trimming spaces, ignoring capitals. The check applies only to new reviews, not to orders, accounts or reviews already posted. The buyer sees: "This review is not allowed for this account." The author may edit or delete their own review within 30 days of posting (30 days is a team choice). The last edit time is shown, and a supplier reply is kept and marked "reply to an earlier version". The abusive-word filter (Rule 2.2.4) and the self-review check above apply to edits. A review the author deletes is removed from view, from the average and from the count, and is kept in the records. When a whole account is deleted, its reviews stay as "Canvas buyer" and still count; when a supplier is deleted, reviews of its products are hidden (Rule 10.3.1). The rating is the mean of the eligible 1 to 5 star reviews and is always shown with the count (for example, "5.0 · 1 review"). A review with an open report (Rule 9.3.3) keeps the report linked to the version that was reported.

> **Context.** Ratings should come from real purchases.
>
> **Source.** Design choice (team) (decision R8, Oct 22, 2026). Revised Oct 31, 2026 (Manual review L23). Revised Nov 1, 2026 (Manual v1.5: R1/A2, Batch 4 item 6).
>
> **Applies to.** All reviews.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Must (proposed).
>
> **References.** Charter 2.5; US-B-026: AC-B-181, AC-B-184.

#### **Rule 9.3.2. Suppliers cannot change reviews** BR-104

A supplier cannot edit or delete a buyer's review. It can only reply, and the reply is shown under the review.

> **Context.** Suppliers could hide bad reviews if they could edit or delete them.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All reviews.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Must (proposed).
>
> **References.** Charter 3.4; US-S-020: AC-S-124, AC-S-125.

#### **Rule 9.3.3. Reports of reviews are recorded only** BR-102

A buyer may report a review as abusive, spam or suspected fraud. The report is recorded with status Submitted and nobody handles it in the first build.

> **Context.** There is no administrator to act on review reports yet.
>
> **Source.** Design choice (team) (Oct 23, 2026).
>
> **Applies to.** All reviews.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Should (proposed).
>
> **References.** US-B-026: AC-B-185.

### **Section 9.4. Return shipping**

#### **Rule 9.4.1. Return-shipping cost for supplier-caused problems** BR-124

When a wrong item, a damaged item or a product defect reported by the buyer leads to goods being returned, the supplier bears the return-shipping cost, subject to applicable law. Change of mind is not a valid reason for a problem report (Rule 9.1.2), so no return-shipping cost is assigned for it. If the buyer and the supplier disagree on who is responsible, the report stays recorded and the cost is decided only when the administrator module can review it; Canvas does not charge the buyer automatically because the buyer made the report. Canvas does not arrange the return.

> **Context.** Returning bulky materials such as cement, steel bars or tiles can be costly. A buyer should not pay to return what the supplier got wrong, and a supplier should not pay for a buyer's change of mind. Canvas has no courier, so the rule only says who bears the cost.
>
> **Source.** Design choice (team) (decision of Oct 25, 2026). Law basis: not verified; applicable consumer law is to be checked (see Appendix B, U-26). The 60-day defect window is in Rule 9.1.1.
>
> **Applies to.** Problem reports about a wrong, damaged or defective item that lead to a return.
>
> **Exceptions.** Disputed responsibility is decided when administrators can review reports (2nd Semester). No supplier answers or returns are handled in the first build (Rule 9.2.1).
>
> **Release.** Second Build; priority Could (proposed).
>
> **References.** US-B-031: AC-B-209; US-S-028: AC-S-157; Rules 9.1.2, 9.1.3 and 9.2.1. The older HTA note "return shipping is the supplier's cost" (BR-RET-04) had no BR-### rule; this rule replaces it.

## **Article X. Data Privacy and Security**

7 rules

How accounts and personal data are protected: the one-time code at sign-in, who can see addresses and permits, account deletion, and data download.

### **Section 10.1. Sign-in**

#### **Rule 10.1.1. One-time code at sign-in** BR-105

Buyers and suppliers sign in with their password and a one-time code. The code has 6 digits, expires after 5 minutes, and resending has a wait and a limit set in the SRS. Email is the channel for every one-time code: sign-in, registration and password recovery. When no email service is connected, the prototype shows the code on screen, labelled "Simulated code (no email sent)"; this is not real verification.

> **Context.** The Charter names OTP verification for every login, which protects accounts if a password is stolen.
>
> **Source.** Client (Charter 2.1 and 3.1 name OTP verification). The 5-minute expiry is a design choice (team). Revised Nov 1, 2026 (Manual v1.5: R1).
>
> **Applies to.** All buyer and supplier sign-ins.
>
> **Exceptions.** Admin sign-in comes in the 2nd Semester.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 2.1, 3.1, 4.1; US-B-002: AC-B-010 to AC-B-016; US-S-002: AC-S-018 to AC-S-024.

#### **Rule 10.1.2. Sign-in messages do not reveal accounts** BR-106

Sign-in and forgot-password messages never reveal whether an email has an account or which credential was wrong. Registration may still say that an email or mobile number is already in use. This is a known limitation, protected by the rate limits of Rule 10.4.1, and is to be revisited before implementation.

> **Context.** Specific error messages would let outsiders find out who uses Canvas.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: L5/F1).
>
> **Applies to.** Sign-in and password reset.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-002: AC-B-012; US-B-003: AC-B-020; US-S-002: AC-S-020; US-S-003: AC-S-027.

### **Section 10.2. Access to personal data**

#### **Rule 10.2.1. Who can see a buyer's address** BR-107

A buyer's address, phone number and email are visible only to the buyer, the supplier of that order and the Canvas team. While an order is in progress, the supplier sees the delivery details it needs to fulfil it. Once the order is Completed, Cancelled, Declined or Expired, whether accepted or not, the buyer's address, phone number and email are hidden from the supplier; the supplier still sees the order ID and the buyer's display name (or first name and last initial). Order ID, payment and refund records, event history and complaint details are kept, so a refund stays traceable without showing the address. Hiding the details does not delete message history and does not allow new conversations. The server never returns hidden fields in order details, lists, history, search, data downloads (Rule 10.3.2) or exports. Notifications never include the address, phone number or email.

> **Context.** Only people who need the address to deliver or to support the order should see it.
>
> **Source.** Design choice (team) (Oct 23, 2026). Law pointer: RA 10173 (Data Privacy Act), team reading only. Revised Nov 1, 2026 (Manual v1.5: R2/C1 to C5).
>
> **Applies to.** All buyer addresses and contact details.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-B-005: AC-B-036; US-S-021: AC-S-127.

#### **Rule 10.2.2. Who can see a supplier's permit** BR-108

A supplier's business permit is visible only to that supplier and authorized Canvas team members. Permit files are served only through authorized links and are never public. Buyers see only the store label (Rule 1.2.1), never the file or its details. Team access is logged (Rule 10.4.1).

> **Context.** A permit holds business information that is not meant for other users.
>
> **Source.** Design choice (team) (Oct 23, 2026). Revised Nov 1, 2026 (Manual v1.5: N2-G3, L5/F4).
>
> **Applies to.** All uploaded permits.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-001: AC-S-014.

### **Section 10.3. Account deletion and personal data**

#### **Rule 10.3.1. Account deletion and kept records** BR-109

A user can delete their account only when they have no unfinished orders. A submitted problem report does not block deletion. Order records are kept for a retention period that is pending adviser review. For a supplier, orders Awaiting Payment count as unfinished orders, even though they are not shown to the supplier (Rule 5.1.1). An order is unfinished in any status other than Completed, Cancelled, Declined or Expired; a refused online-paid order also stays unfinished until its payment status shows Refund pending (Rule 8.2.3). A supplier must unpublish its store (Rule 2.6.2) before it can delete its account, and cannot delete it while any order remains unfinished. If a payment result is unknown, the order remains unfinished until the result is known and the order reaches its outcome under Rule 6.2.1. Canvas tells the supplier only how many orders are still in progress and the latest deadline among them, without buyer details. Canvas enforces this on the server, and deletion is allowed once every such order is finished. After an account is deleted, its name and contact details are no longer shown to other users. A deleted buyer's reviews stay, shown as "Canvas buyer", and still count in ratings; elsewhere the deleted user is shown as "Deleted account", and no one can send it messages. A deleted supplier's store and listings are removed from view. Reviews on those listings, with their ratings and the supplier's replies, are hidden from public view but kept in the records, and no visible rating is shown from them. Orders, problem reports, reviews, replies, messages, supplier failures under Rule 5.2.3 and buyer-side counts under Rule 5.2.4 are kept with the order records for the retention period, which is pending adviser review. A Submitted problem report does not block deletion and stays visible to the other party. A new account made with the same details is not linked to the deleted account's records. A buyer cannot delete the account while any refund is Refund pending or Refund failed, or while an order has a "refund needed" flag (Rule 6.4.3). This refund hold is separate from "unfinished" and does not change Rule 1.4.1. The server checks the hold at the moment of deletion. The hold lifts only when the status actually becomes Refunded and no other restriction applies; a new attempt alone never lifts it, and a refund is never described as resolved because an attempt was made. The buyer sees the reason, the affected orders with their refund statuses, and a link to the failed-refund complaint (Rule 8.3.2). A supplier cannot delete while any order that the supplier could see (Rule 5.1.1) has Refund pending or a "refund needed" flag; a failed refund alone does not block a supplier, because Canvas makes the refunds (Rule 8.2.5). As an interim way out of an open-ended hold, pending the adviser (U-29): a buyer whose refund has failed (not one whose refund is pending) may still delete after a written warning that the refund record and the claim stay. A successful deletion ends the current session and every other session (Rule 10.4.1).

> **Context.** Users control their accounts, but orders that other people depend on are kept.
>
> **Source.** Design choice (team) (gap review M5, Oct 23, 2026). Retention period: pending adviser review; never describe it as required by law. Revised Oct 31, 2026 (Manual review L16, L25). Revised Nov 1, 2026 (Manual v1.5: R3/B1 to B5, R4/D5, F5).
>
> **Applies to.** Buyer and supplier accounts.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Must (proposed).
>
> **References.** US-B-005: AC-B-031, AC-B-033, AC-B-034; US-S-005: AC-S-038, AC-S-039.
>
> **Remarks.** RA 10173 Sec. 16(e) covers suspending, blocking, removing or destroying data, not a general "erasure" right (lawphil text, team reading, not legal advice).

#### **Rule 10.3.2. Download my data** BR-110

Buyers and suppliers can download a file of their own account data. The download is a JSON file plus a readable summary. It covers the user's profile, addresses, orders (the user's own copy), payments and refunds, reports, reviews and the message threads the user took part in. Message threads include the other party's messages but not the other party's contact details. It excludes passwords, codes and any data hidden under Rule 10.2.1. The file is generated and authorized on the server, and changing an ID never returns another user's data. Whether data-portability rights add conditions is an adviser question (U-05).

> **Context.** Lets users see what Canvas holds about them.
>
> **Source.** Design choice (team). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 14).
>
> **Applies to.** Buyer and supplier accounts.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Should (proposed).
>
> **References.** US-B-005: AC-B-030; US-S-005: AC-S-037.

### **Section 10.4. Security**

#### **Rule 10.4.1. Security and incident handling** BR-128

Canvas enforces every permission and validates every input on the server, not only by hiding buttons. Users open only the records and files they are allowed to see, and changing an ID or a file reference never shows another user's data. Passwords are hashed with a secure password-hashing method and never stored as plain text. The SRS makes each security requirement measurable and testable, with an acceptance criterion for: password rules, failed sign-in limits, code resend wait and limit, session timeout, upload file types and sizes, rate limits and logging. Team-set numbers are labelled design choices, and OWASP ASVS is a reference to evaluate against, not a standard Canvas claims to follow. Rate limits apply to sign-in, code requests, forgot password, registration, messages, reviews and reports. Security events are logged with server time stamps; logs never contain passwords, one-time codes or payment secrets, and only authorized team members can read them. Keys stay out of source code, repositories and browser bundles, and the prototype uses test keys and synthetic data only. Product images, report photos, permits and all other uploads are validated on the server for type, size and content; permits are served only through authorized access. All traffic uses HTTPS. A password reset or an account deletion ends every other active session, and a deletion also ends the current one. Team members use named accounts with least privilege. Every view or download of an address, permit or report photo by a team member is logged (who, which kind of record, when, which action), including bulk access and exports where feasible, without copying the personal data itself; the log is protected from changes and its retention follows U-05. A team document, "Privacy and security incident procedure", says who receives a report of a leak (the privacy contact named in the Privacy Notice), who assesses it and what is recorded. As a team step, a suspected leak is reported to the project lead and the adviser within 24 hours of discovery. That step is a team procedure, not a legal deadline, and Canvas makes no compliance claim until the adviser reviews it.

> **Context.** The app holds addresses, phone numbers, permits and payments. Hiding a button is not protection; the server must refuse what a user may not do.
>
> **Source.** Design choice (team) (Manual review L5, F1 to F5, L2, Batch 4 item 15, Oct 31, 2026; applied in v1.5). INTERIM: the 24-hour internal step and the incident procedure wait for the adviser (U-32).
>
> **Applies to.** All users, the Canvas team and the system.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Security requirements are listed in the SRS handoff document; ACs updated in the US-AC file (manual v1.5). Input checks and password-rule errors: US-B-001: AC-B-004, AC-B-212; US-B-014: AC-B-213; US-S-001: AC-S-158, AC-S-159; US-S-013: AC-S-084 (the password values stay with the SRS).
>
> **Remarks.** The SRS v1 (Sep 28, 2026) is not in the project files, so the password, lockout, code resend and session values (N4) are not checked here.

## **Article XI. Administration and Team-Prepared Data**

8 rules

What waits for the second-semester admin module, what the team prepares as fixed data in the first semester, and the aids the team uses for testing.

### **Section 11.1. Administrator functions (2nd Semester)**

#### **Rule 11.1.1. Administrator functions in the second semester** BR-111

All administrator functions (components 4.1 to 4.6: login, dashboard, user management, product oversight, reports and notifications) are built in the second semester.

> **Context.** The first semester delivers the buyer and supplier prototype within the time available.
>
> **Source.** User decision (Oct 22, 2026). Remark: Draft grounds for rejecting or suspending accounts (N1, nothing enforced in Release 1): objective criteria, a recorded reason, notice to the account and an appeal route, with measurable thresholds set before implementation. "Repeated supplier failures" stays provisional until the threshold and counting rules are defined. An expired permit never causes automatic suspension without a defined notice and a chance to replace the permit. The buyer-side count is not a ground unless a threshold is approved later. Revised Nov 1, 2026 (Manual v1.5: N1 draft).
>
> **Applies to.** The whole admin module.
>
> **Release.** 2nd Semester; priority Must (proposed).
>
> **References.** Charter 4.1 to 4.6; US-A-001 to US-A-012; SOP P7.

#### **Rule 11.1.2. Read-only order monitoring for administrators** BR-115

In the second semester, administrators can view orders, filter them by status, see failed or cancelled orders with reasons, and handle problem reports. They cannot change orders.

> **Context.** Administrators need oversight without changing buyer and supplier transactions.
>
> **Source.** Design choice (team) (T-014 adopted, Oct 22, 2026).
>
> **Applies to.** Admin module.
>
> **Release.** 2nd Semester; priority Should (proposed).
>
> **References.** Charter 4.2, 4.5; US-A-004: AC-A-008, AC-A-009.

### **Section 11.2. Team-prepared data**

#### **Rule 11.2.1. Team-prepared catalog data in the first semester** BR-112

In the first semester the team prepares the product categories, item types and required specifications as fixed data. There is no admin screen for them.

> **Context.** Suppliers need category and specification lists before the admin module exists, so the team prepares them.
>
> **Source.** User decision (Oct 22, 2026).
>
> **Applies to.** Product catalog data.
>
> **Exceptions.** Managing these lists in an admin screen comes in the 2nd Semester (Charter 4.4).
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Charter 4.4; US-A-003: AC-A-005 to AC-A-007; SOP P7.

#### **Rule 11.2.2. Team review of supplier-added values** BR-113

Values that suppliers add to specifications are reviewed by the team during testing. There is no admin screen for this in the first build.

> **Context.** Someone has to catch wrong values before the admin module exists, so the team does it during testing.
>
> **Source.** Design choice (team).
>
> **Applies to.** Supplier-added values.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-012: AC-S-081; US-A-003: AC-A-007 (2nd Semester).
>
> **Remarks.** This review happens after the value is live, so it does not prevent mistakes.

#### **Rule 11.2.3. Data preparation by research or web scraping** BR-116

The location list, product specification lists and pick-list values are prepared by research or web scraping as data preparation, not as an app feature. Collection checks the site's terms and robots.txt, avoids login pages and personal data, and labels the data as reference data with its source and date.

> **Context.** Real suppliers are not signed up, and an adviser suggested web scraping for item specifications. It prepares data and is not an app feature.
>
> **Source.** Adviser feedback (Elec1: web scraping for seller data); method is a design choice (team) (Oct 22 to 23, 2026).
>
> **Applies to.** All seed data.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Concept paper adviser comments; US-S-006: AC-S-044; US-B-016: AC-B-101.
>
> **Remarks.** Not yet done. The source of the location list stays open until it is.

#### **Rule 11.2.4. Wrong-category flags are stored only** BR-114

A buyer can flag a product as wrongly categorized or described. The flag is stored, and nobody corrects it in the first build.

> **Context.** Flags give data for later correction without promising a fix now.
>
> **Source.** Design choice (team) (Oct 22, 2026).
>
> **Applies to.** All listings.
>
> **Release. Candidate for Release 2 (1st Semester only if development time allows; the final SRS v5 lists it as Future Release, Not Scheduled)**; priority Should (proposed).
>
> **References.** US-B-009: AC-B-057.

### **Section 11.3. Testing aids**

#### **Rule 11.3.1. Test data is labelled** BR-117

Synthetic test data, example prices and example fees are labelled as made-up test data in the app and in all documents. Demo accounts are flagged as test accounts, and a "Test environment" banner shows on every screen.

> **Context.** An adviser suggested synthetic data for the presentation. Labelling stops test numbers being mistaken for real prices.
>
> **Source.** Adviser feedback (Elec1: create synthetic data for presentation); design choice (team). Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 11).
>
> **Applies to.** All prototype data and documents.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Concept paper adviser comments.

#### **Rule 11.3.2. Timer fast-forward in testing only** BR-118

The team can fast-forward order timers in the test environment only, to demonstrate timeouts. Real durations do not change, and buyers and suppliers never have this control in a live deployment. Simulated payment results also work only in the test environment. The reset script runs only in the test environment, is protected against use anywhere else, exposes no credentials, and never erases security or access logs.

> **Context.** Advisers asked that every process can be shown in the presentation. Waiting 24 hours or 72 hours is not possible in a demo.
>
> **Source.** Design choice (team) (gap review S11, Oct 23, 2026). Adviser feedback: "make sure every process can be shown during presentation". Revised Nov 1, 2026 (Manual v1.5: Batch 4 item 11).
>
> **Applies to.** Test environment only.
>
> **Release.** 1st Semester; priority Should (proposed).
>
> **References.** US-S-017: AC-S-118.

## **Article XII. Scope, Approval and Legal Position**

5 rules

Who the first version is for, what is left for Release 2, who approves scope changes, and what Canvas does and does not claim about the law.

### **Section 12.1. First-version scope**

#### **Rule 12.1.1. Release 1 users and suppliers** BR-119

The first version is designed for homeowners and DIY buyers, and for hardware retailers as suppliers.

> **Context.** Most survey respondents were homeowners and retailer-level suppliers, and bulk logistics are not validated.
>
> **Source.** Design choice (team) (scope adopted Oct 22, 2026).
>
> **Applies to.** Whole application.
>
> **Exceptions.** Large distributors and bulk buyers may be considered in Release 2.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Concept paper delimitations "Homeowners and DIY buyers", "Hardware retailers as suppliers".
>
> **Remarks.** Whether contractors and engineers are excluded or allowed when their orders fit is worded differently across documents (see Appendix B).

#### **Rule 12.1.2. Work deferred to Release 2** BR-120

Bulk procurement, requests for quotation, specialized hauling, weight or trip pricing, scheduled and multi-trip delivery, split delivery and pickup, partial acceptance and substitutions, and government-database verification are not in the first version.

> **Context.** Each of these needs time, partners or data access the team does not have.
>
> **Source.** Design choice (team) (Oct 22, 2026). Remark: Second Build items are planned after the 2nd Semester admin module, unless the project lead schedules one earlier in writing; an earlier schedule never silently changes the approved scope (U-19). Any future AI feature is optional and is never required for ordering or product matching (U-22). Revised Nov 1, 2026 (Manual v1.5: U-19, U-22).
>
> **Applies to.** Whole application.
>
> **Release.** Release 2; priority Could (proposed).
>
> **References.** Concept paper delimitations.

### **Section 12.2. Approval of scope changes**

#### **Rule 12.2.1. Who approves scope changes** BR-121

Only the client may approve changes to the business proposal for the minimum viable product. The development team decides what it can build within the available time.

> **Context.** Keeps the client in control of what the product is while the team controls what it can build.
>
> **Source.** Concept paper delimitation "Scope changes".
>
> **Applies to.** All scope changes.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Project Charter (approval).

### **Section 12.3. Legal position**

#### **Rule 12.3.1. No verification of certifications or clearances** BR-122

Canvas does not verify product certification marks (such as ICC or PS marks) or regulatory clearances.

> **Context.** The team has no access to government databases, so any claim of verified certification would be false.
>
> **Source.** User decision 11 (Oct 22, 2026). Law context: RA 11967 Sec. 21(e) asks e-marketplaces to prohibit the sale of regulated goods unless permit and licence information is provided, and Sec. 26 protects good-faith reliance on supplier documents (Partially verified). Whether construction items are regulated goods: Not verified.
>
> **Applies to.** All listings.
>
> **Exceptions.** Verification may come in Release 2 if access to verification sources is arranged.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** US-S-001: AC-S-013.
>
> **Remarks.** Verification of clearances is deferred to the administrator module (2nd Semester) and Release 2. The app is not called legal or compliant until the adviser or counsel confirms.

#### **Rule 12.3.2. Design numbers are not legal requirements** BR-123

Time limits, counts and windows in this manual (for example 24 hours, 72 hours, 6 hours, 7 days) are Canvas design choices unless a law is named. Laws are cited only for outcomes, such as the buyer getting their money back. Before implementation the team consults 3 to 5 retailers, with consent, recording only the store name and role; a timer changes only through a new decision (U-16). The same applies to counts and windows: for example 72 hours, not "3 days".

> **Context.** Readers should not mistake the team's time limits for legal requirements.
>
> **Source.** Legal check of RA 11967, RA 7394 and the Civil Code (Partially verified; lawphil text only; implementing rules not read). Revised Nov 1, 2026 (Manual v1.5: U-16).
>
> **Applies to.** Whole manual and all project documents.
>
> **Release.** 1st Semester; priority Must (proposed).
>
> **References.** Legal decision sheet; Proponent change list.

# SUPPLEMENTARY MATTERS

## **S1. Exceptions and Special Cases**

Each rule states its own exceptions. The paragraphs below gather the special cases that the rules already settle, so that readers can find them in one place. It adds no new rule.

**S1.1A delivery fee becomes missing after the store was published.** The fee shows "Delivery fee not set", checkout for that supplier is blocked, and a missing fee is never treated as ₱0. (Rules 7.2.1 (BR-072), 7.2.5 (BR-076), 4.1.3 (BR-040).)

**S1.2A supplier does not deliver to the buyer's address.** Its items show "Out of reach", cannot be added to the cart (except as Pickup only where offered). Changing the address checks the cart again. (Rules 7.2.2 (BR-073), 7.2.4 (BR-075).)

**S1.3An item is over its maximum deliverable quantity.** The buyer switches that supplier's whole order to Pickup only (where offered) or reduces the quantity. An order is never part delivery and part pickup. (Rules 7.3.2 (BR-079).)

**S1.4A price changes while the item is in the cart.** The buyer sees the old and new price and must acknowledge the change before placing the order. (Rules 3.1.2 (BR-023).)

**S1.5Stock is short at acceptance or when online payment is confirmed.** At acceptance the supplier must decline with "Out of stock"; at payment confirmation only that supplier's order is cancelled and refunded. The supplier enters the current stock of each short line in the same step. A stock decline before acceptance does not add to the failure count. (Rules 5.1.3 (BR-042), 6.2.3 (BR-064), 5.2.3 (BR-047).)

**S1.7The buyer asks to cancel after acceptance and the supplier does not answer.** No answer within 24 hours counts as accepted and is not a supplier failure. While the request waits, the supplier cannot mark Ready and the ready-by deadline is paused. (Rules 8.1.2 (BR-088).)

**S1.8The buyer refuses the delivery.** The order is cancelled at once and it is not a supplier failure. This applies on any attempt. For an online-paid order the refund starts when the supplier records Goods back in store, or automatically 72 hours after the refusal. (Rules 7.4.3 (BR-083), 8.2.2 (BR-090).)

**S1.9A cash on delivery buyer cannot pay the full amount.** The supplier records a failed delivery with the reason "payment short". It is not a supplier failure. (Rules 6.3.3 (BR-062).)

**S1.10Weather, road problems or a vehicle breakdown cause a failed delivery.** These are supplier-side reasons; the buyer gets a full refund. (Rules 7.4.4 (BR-084), 5.2.3 (BR-047).)

**S1.11A pickup order is not collected within 7 days (168 hours).** The order is cancelled with the reason "not collected". It is a buyer no-show, not a supplier failure, and adds one buyer-side count. (Rules 7.6.1 (BR-086), 5.2.4 (BR-125).)

**S1.12Two events happen close together on one order.** The first valid event recorded stands, using the server time; an action after its deadline is refused. (Rules 5.4.2 (BR-051), P4.2.9.)

**S1.13A problem is reported while the order is Awaiting buyer confirmation.** The 72-hour auto-complete stops, and the order completes automatically 168 hours after the recorded Delivered or hand-over time unless the buyer confirms earlier. No refund starts automatically, and the report stays Submitted. (Rules 9.2.2 (BR-101), 5.5.2 (BR-053).)

**S1.14The reporting window has closed.** The buyer is told that the app's window does not limit their legal rights. (Rules 9.1.4 (BR-099).)

**S1.15A refund fails (Release 2, online payment only).** The order shows Refund failed. The buyer can file a complaint, which is recorded only. (Rules 8.2.3 (BR-092), 8.3.2 (BR-095).)

## **S2. Compliance, Violations and Enforcement**

This manual sets no fines, penalties or suspensions, and gives no person the power to impose them. The project has set only the measures below.

**S2.1Checks built into the app.** Canvas enforces rules by blocking actions that break them. For example, a listing cannot go live until its required specifications are filled (Rule 2.2.1), buyers and suppliers see only the actions valid for the order's status (Rule 5.4.2), and an order cannot be placed while a delivery fee is pending (Rule 4.1.3).

**S2.2Automatic cancellation by timer.** An order is cancelled automatically when a time limit passes: the 24-hour response (Rule 5.1.4), the ready-by deadline (Rule 5.2.1), the delivery and redelivery deadlines (Rules 7.4.1 and 7.4.2) and the pickup window (Rule 7.6.1). An unpaid online order becomes Expired after 6 hours (Rule 6.2.1). Time limits are counted as set out in P4.2.9, and the buyer and supplier are notified (Rule 5.6.1). Refunds follow Article VIII.

**S2.3Supplier failure count and buyer-side count.** Supplier failures add one to the supplier's failure count (Rule 5.2.3), and buyer-side endings add one to the buyer-side count (Rule 5.2.4); an order never adds to both. In the first build both counts are stored but not reviewed, and no action follows from them until the admin side exists.

**S2.4Records only.** Problem reports (Rule 9.2.1), reports of reviews (Rule 9.3.3), wrong-category flags (Rule 11.2.4) and failed refund complaints (Rule 8.3.2) are recorded with status Submitted. Nobody handles them in the first build. Reports of messages (Rule 1.4.2) are recorded only in the same way. Reviews, review reports, wrong-category flags and message reports are Candidate for Release 2 (Nov 5, 2026, final SRS v5).

**S2.5Not done in the first build.** Rejecting or suspending accounts comes with the admin module in the second semester (exception to Rule 1.1.1); the grounds for it are not yet set. Withholding the delivery fee for buyer-caused failures and charging redelivery fees are Second Build items (Rule 8.3.1).

## **S3. Rule Amendments and Version Control**

**S3.0Proposing a change.** The Business Analysis Team records each proposed change to a rule, with its reason and source, in the Change History below and in the Business Rules Catalog.

**S3.1Approval.** A rule becomes an approved business policy only after the Proponent approves it (Appendix B, U-01). Changes to the business proposal for the minimum viable product are approved by the client only (Rule 12.2.1).

**S3.2Identifiers.** BR-### identifiers are never reused. A dropped rule keeps its identifier and is marked as dropped. A rule moved to another section gets a new rule number, and Appendix A is updated.

**S3.3Keeping the two documents aligned.** This manual and the catalog BRC-CAN-001 must state the same rules. A difference between them is treated as an error to be corrected in both. Until the catalog is updated, this Manual prevails, and the Change History lists each difference.

**S3.4Versions.** Each issued version gets a new version number and date, and both documents name the version of the other they match.

### **Change History**

**Version 1.0, Oct 25, 2026.** First version of the manual. The 123 rules of the Business Rules Catalog BRC-CAN-001 v1.2 are arranged into 12 Articles with numbered Sections and Rules; each rule keeps its BR-### identifier. Adds the preliminary matters, exceptions, compliance and amendment sections, a cross-reference table, the open items and the scenarios. No rule was added, removed or changed. Prepared by the Business Analysis Team. Approval pending.

**Version 1.1, Oct 25, 2026.** All tables in the body replaced with numbered paragraphs, in the style of a law or company manual: rule details, release labels, definitions, interpretation, exceptions, change history and the appendices. Rule wording, numbering and BR-### identifiers are unchanged. Prepared by the Business Analysis Team. Approval pending.

**Version 1.2, Oct 25, 2026.** Law basis added from RA 11967 (Supreme Court E-Library copy; Partially verified). Rules 1.1.1 (BR-001), 1.2.1 (BR-002), 1.2.2 (BR-003) and 12.3.1 (BR-122) now cite their law basis or context in their Source line; BR-002 now separates the law basis from the design choices. The Rule statement of BR-003 gains one sentence on the supplier's responsibility for listings, product quality, permits and clearances, subject to applicable law. Remarks of BR-001, BR-002, BR-003, BR-100 and BR-122 now say that review and handling are deferred to the administrator module (2nd Semester). Appendix B: U-03 and U-04 reworded; U-23, U-24 and U-25 added. The catalog BRC-CAN-001 v1.2 has not been updated with these changes. Prepared by the Business Analysis Team. Approval pending.

**Version 1.3, Oct 25, 2026.** Two decisions added. (1) Payment retry (closes U-02): Rule 6.2.1 (BR-058) now says a failed attempt keeps the order Awaiting Payment and the buyer may pay again on the same order until the 6-hour window ends, never while the result is unknown, and an Expired or cancelled order is not reopened; Payment failed is removed from the order status list of Rule 5.4.1 (BR-050) and stays in the payment status; Rule 8.1.1 (BR-087) now says only Expired orders are finished. (2) Return shipping: new Rule 9.4.1 (BR-124, Second Build) in a new Section 9.4: the supplier bears the return-shipping cost for wrong, damaged or defective goods, subject to applicable law, with no automatic charge to the buyer in a dispute. Article IX now has 10 rules and the manual 124. Also: P3.3 gains a "Returns" delimitation, P3.5 and the Document Control source line state that the catalog is not updated, Appendix A, B (U-02 closed, U-26 added) and C updated. The catalog BRC-CAN-001 v1.2 was not changed and now lacks BR-124 and the retry wording. Prepared by the Business Analysis Team. Approval pending.

**Version 1.4, Oct 31, 2026.** Introduction wording changed (homeowners and retailers; proposed rules, identified constraints); this was first issued as file "v3, 26.10.2026" without a version entry. Decisions L01 to L26 of the Oct 31, 2026 loophole review applied: Rules 1.2.1 (BR-002, permit expiry), 1.4.1 (BR-006), 2.2.3 (BR-011), 2.6.2 (BR-021), 3.1.1 to 3.1.3 (BR-022 to BR-024), 3.4.1 (BR-029, renamed "Priced, Not stocked or Over delivery limit"), 3.4.3 (BR-031), 5.1.3 (BR-042), 5.2.3 (BR-047), 5.3.1 and 5.3.2 (BR-048, BR-049), 5.4.1 (BR-050, status notes), 5.5.1 (BR-052), 5.5.2 (BR-053, renamed "Pickup hand-over and buyer confirmation"), 6.2.1 (BR-058), 6.3.4 (BR-063), 6.4.3 (BR-067), 7.2.1 (BR-072, zones and lead time 0 to 14 days), 7.2.5 (BR-076), 7.4.1 to 7.4.4 (BR-081 to BR-084), 8.1.1 and 8.1.2 (BR-087, BR-088), 8.2.2 (BR-090, renamed "Refund after refusal"), 8.2.4 and 8.2.5 (BR-093, BR-094), 9.1.1 (BR-098), 9.2.2 (BR-101, renamed "Problem report and auto-complete"), 9.3.1 (BR-103) and 10.3.1 (BR-109). New Rule 5.2.4 (BR-125, buyer-side count) and new Section 5.6 with Rule 5.6.1 (BR-126, notifications and reminders); Article V now has 15 rules and the manual 126. New definitions P4.1.24 to P4.1.26 and P4.2.9 (time limits); P4.1.16 updated. P3.4 item 8 extended and item 10 added. P3.5 and S3.3 now say this Manual prevails until the catalog is updated. S1 and S2 updated. Appendix A, B (A-03, U-01, new U-27 and U-28) and C updated. The catalog BRC-CAN-001 v1.2 was not changed and now differs in every rule listed here. U-12 (homeowners or contractors) stays open. Prepared by the Business Analysis Team. Approval pending.

**Version 1.5, Nov 1, 2026.** The remaining decisions of the Oct 31 to Nov 1, 2026 rules review are applied (Loophole decisions log, "READY TO APPLY AS v1.5", Batches 1 to 7). New rules: Rule 1.1.2 (BR-127, mobile number and email formats, one account each, email change code), Rule 1.3.2 (BR-130, Terms, Privacy Notice, versions and age), Rule 1.4.2 (BR-129, report and block in messages, with the Scheduled and Active block) and new Section 10.4 with Rule 10.4.1 (BR-128, security and incident handling). Changed rules: 1.2.1 (BR-002, permit label and test-prototype notice), 1.2.2 (BR-003), 1.2.3 (BR-005, required store fields), 1.3.1 (BR-004), 1.4.1 (BR-006, report exception and block), 2.2.2 (BR-010), 2.2.4 (BR-012), 2.3.3 (BR-017), 2.5.1 (BR-018, stock checks at Place Order and acceptance), 2.5.2 (BR-019, stock restore), 2.6.1 (BR-020, order copy), 2.6.2 (BR-021), 3.1.2 (BR-023), 3.1.3 (BR-024), 4.1.2 (BR-038), 4.3.1 (BR-054, interim wording), 5.2 and 5.5 (BR-052, BR-053 and 9.2.2 BR-101, completion-start time), 5.6.1 (BR-126), 6.1.2 and 6.1.3 (BR-056, BR-057, one payment method per checkout), 6.4.3 (BR-067, wrong-amount payments), 6.4.4 (BR-068), 7.2.2 and 7.2.3 (BR-073, BR-074), 7.4.1, 7.4.2 and 7.6.1 (BR-081, BR-082, BR-086, "72 hours" wording), 8.1.2 (BR-088), 8.2.5 (BR-094), 9.2.1 (BR-100, report contents), 9.3.1 (BR-103, review edits and ratings), 10.1.1 and 10.1.2 (BR-105, BR-106), 10.2.1 and 10.2.2 (BR-107, BR-108), 10.3.1 and 10.3.2 (BR-109, refund hold; BR-110, download), 11.1.1 (BR-111, N1 draft), 11.3.1 and 11.3.2 (BR-117, BR-118), 12.1.2 (BR-120) and 12.3.2 (BR-123). New definition P4.1.27 (completion-start time); P4.1.25 and P4.2.9 extended; P3.4 items 10 and 11. Appendix B: U-09, U-10, U-15 to U-17, U-19 and U-22 closed or recorded; adviser items carry INTERIM positions; new open items U-29 to U-33. Batch 6 positions are interim and no legal conclusion; U-12 is a team proposal and is NOT approved; U-11 stays open (Q5). The manual now has 130 rules. The catalog BRC-CAN-001 is not updated and still differs in every rule listed here. The table-of-contents page numbers are stale: update the field in Word. Prepared by the Business Analysis Team. Approval pending.

**Version 1.6, Nov 1, 2026.** One change, at the user's request: new order status Out for delivery for delivery orders (Rule 5.4.1, BR-050; Rule 7.4.1, BR-081). The status sits between Ready for delivery and Delivered; the supplier selects it when the order leaves the store, and Mark delivered and a failed attempt follow it. It starts no deadline and does not extend the 72 hours of Rule 7.4.1. Appendix C (BR-081) and Appendix B (new open item U-34) are updated. The order status list now has 11 statuses. Nothing else changed: the payment decisions (cash on delivery only, PayMongo in Release 2) are not applied in this version. The catalog BRC-CAN-001 is not updated. The table-of-contents page numbers are stale: update the field in Word. Prepared by the Business Analysis Team. Approval pending.

**Version 1.7, Nov 1, 2026.** At the user's request: Release 1 payment is cash only. PayMongo and all online payment move to Release 2 (see Rules 6.1.1 to 6.4.4 and 8.2.3 to 8.3.2). Appendix A and the Appendix C examples still show online-payment cases; read them as Release 2.

**Version 1.8, Nov 1, 2026.** One change, at the user's request, to match the Figma design: the store contact number must be a Philippine mobile number, stored as +639XXXXXXXXX; a landline with area code is no longer accepted (Rule 1.1.2, BR-127). It is still not an account identifier and the uniqueness check does not apply to it. Nothing else changed. The catalog BRC-CAN-001 is not updated. Prepared by the Business Analysis Team. Approval pending.

**Version 1.9, Nov 1, 2026. AC references renumbered to match the US-AC ID renumbering (AC-B 001 to 211, AC-S 001 to 157, AC-A 001 to 019); no rule text changed. This entry was added in v1.10; the v1.9 file had no entry of its own. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.10, Nov 3, 2026. Synced with the frozen US-AC v7 (Nov 3, 2026). No rule statement changed. References added: Rule 1.1.1 (AC-B-214, AC-S-160 registration complete), Rule 2.4.2 (AC-B-213), Rule 4.1.1 (AC-B-215 All carts), Rule 5.5.1 (AC-B-147 Confirm receipt), Rule 10.4.1 (AC-B-004, AC-B-212, AC-B-213, AC-S-084, AC-S-158, AC-S-159). New Remarks: Rule 5.4.2 (AC-S-110 repeated status actions; method left to the SRS) and Rule 5.6.1 (no payment reminder in Release 1, AC-B-175). Appendix C gains three human-error scenarios (AC-S-110; AC-B-213 and AC-S-084; AC-B-212, AC-S-158 and AC-S-159). Document Control now shows v1.10 (the v1.9 file still showed 1.8). The catalog BRC-CAN-001 is not updated. The table-of-contents page numbers are stale: update the field in Word. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.11, Nov 3, 2026. One wording change, at the user's request, to match Release 1 behavior, US-AC v7 (AC-S-004, AC-S-008) and Figma SCR-S-13: Appendix C, Rule 1.1.1 use case now reads "In Release 1, supplier accounts are active immediately. Stores and product listings are auto-approved. Business permits are stored with the application and are not reviewed." instead of "The account moves from Pending review to Approved automatically, labelled auto-approved." No rule statement changed (Rule 1.1.1 already says accounts, stores and listings are approved automatically). The catalog BRC-CAN-001 is not updated. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.12, Nov 5, 2026. Synced with US-AC v7 after the final SRS v5 (Nov 4, 2026), at the user's request. Release changed from 1st Semester to Candidate for Release 2 (1st Semester only if development time allows) for Rules 1.4.1 (BR-006), 1.4.2 (BR-129), 9.3.1 (BR-103), 9.3.2 (BR-104), 9.3.3 (BR-102), 10.3.1 (BR-109), 10.3.2 (BR-110) and 11.2.4 (BR-114), in the rules and in Appendix A. Messaging pointers removed from Release 1 text: Rule 1.3.2 (a user who refuses new Terms can finish open orders and see history), Rule 3.1.1 (BR-022, special requests), Rule 8.1.2 (once Ready the buyer can no longer cancel or ask to cancel), Rule 9.2.1 (the supplier views reports but cannot answer them) and Appendix C. Rule 9.1.4 now also shows the team complaint contact (interim, U-04), matching AC-B-205. Appendix C Rule 1.3.2 now cites AC-B-017 and AC-S-049. S2.4 notes the deferred records. Not changed (open items B to F, kept for later): pickup window (Rule 7.6.1), report and auto-complete (Rule 9.2.2), the photo exception (Rule 9.2.1), and recipient fields at checkout. The catalog BRC-CAN-001 is not updated. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.13, Nov 5, 2026. Final SRS v5 conflicts B to F resolved (the item F wording was later removed in Version 1.15), at the user's request (decided by balancing the SRS with the locked loophole decisions and the law basis). B: the pickup window is 7 days (168 hours) from Ready for pickup (Rule 7.6.1, BR-086; S1.11; A-03; Appendix C), following SRS FRS-B-097 and FRS-S-111. C: kept 168 hours after a report (Rule 9.2.2, BR-101; loophole L01); SRS FRS-B-094 is left for the SRS owner. D: kept the "I can't provide a photo" exception (Rule 9.2.1, BR-100); SRS FRS-B-133 is left for the SRS owner. E: checkout stays address-only; the recipient name and mobile come from the account and are stored with the order (Rule 7.1.3, Rule 2.6.1). Other wording: search sort is price low to high or newest, with rating sort waiting for reviews (Candidate for Release 2); "Delivery fee not set" replaces "pending supplier confirmation" (Rule 4.1.3, S1.1, Appendix C); Rules 1.3.1 and 1.3.2 now use a date of birth field (under 18 refused) instead of the 18+ tick; the Appendix C supplier use case adds the status "Active (auto-approved)". The catalog BRC-CAN-001 is not updated. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.14, Nov 5, 2026. At the user's request, refund and replacement rules follow the cash-only Release 1 and the final SRS v5 (FRS-B-099): Rules 5.3.1 (BR-048), 5.3.2 (BR-049), 8.2.1 (BR-089) and 8.2.2 (BR-090) move to Release 2. Appendix A now matches the Release line of every rule (online payment and refund rules show Release 2). The Appendix C Unable to fulfill use case no longer promises a refund or replacement in Release 1, and S1.15 is marked Release 2. Prepared by the Business Analysis Team. Approval pending.**

**Version 1.15, Nov 7, 2026. At the user's request, the materials comparison feature is removed: Sections 3.2 to 3.5 with Rules BR-025 to BR-036, definitions P4.1.9 and P4.1.12, limitation P3.4 item 9 (later items renumbered), the delimitation on comparison limits, scenario S1.6, and the matching rows of Appendices A, B and C. Related wording is removed from the introduction, P4.1.1, Article II, Rule 3.1.1, Rule 5.1.2 context, the search rule, S1.1, S1.2 and the Remarks. The removed rule, definition and scenario numbers are left as gaps, and the manual now has 118 rules. Concept Paper problem numbers in this manual follow Concept Paper v10. Prepared by the Business Analysis Team. Approval pending.**

## **S4. References**

**Project documents**

- Canvas Business Rules Catalog, BRC-CAN-001 v1.2 (Oct 23, 2026), file "Canvas Business Rules Catalog BRC-CAN-001 v1.2 highlighted.23.10.2026.docx". Source of every rule in this manual.

- Project Charter, Rev. 3 draft (Oct 23, 2026), file "Draft Project Charter-v1 rev3 highlighted.23.10.2026.docx".

- Project Context Concept Paper v2, scope v8 (Oct 23, 2026), and its limitations and delimitations text.

- User Stories with Acceptance Criteria v4, final charter rev3 consistency (Oct 25, 2026), file "Draft User Stories with Acceptance Criteria-v4 final charter rev3 consistency retry return.25.10.2026.xlsx". User story and acceptance criteria IDs in this manual refer to this file.

- Statement of the Problem (SOP) draft, problems P1 to P7.

- Canvas proposed changes for the Proponent (change list), refreshed Oct 23, 2026.

- Supplier-failure legal decision sheet (Oct 22, 2026).

- First-release business rules gap review (Oct 23, 2026).

- Payment mismatch check and product matching marketplace check (Oct 23, 2026).

- Course adviser comments recorded in the Concept Paper.

**Laws and regulations (Philippines)**

- Republic Act No. 11967, Internet Transactions Act of 2023 (Secs. 19, 21, 24 to 27 read on lawphil; Partially verified).

- Republic Act No. 7394, Consumer Act of the Philippines, Art. 68(e) (Verified) and Art. 100.

- Civil Code of the Philippines, Art. 1191 and Art. 1571.

- Republic Act No. 10173, Data Privacy Act of 2012, Sec. 16(e) (team reading, not legal advice).

- De Guzman v. Toyota Cubao, Inc., G.R. No. 141480 (2006).

**Platform and provider sources (similar practice only)**

- Shopee Philippines help center: redelivery, refusal, refunds after return, 3-day auto-complete, 7-day return window.

- Shopee Singapore help center: payment windows, shipping deadline auto-cancel, cancellation approval.

- eBay item specifics; Lazada product attributes.

- PayMongo developer documentation (payment confirmation by webhook; paid sessions).

# APPENDICES

## **Appendix A. Cross-Reference of Rule Identifiers**

Each BR-### identifier from the Business Rules Catalog is listed below with its rule number in this manual, its name and its release.

**BR-001**Rule 1.1.1Automatic approval of accounts, stores and listings1st Semester

**BR-002**Rule 1.2.1Business permit upload at supplier registration1st Semester

**BR-003**Rule 1.2.2Supplier terms agreement1st Semester

**BR-004**Rule 1.3.1Terms and Privacy Notice agreement for buyers1st Semester

**BR-005**Rule 1.2.3Store setup before products1st Semester

**BR-006**Rule 1.4.1Supplier may write to a buyer only after contactCandidate for Release 2

**BR-007**Rule 2.1.1Sellable categories in the first version1st Semester

**BR-008**Rule 2.1.2Item types and required specifications are set by the team1st Semester

**BR-009**Rule 2.2.1Required specifications before publishing1st Semester

**BR-010**Rule 2.2.2Number specifications use a fixed unit1st Semester

**BR-011**Rule 2.2.3Suppliers may add values to choice specifications1st Semester

**BR-012**Rule 2.2.4Checks on supplier-added values1st Semester

**BR-013**Rule 2.3.1Brand, condition and country of origin1st Semester

**BR-014**Rule 2.3.2Product description is not used for matching1st Semester

**BR-015**Rule 2.4.1Pieces per pack and price per pack1st Semester

**BR-016**Rule 2.4.2One sale unit per listing1st Semester

**BR-017**Rule 2.3.3Listing price and photos1st Semester

**BR-018**Rule 2.5.1Stock is not reserved before acceptance1st Semester

**BR-019**Rule 2.5.2Stock after a cancelled order1st Semester

**BR-020**Rule 2.6.1Product changes do not affect placed orders1st Semester

**BR-021**Rule 2.6.2Unpublishing a store1st Semester

**BR-022**Rule 3.1.1Fixed listed prices only1st Semester

**BR-023**Rule 3.1.2Cart price snapshot and acknowledgment1st Semester

**BR-024**Rule 3.1.3Price locks at Place Order1st Semester

**BR-037**Rule 4.1.1One checkout, one order per supplier1st Semester

**BR-038**Rule 4.1.2An order exists only after Place Order1st Semester

**BR-039**Rule 4.2.1No edits after Place Order1st Semester

**BR-040**Rule 4.1.3No order while a delivery fee is pending1st Semester

**BR-041**Rule 5.1.2Whole-order acceptance1st Semester

**BR-042**Rule 5.1.3Decline needs a reason1st Semester

**BR-043**Rule 5.1.424 hours to accept or decline1st Semester

**BR-044**Rule 5.1.1Online orders reach suppliers once Paid1st Semester

**BR-045**Rule 5.2.1Ready-by deadline after acceptance1st Semester

**BR-046**Rule 5.2.2Unable to fulfill1st Semester

**BR-047**Rule 5.2.3Supplier failure count1st Semester

**BR-048**Rule 5.3.1Replacement offer after a failed or declined orderRelease 2

**BR-049**Rule 5.3.2Approved replacement is a new checkoutRelease 2

**BR-050**Rule 5.4.1Order status and payment status are separate1st Semester

**BR-051**Rule 5.4.2Only valid actions are offered1st Semester

**BR-052**Rule 5.5.1Buyer confirmation or auto-complete after 72 hours1st Semester

**BR-053**Rule 5.5.2Pickup hand-over and buyer confirmation1st Semester

**BR-054**Rule 4.3.1Order summary is not a receipt1st Semester

**BR-055**Rule 6.1.1Simulated online payment in the prototypeRelease 2

**BR-056**Rule 6.1.2Payment methods1st Semester

**BR-057**Rule 6.1.3One online payment per checkoutRelease 2

**BR-058**Rule 6.2.16-hour payment windowRelease 2

**BR-059**Rule 6.2.2Payment status wording1st Semester

**BR-060**Rule 6.3.1Exact amount due1st Semester

**BR-061**Rule 6.3.2Cash on delivery collection1st Semester

**BR-062**Rule 6.3.3Short cash payment at the door1st Semester

**BR-063**Rule 6.3.4Cash on pickup1st Semester

**BR-064**Rule 6.2.3Short stock when payment is confirmedRelease 2

**BR-065**Rule 6.4.1Paid only on payment confirmationRelease 2

**BR-066**Rule 6.4.2One payment session per checkoutRelease 2

**BR-067**Rule 6.4.3Wrong amount or duplicate online paymentRelease 2

**BR-068**Rule 6.4.4Supplier PayMongo connectionRelease 2

**BR-069**Rule 6.3.5Cash on delivery order limitSecond Build

**BR-070**Rule 7.1.1Suppliers deliver their own orders1st Semester

**BR-071**Rule 7.1.2Delivery first, pickup optional1st Semester

**BR-072**Rule 7.2.1Service areas, zones and lead time1st Semester

**BR-073**Rule 7.2.2Buyer address comes first1st Semester

**BR-074**Rule 7.2.3Address from a fixed location list1st Semester

**BR-075**Rule 7.2.4Coverage checked again on address change1st Semester

**BR-076**Rule 7.2.5Delivery fee for the buyer's zone1st Semester

**BR-077**Rule 7.1.3Lead time instead of delivery slots1st Semester

**BR-078**Rule 7.3.1Maximum deliverable quantity per product1st Semester

**BR-079**Rule 7.3.2Item over its delivery limit1st Semester

**BR-080**Rule 7.3.3No supplier-wide order limit yetSecond Build

**BR-081**Rule 7.4.1Delivery deadline after Ready for delivery1st Semester

**BR-082**Rule 7.4.2One redelivery after a failed attempt1st Semester

**BR-083**Rule 7.4.3Buyer refuses delivery1st Semester

**BR-084**Rule 7.4.4Weather, road and vehicle problems1st Semester

**BR-085**Rule 7.5.1Proof of delivery stays with the supplierNot planned

**BR-086**Rule 7.6.1Pickup collection window1st Semester

**BR-087**Rule 8.1.1Buyer cancels before acceptance1st Semester

**BR-088**Rule 8.1.2Cancellation request after acceptance1st Semester

**BR-089**Rule 8.2.1Full refund including delivery feeRelease 2

**BR-090**Rule 8.2.2Refund after refusalRelease 2

**BR-091**Rule 8.3.1Charges for buyer-caused failuresSecond Build

**BR-092**Rule 8.2.3Refund statusesRelease 2

**BR-093**Rule 8.2.4Refund recordRelease 2

**BR-094**Rule 8.2.5Who makes live refundsRelease 2

**BR-095**Rule 8.3.2Failed refund complaint is recorded onlyRelease 2

**BR-096**Rule 9.1.2Change of mind is not a reason to report1st Semester

**BR-097**Rule 9.1.3Replace or refund preference1st Semester

**BR-098**Rule 9.1.1Problem report windows1st Semester

**BR-099**Rule 9.1.4Notice on legal rights1st Semester

**BR-100**Rule 9.2.1Problem reports are recorded only1st Semester

**BR-101**Rule 9.2.2Problem report and auto-complete1st Semester

**BR-102**Rule 9.3.3Reports of reviews are recorded onlyCandidate for Release 2

**BR-103**Rule 9.3.1Reviews only after a completed orderCandidate for Release 2

**BR-104**Rule 9.3.2Suppliers cannot change reviewsCandidate for Release 2

**BR-105**Rule 10.1.1One-time code at sign-in1st Semester

**BR-106**Rule 10.1.2Sign-in messages do not reveal accounts1st Semester

**BR-107**Rule 10.2.1Who can see a buyer's address1st Semester

**BR-108**Rule 10.2.2Who can see a supplier's permit1st Semester

**BR-109**Rule 10.3.1Account deletion and kept recordsCandidate for Release 2

**BR-110**Rule 10.3.2Download my dataCandidate for Release 2

**BR-111**Rule 11.1.1Administrator functions in the second semester2nd Semester

**BR-112**Rule 11.2.1Team-prepared catalog data in the first semester1st Semester

**BR-113**Rule 11.2.2Team review of supplier-added values1st Semester

**BR-114**Rule 11.2.4Wrong-category flags are stored onlyCandidate for Release 2

**BR-115**Rule 11.1.2Read-only order monitoring for administrators2nd Semester

**BR-116**Rule 11.2.3Data preparation by research or web scraping1st Semester

**BR-117**Rule 11.3.1Test data is labelled1st Semester

**BR-118**Rule 11.3.2Timer fast-forward in testing only1st Semester

**BR-119**Rule 12.1.1Release 1 users and suppliers1st Semester

**BR-120**Rule 12.1.2Work deferred to Release 2Release 2

**BR-121**Rule 12.2.1Who approves scope changes1st Semester

**BR-122**Rule 12.3.1No verification of certifications or clearances1st Semester

**BR-123**Rule 12.3.2Design numbers are not legal requirements1st Semester

**BR-124** Rule 9.4.1 Return-shipping cost for supplier-caused problems Second Build

**BR-125** Rule 5.2.4 Buyer-side count 1st Semester

**BR-126** Rule 5.6.1 Notifications and reminders 1st Semester

**BR-127** Rule 1.1.2 Mobile number and email: formats and one account each 1st Semester

**BR-128** Rule 10.4.1 Security and incident handling 1st Semester

**BR-129** Rule 1.4.2 Report and block in messages Candidate for Release 2

**BR-130** Rule 1.3.2 Terms, Privacy Notice, versions and age 1st Semester

## **Appendix B. Assumptions and Unresolved Decisions**

These items come from Section 6 of the Business Rules Catalog. They are not confirmed. None of them is an approved business policy, and no related rule should be treated as approved until the item is closed. Manual rule numbers are added in brackets.

### **B.1 Assumptions**

**A-01**The prototype uses simulated online payment with team-triggered results; no real money moves. Related rules: BR-055 (Rule 6.1.1), BR-068 (Rule 6.4.4).

**A-02**All example prices, fees and quantities are made up for testing and illustration. Related rules: BR-117 (Rule 11.3.1).

**A-03**Time limits and counts (24 hours to accept, lead time plus 24 hours to be ready, 72 hours to deliver, 72 more hours to redeliver, 7 days (168 hours) to collect, 72 hours to auto-complete, 6 hours to pay, 7 and 60 days to report, 168 hours to auto-complete after a report, 72 hours to start a refund after a refusal, a lead time of 0 to 14 days, reminders 1 hour before payment and 12 hours before other deadlines, a permit reminder 30 days before expiry) are prototype assumptions until real suppliers validate them. Related rules: BR-043 (Rule 5.1.4), BR-045 (Rule 5.2.1), BR-081 (Rule 7.4.1), BR-082 (Rule 7.4.2), BR-086 (Rule 7.6.1), BR-052 (Rule 5.5.1), BR-058 (Rule 6.2.1), BR-098 (Rule 9.1.1), BR-123 (Rule 12.3.2).

**A-04**The team seeds a small location list for the test area until a full list source is chosen. Related rules: BR-072 (Rule 7.2.1), BR-074 (Rule 7.2.3), BR-116 (Rule 11.2.3).

**A-05**Category, item type and specification lists are team-prepared reference data and are not yet verified against suppliers. Related rules: BR-007 (Rule 2.1.1), BR-008 (Rule 2.1.2), BR-112 (Rule 11.2.1), BR-116 (Rule 11.2.3).

### **B.2 Unresolved decisions and checks**

**U-01**Proponent approval of every rule in this manual, including the design-choice numbers (Assumption A-03), the decisions of the Oct 31, 2026 review, the Release 1 scope and the admin phasing. To be confirmed by: Proponent (client). Related: All rules. Nov 1, 2026: after this version one sign-off sheet goes to the Proponent. It lists every rule title and design number with approve / change fields, and lists separately the items marked pending adviser or provisional (E4, E5, the invoice wording, the 24-hour leak step, U-05, U-11, U-12 and the C2 and C5 questions), which are never approved by implication. The Proponent's approval of project rules is not legal approval.

**U-02**Payment retry (closed Oct 25, 2026): AC-B-124 and AC-B-127 let a buyer pay again on the same order after a failed payment, while AC-B-158 said Payment failed was finished. Decision: a failed attempt keeps the order Awaiting Payment until the 6-hour window ends, then Expired; retry only on the same order, only when the failure is confirmed, never while the result is unknown; Expired or cancelled orders are not reopened. Done in BR-058, BR-050 and BR-087, and in AC-B-124, AC-B-127, AC-B-131, AC-B-149 and AC-B-158. To be confirmed by: none, closed. Related: BR-058 (Rule 6.2.1), BR-050 (Rule 5.4.1), BR-087 (Rule 8.1.1).

**U-03**Whether the supplier terms agreement and automatic approval, with permit review deferred to the administrator module (2nd Semester), are acceptable under RA 11967 Sec. 21 and 26 (merchant details, regulated goods, good-faith reliance). To be confirmed by: Adviser or counsel. Related: BR-001 (Rule 1.1.1), BR-002 (Rule 1.2.1), BR-003 (Rule 1.2.2), BR-122 (Rule 12.3.1). INTERIM position (Nov 1, 2026): keep the permit on file and add the notice "Test prototype: suppliers are not verified by Canvas". Stays open for the adviser (sheet A2).

**U-04**Whether Canvas needs a buyer complaint channel (RA 11967 Sec. 21 redress mechanism; Sec. 24 makes it a 7-day step) and what it is, since complaints are recorded only until the administrator module exists. To be confirmed by: Adviser or counsel. Related: BR-095 (Rule 8.3.2), BR-100 (Rule 9.2.1). INTERIM position (Nov 1, 2026): record-only handling plus a named team contact and email on the report screen. This is a prototype step and does not show that the process meets the law (sheet B1).

**U-05**How long order records are kept after an account is deleted. To be confirmed by: Adviser. Related: BR-109 (Rule 10.3.1). INTERIM position (Nov 1, 2026): the Privacy Notices say "retention period to be set"; test data is wiped at the end of testing. No period is invented (sheet C1). Data portability conditions also go to the adviser.

**U-06**Whether Canvas or the supplier must issue official receipts or invoices (BIR rules not checked). To be confirmed by: Adviser. Related: BR-054 (Rule 4.3.1). INTERIM position (Nov 1, 2026): keep the invoice wording of Rule 4.3.1, show no VAT wording, and add no invoice upload (sheet D1).

**U-07**Confirm the 7-day and 60-day report windows and the legal-rights notice. To be confirmed by: Adviser. Related: BR-098 (Rule 9.1.1), BR-099 (Rule 9.1.4). INTERIM position (Nov 1, 2026): keep the 7-day and 60-day windows and the notice (sheet B2).

**U-08**Confirm RA 11967 section numbers against the official text and read the implementing rules (JAO 24-03). To be confirmed by: Team, then adviser. Related: BR-003 (Rule 1.2.2), BR-091 (Rule 8.3.1), BR-122 (Rule 12.3.1), BR-123 (Rule 12.3.2). Nov 1, 2026: the team checks every cited section against the official text and reads JAO 24-03 before the adviser sheet is sent (sheet A4).

**U-09**Name the Canvas operator who starts refunds once live payment exists. To be confirmed by: Project lead and Proponent. Related: BR-094 (Rule 8.2.5). CLOSED Nov 1, 2026: the role is "Payment Operator", assigned by the project lead; a person is named only when live payment is scheduled.

**U-10**Choose the source of the fixed location list (provinces, cities and municipalities, barangays); to be prepared by research or web scraping. To be confirmed by: Team. Related: BR-072 (Rule 7.2.1), BR-074 (Rule 7.2.3), BR-116 (Rule 11.2.3). CLOSED Nov 1, 2026: the source is the PSA's PSGC list for a named test area, with source and retrieval date; streets stay buyer-entered text.

**U-11**PayMongo checks before live payment: checkout session expiry, the status call, duplicate payments, refund timing, and whether suppliers connect their own accounts or Canvas collects and pays them out. To be confirmed by: Team. Related: BR-065 (Rule 6.4.1), BR-066 (Rule 6.4.2), BR-067 (Rule 6.4.3), BR-068 (Rule 6.4.4), BR-094 (Rule 8.2.5). Nov 1, 2026: Q1 to Q4 stay as checks to run before live payment (session length, status call, duplicate payments, refund timing); nothing is built in the prototype. Q5 (supplier-owned accounts or Canvas collects and pays out) stays OPEN; when it is decided, re-check Rules 8.2.5 (BR-094), 9.2.2 (BR-101), 10.3.1 (BR-109) and U-24 together.

**U-12**Contractors and engineers: the delimitation text says they are excluded, while the Oct 22 scope decision allowed them when their orders fit. To be confirmed by: Project lead, then Proponent. Related: BR-119 (Rule 12.1.1). Nov 1, 2026: the team proposal is that homeowners and DIY buyers are the primary users and that contractors and engineers may order within the Release 1 limits. NOT APPROVED: it needs the project lead and then the Proponent.

**U-13**Concept Paper problem 5 says "an overall order limit is optional", but the supplier-wide limit is a Second Build item. To be confirmed by: Project lead (Concept Paper update). Related: BR-080 (Rule 7.3.3). Nov 1, 2026: approved wording for the Concept Paper: "a per-item delivery limit; a supplier-wide limit may come later". The Concept Paper is not edited here.

**U-14**Charter 2.5 says buyers cancel "orders not yet accepted", but buyers may also ask to cancel after acceptance until Ready. To be confirmed by: Project lead (Charter update). Related: BR-088 (Rule 8.1.2). Nov 1, 2026: approved wording for Charter 2.5: buyers may also ask to cancel after acceptance until Ready, subject to Rule 8.1.2. The Charter is not edited here.

**U-15**The client to confirm in writing the category list (12 sellable). To be confirmed by: Proponent (client). Related: BR-007 (Rule 2.1.1). Nov 1, 2026: send the Proponent the 12 sellable categories now; dependent seed data is finalized only after written confirmation.

**U-16**Check the 24-hour grace period and the other timers with real hardware retailers, if possible. To be confirmed by: Team. Related: BR-045 (Rule 5.2.1). Decision Nov 1, 2026: before implementation, consult 3 to 5 retailers with consent, recording only the store name and role; a timer changes only through a new decision.

**U-17**Confirm the proposed Must, Should and Could priorities. To be confirmed by: Team. Related: All rules. Decision Nov 1, 2026: Release 1 rules are Must by default, with the explicit exceptions marked in each rule; rules on payment, authorization, stock, order state, privacy and deadlines stay Must.

**U-18**User story notes still cite older rule IDs (for example BR-AUTH-09, BR-RET-01 to 07) that do not match the BR-### IDs here. Map them during the traceability matrix. To be confirmed by: Team. Related: US-B-001, US-B-031.

**U-19**Whether Second Build items are scheduled for the second semester. To be confirmed by: Project lead. Related: Rules with Release: Second Build. Decision Nov 1, 2026: Second Build items are planned after the 2nd Semester admin module, unless the project lead schedules one earlier in writing. An earlier schedule never silently changes the approved scope.

**U-20**Proof of delivery: the SOP draft, the Proponent change list and older notes still say Release 2; the catalog and this manual follow the Oct 23 decision (supplier's own process). To be confirmed by: Team (document update). Related: BR-085 (Rule 7.5.1). Nov 1, 2026: approved wording for the SOP draft and the Proponent change list: "proof of delivery follows the supplier's own process outside the app". Those files are not edited here.

**U-21**Texts not yet written: buyer Terms and Privacy Notice, supplier terms agreement, and the abusive-word list. To be confirmed by: Team. Related: BR-003 (Rule 1.2.2), BR-004 (Rule 1.3.1), BR-012 (Rule 2.2.4). Nov 1, 2026: the minimum content of the Privacy Notices and Terms is set in Rule 1.3.2. The team drafts the texts and the adviser reviews them before implementation.

**U-22**The AI feature idea (Concept Paper problem 7) is on hold and is not in this manual. To be confirmed by: Project lead and advisers. Decision Nov 1, 2026: AI stays on hold. Any future AI feature is optional and is never required for ordering or product matching.

**U-23**Whether Canvas must also collect supplier identification, address and contact details and keep a list of registered merchants (RA 11967 Sec. 21(b) and (c)). To be confirmed by: Adviser or counsel. Related: BR-002 (Rule 1.2.1), BR-003 (Rule 1.2.2). INTERIM position (Nov 1, 2026): keep the current fields; an export of registered stores serves as the merchant list; no government ID and no BIR COR are collected. The adviser is also asked which details must be shown to buyers, and where (sheet A3).

**U-24**Whether Canvas is an e-marketplace (Sec. 21) or another digital platform (Sec. 22), since it takes orders and later payment. To be confirmed by: Adviser or counsel. Related: BR-003 (Rule 1.2.2). INTERIM position (Nov 1, 2026): keep the safer e-marketplace assumption (sheet A1).

**U-25**How far the supplier indemnity and the limit on Canvas's liability can be enforced, and whether storing a permit before administrator review meets the Sec. 26 "reasonable effort" test. To be confirmed by: Adviser or counsel. Related: BR-003 (Rule 1.2.2), BR-122 (Rule 12.3.1).

**U-26** Whether a supplier-pays rule for return shipping of wrong, damaged or defective goods fits consumer law, and who arranges the return when Canvas has no courier. No law on return-shipping cost was checked. To be confirmed by: Adviser or counsel. Related: BR-124 (Rule 9.4.1), BR-097 (Rule 9.1.3), BR-098 (Rule 9.1.1). INTERIM position (Nov 1, 2026): Rule 9.4.1 stays in the Second Build, with the supplier arranging the return itself (sheet B3).

**U-27** Which mobile number formats registration accepts, whether sign-up verifies the mobile number and email, and whether one mobile number may hold several accounts. The manual defines only the one-time code at sign-in. To be confirmed by: Team. Related: BR-105 (Rule 10.1.1), BR-103 (Rule 9.3.1). Nov 1, 2026: formats, normalization, uniqueness across both roles and the email-change code are set in Rule 1.1.2; mobile numbers are not verified. OPEN for the adviser only: whether shared contacts across a buyer and a supplier account are needed (sheet C5). INTERIM: keep the rule and show the reason on the error screen.

**U-28** Whether the Change History of versions 1.4 and 1.5 and the catalog BRC-CAN-001 are reconciled: the catalog is to be updated after this manual is final, then checked against the Change History. To be confirmed by: Team. Related: P3.5, S3.3. Nov 1, 2026: version 1.5 adds 4 rules (130 in total); the catalog is still to be updated after this manual is final.

**U-29** Whether a deletion hold with no end date while a refund has failed is acceptable under the Data Privacy Act (RA 10173 Sec. 16(e)). INTERIM: deletion is allowed after a written warning that the refund record and the claim stay. To be confirmed by: Adviser. Related: BR-109 (Rule 10.3.1).

**U-30** Whether one tick box for the Terms and the Privacy Notice is enough or any processing needs separate consent, and whether 18 is the right age with self-confirmation (sheet C3 and C4). PROVISIONAL. To be confirmed by: Adviser. Related: BR-130 (Rule 1.3.2).

**U-31** Whether a named privacy contact is enough for a student prototype, or a Data Protection Officer or registration with the National Privacy Commission is needed (sheet C6; NPC Circular 2022-04 read from summaries only). INTERIM: a named privacy contact and email. To be confirmed by: Adviser. Related: BR-130 (Rule 1.3.2).

**U-32** Whether NPC Circular 16-03 applies to Canvas and which deadline and notices the leak procedure must include (sheet C7). INTERIM: the team document "Privacy and security incident procedure" and an internal 24-hour step, which is a team procedure and not a legal deadline. To be confirmed by: Adviser. Related: BR-128 (Rule 10.4.1).

**U-33** Whether changed Terms or Privacy Notices need fresh agreement from users with open orders, or only a notice (Batch 5 item 3). Orders continue under the version accepted at Place Order. To be confirmed by: Adviser. Related: BR-130 (Rule 1.3.2).

**U-34** Out for delivery (Nov 1, 2026, user request): confirm three team design choices. (1) The status starts no deadline and does not extend the 72 hours of Rule 7.4.1, which still count from Ready for delivery. (2) A failed first attempt keeps the status Out for delivery with the redelivery note. (3) Mark delivered, a failed attempt and a refusal are offered only after Out for delivery. To be confirmed by: Team. Related: BR-050 (Rule 5.4.1), BR-081 (Rule 7.4.1), BR-082, BR-083.

## **Appendix C. Scenarios**

Use cases (the normal way a rule works), edge cases (an unusual but valid situation) and human errors (a mistake a user can make, and how the app responds), taken from the Business Rules Catalog. All names, prices and quantities are made up for illustration. Rules without scenarios are not listed.

**Rule 1.1.1. Automatic approval of accounts, stores and listings** BR-001

> **Use case.** A hardware retailer registers and submits its application. *What the app does:* In Release 1, supplier accounts are active immediately, and the Account status shows "Active (auto-approved)". Stores and product listings are auto-approved. Business permits are stored with the application and are not reviewed. Related AC: AC-S-004, AC-S-008.

**Rule 1.1.2. Mobile number and email: formats and one account each** BR-127

> **Edge case.** A buyer types 0917 123 4567 (made-up number) at registration. *What the app does:* Spaces are removed and the number is stored as +639171234567. If another account, buyer or supplier, already has it, registration is refused. Related AC: to be added.

**Rule 1.2.1. Business permit upload at supplier registration** BR-002

> **Human error.** A supplier uploads a Word file, or enters a permit expiry date that is already past. *What the app does:* The form is not submitted and a message under the wrong field says what to fix. Related AC: AC-S-005.

**Rule 1.2.2. Supplier terms agreement** BR-003

> **Use case.** A supplier submits the registration form. *What the app does:* The acceptance is recorded with date and time, and the supplier is told Canvas does not verify certifications. Related AC: AC-S-013.

**Rule 1.2.3. Store setup before products** BR-005

> **Edge case.** A supplier opens My products before finishing store setup. *What the app does:* Add product is disabled and the supplier is sent to Store setup. Related AC: AC-S-057.
>
> **Human error.** A supplier publishes the store with a required field empty. *What the app does:* The store is not published and the missing fields are named. Related AC: AC-S-047.

**Rule 1.3.1. Terms and Privacy Notice agreement for buyers** BR-004

> **Human error.** A buyer fills in the registration form but forgets to tick the Terms and Privacy Notice box. *What the app does:* An error shows and no account is created. Related AC: AC-B-006.

**Rule 1.3.2. Terms, Privacy Notice, versions and age** BR-130

> **Edge case.** The Terms change while a buyer has an order in progress, and the buyer refuses the new version. *What the app does:* The order continues under the version accepted at Place Order. The buyer cannot place new orders but can finish open orders. Related AC: AC-B-017, AC-S-049.

**Rule 1.4.1. Supplier may write to a buyer only after contact** BR-006

> **Edge case.** A supplier opens a chat with a buyer who never wrote or ordered. *What the app does:* The supplier cannot write until the buyer writes or orders. Related AC: AC-S-140.

**Rule 1.4.2. Report and block in messages** BR-129

> **Edge case.** A buyer blocks a supplier on Monday while an order is out for delivery (made-up example). *What the app does:* The block is Scheduled and messages about that order continue. It becomes Active when the order reaches a final status. A new order placed after the request does not extend it. Related AC: to be added.

**Rule 2.2.1. Required specifications before publishing** BR-009

> **Human error.** A supplier lists a steel bar but leaves diameter empty. *What the app does:* The listing is not published and a message under the field says what to fill. Related AC: AC-S-062.

**Rule 2.2.2. Number specifications use a fixed unit** BR-010

> **Human error.** A supplier types "twelve" in the diameter field. *What the app does:* The value is rejected because it is not a number; the unit is fixed and cannot be changed. Related AC: AC-S-078.

**Rule 2.2.3. Suppliers may add values to choice specifications** BR-011

> **Use case.** A supplier sells a finish that is not on the list, so it starts typing "Zinc-plated". *What the app does:* Existing values are suggested first; if none fits, the supplier adds it and it is live at once. Related AC: AC-S-079, AC-S-080.
>
> **Edge case.** Another supplier types "galvanised" while "Galvanized" exists. *What the app does:* Capitals and extra spaces are ignored and the existing value is suggested. Similar spellings are not merged automatically. Related AC: AC-S-080.

**Rule 2.2.4. Checks on supplier-added values** BR-012

> **Human error.** A supplier submits a blank value, or a value of 60 characters. *What the app does:* The value is rejected with a message under the field. Related AC: AC-S-082.

**Rule 2.3.3. Listing price and photos** BR-017

> **Human error.** A supplier uploads a 10th photo or a 7 MB file. *What the app does:* The photo is rejected with a message under the field. Related AC: AC-S-059.
>
> **Human error.** A supplier saves a price of 0. *What the app does:* The product is not saved and the message says what to fix. Related AC: AC-S-058.

**Rule 2.4.1. Pieces per pack and price per pack** BR-015

> **Use case.** A supplier sells bolts in a box of 5 for ₱50 (made-up example). *What the app does:* The supplier enters pieces per pack = 5 and price = 50; items sold individually use 1. Related AC: AC-S-063.

**Rule 2.5.1. Stock is not reserved before acceptance** BR-018

> **Edge case.** Two buyers each order the last 10 bags of cement (made-up example) and the first has not paid yet. *What the app does:* Stock is not held. It is checked again at payment and at acceptance; the buyer who cannot be served is cancelled and refunded. Related AC: AC-B-109, AC-S-108.

**Rule 2.5.2. Stock after a cancelled order** BR-019

> **Use case.** A buyer cancels before the supplier marks the order Ready. *What the app does:* Stock is added back automatically. Related AC: AC-S-087.
>
> **Edge case.** A supplier marks Unable to fulfill. *What the app does:* Stock is not added back automatically; the supplier corrects it by hand. Related AC: AC-S-087.

**Rule 2.6.1. Product changes do not affect placed orders** BR-020

> **Edge case.** A supplier raises a price while an order for that product is open. *What the app does:* The open order keeps its price; new orders use the new price. Related AC: AC-S-070.
>
> **Edge case.** A supplier removes a product that buyers hold in their carts. *What the app does:* Carts show it as unavailable; placed orders do not change. Related AC: AC-S-072.

**Rule 2.6.2. Unpublishing a store** BR-021

> **Edge case.** A supplier unpublishes its store while it has open orders. *What the app does:* The store is hidden from buyers; the open orders continue until finished. Related AC: AC-S-048.

**Rule 3.1.2. Cart price snapshot and acknowledgment** BR-023

> **Edge case.** A buyer added a hammer at ₱200 (made-up example); the price is now ₱220. *What the app does:* The cart keeps ₱200 and shows both prices; at checkout the buyer must acknowledge the change before placing the order. Related AC: AC-B-085, AC-B-105.

**Rule 3.1.3. Price locks at Place Order** BR-024

> **Edge case.** A supplier changes a price after the buyer placed the order. *What the app does:* The placed order keeps the locked price; later checks look at stock only. Related AC: AC-B-115, AC-S-070.

**Rule 4.1.1. One checkout, one order per supplier** BR-037

> **Use case.** A buyer's cart holds cement from Supplier A and plywood from Supplier B. *What the app does:* One checkout creates one order per supplier; each supplier sees only its own order. Related AC: AC-B-107.
>
> **Human error.** A buyer presses Place order twice or refreshes the page. *What the app does:* Only one order per supplier is created. Related AC: AC-B-106.
>
> **Edge case.** One of the orders cannot be created. *What the app does:* No order is created and the cart is unchanged. Related AC: AC-B-107, AC-B-141.

**Rule 4.1.3. No order while a delivery fee is pending** BR-040

> **Edge case.** A supplier has not yet confirmed the delivery fee for the buyer's address. *What the app does:* The buyer cannot place the order until every fee is confirmed. Related AC: AC-B-114.

**Rule 5.1.1. Online orders reach suppliers once Paid** BR-044

> **Edge case.** A buyer chose online payment but has not paid. *What the app does:* The supplier does not see the order until it is Paid; cash orders are shown at once. Related AC: AC-S-095.

**Rule 5.1.2. Whole-order acceptance** BR-041

> **Use case.** A buyer orders 10 bags of cement and 4 plywood sheets from Supplier B. B has the cement but only 2 sheets (made-up example). *What the app does:* B cannot accept only the cement. It must accept all or decline all. Related AC: AC-S-103.

**Rule 5.1.3. Decline needs a reason** BR-042

> **Human error.** A supplier declines without choosing a reason, or picks Other without a note. *What the app does:* The supplier is asked to choose a reason or add a note. Related AC: AC-S-104.
>
> **Edge case.** A supplier tries to accept an order that asks for more than the remaining stock. *What the app does:* The supplier cannot accept and must decline with the reason Out of stock. Related AC: AC-S-103.

**Rule 5.1.4. 24 hours to accept or decline** BR-043

> **Use case.** A supplier does not answer an order within 24 hours. *What the app does:* The order is cancelled automatically, the buyer is told why, a paid order is refunded in full including delivery fee, and other suppliers' orders are not affected. Related AC: AC-S-106, AC-B-164.

**Rule 5.2.1. Ready-by deadline after acceptance** BR-045

> **Use case.** A supplier with a 2-day lead time accepts an order and never marks it ready. *What the app does:* After 2 days plus 24 hours the order is cancelled with a timestamp, the buyer is refunded in full and the supplier gets one failure. Related AC: AC-S-111, AC-B-148.

**Rule 5.2.2. Unable to fulfill** BR-046

> **Human error.** A supplier chooses Unable to fulfill without a reason. *What the app does:* A reason is required before the order is cancelled. Related AC: AC-S-116.
>
> **Use case.** A supplier accepted an order and its stock was damaged. *What the app does:* It marks Unable to fulfill with a reason; the order is cancelled and counts as a supplier failure; nothing was paid, so nothing is refunded (refunds and replacement offers are Release 2). Related AC: AC-S-116, AC-B-166.

**Rule 5.2.3. Supplier failure count** BR-047

> **Use case.** Supplier C accepts an order and two days later marks Unable to fulfill. *What the app does:* That counts as 1 failure for C. Related AC: AC-S-107.
>
> **Edge case.** Supplier B declines before accepting because of low stock. *What the app does:* It does not count, but the reason is stored. Related AC: AC-S-107.
>
> **Edge case.** A buyer refuses delivery, or does not collect a pickup order. *What the app does:* Neither counts as a supplier failure. Related AC: AC-S-107, AC-S-113.

**Rule 5.2.4. Buyer-side count** BR-125

> **Edge case.** Nobody is home on the first attempt, and the second attempt succeeds (made-up example). *What the app does:* No buyer-side count is added, because the final outcome is a delivery. If the buyer had refused the second attempt, one count would be added and no supplier failure. Related AC: to be added.

**Rule 5.3.1. Replacement offer after a failed or declined order** BR-048

> **Use case.** B declines an order because of low stock. Supplier A can supply the whole order and delivers to the buyer's address. *What the app does:* The buyer is offered A's order to approve or reject; nothing is ordered without approval. Related AC: AC-B-166.
>
> **Edge case.** No single supplier can supply the whole order. *What the app does:* The buyer is told no replacement is available. Related AC: AC-B-166.

**Rule 5.3.2. Approved replacement is a new checkout** BR-049

> **Use case.** A buyer approves Supplier A as replacement. *What the app does:* A new checkout opens prefilled at current prices, with its own payment and its own 24-hour window; any refund of the failed order is separate. Related AC: AC-B-208.

**Rule 5.4.2. Only valid actions are offered** BR-051

> **Edge case.** A buyer cancels while the supplier accepts the same order. *What the app does:* The first valid action stands, and the buyer sees the current status and the actions still valid. Related AC: AC-B-154.
>
> **Edge case.** A supplier tries an action on an order whose status has changed. *What the app does:* The action is refused and the current status is shown. Related AC: AC-S-110.
>
> **Human error. A supplier presses Mark delivered twice or refreshes the page. What the app does: The status changes only once, the supplier sees the current status, and the recorded delivery time stays the same. Related AC: AC-S-110.**

**Rule 5.5.1. Buyer confirmation or auto-complete after 72 hours** BR-052

> **Use case.** A supplier marks an order Delivered and the buyer does not respond. *What the app does:* After 72 hours the order becomes Completed automatically; this is only a status change. Related AC: AC-B-160.

**Rule 5.5.2. Pickup hand-over and buyer confirmation** BR-053

> **Use case.** A buyer collects a pickup order and pays the full amount. *What the app does:* The supplier records the amount and the hand-over; the order shows Awaiting buyer confirmation and completes when the buyer confirms or after 72 hours. Related AC: AC-S-112.
>
> **Edge case.** The buyer cannot pay the full amount. *What the app does:* There is no hand-over and nothing is recorded; the buyer may return within the collection window. Related AC: AC-S-112.

**Rule 5.6.1. Notifications and reminders** BR-126

> **Use case.** A pickup order is Ready on Monday at 4:30 PM (made-up example). *What the app does:* The buyer is notified at once with the collection deadline, the next Monday at 4:30 PM, and gets one reminder that Monday at 4:30 AM. If the order is cancelled as not collected, both parties are told the reason. Related AC: AC-B-173, AC-B-175, AC-S-113.

**Rule 6.1.1. Simulated online payment in the prototype** BR-055

> **Use case.** A team member demonstrates a payment. *What the app does:* The payment screens show a test result (success, failed or expired) that the team triggers; no real money moves. Related AC: AC-B-138.

**Rule 6.2.1. 6-hour payment window** BR-058

> **Use case.** A buyer places an online order and does not pay. *What the app does:* The order stays Awaiting Payment for 6 hours, then becomes Expired. Related AC: AC-B-131.
>
> **Edge case.** A buyer leaves PayMongo without paying and comes back. *What the app does:* The order stays Awaiting Payment and the buyer can pay from the order. Related AC: AC-B-126, AC-B-129.
>
> **Use case.** A buyer's online payment fails and the 6 hours have not ended. *What the app does:* The order stays Awaiting Payment, the payment status shows Payment failed, and the buyer can pay again on the same order. Related AC: AC-B-124, AC-B-127.
>
> **Edge case.** The result of a payment attempt is not yet known. *What the app does:* The buyer is told the payment is being confirmed and cannot pay again until the result is known. Related AC: AC-B-125.
>
> **Edge case.** The 6 hours end after a failed attempt. *What the app does:* The order becomes Expired and cannot be paid or reopened; the buyer places a new order. Related AC: AC-B-127, AC-B-158.

**Rule 6.2.2. Payment status wording** BR-059

> **Edge case.** A buyer chose cash on delivery. *What the app does:* The order goes to Awaiting Acceptance and stays Unpaid until the supplier records the cash. Related AC: AC-B-112.
>
> **Edge case.** Payment is still being confirmed. *What the app does:* The order shows Awaiting Payment and is never shown as paid or failed. Related AC: AC-B-125, AC-B-111.

**Rule 6.2.3. Short stock when payment is confirmed** BR-064

> **Edge case.** Stock is short at the moment online payment is confirmed. *What the app does:* Only that supplier's order is cancelled with the reason Out of stock and refunded; other supplier orders continue. Related AC: AC-B-136.

**Rule 6.3.2. Cash on delivery collection** BR-061

> **Human error.** A supplier tries to mark an order Delivered after keeping less cash than the amount due. *What the app does:* Delivered cannot be marked until the cash kept equals the amount due; the cash received and change are recorded. Related AC: AC-S-133.

**Rule 6.3.3. Short cash payment at the door** BR-062

> **Edge case.** A buyer cannot pay the full amount at the door. *What the app does:* The supplier records a failed delivery with the reason "payment short". It follows the failed-delivery rules and is not a supplier failure. Related AC: AC-S-134.

**Rule 6.4.3. Wrong amount or duplicate online payment** BR-067

> **Edge case.** PayMongo reports an amount that differs from the amount due. *What the app does:* The amount is stored with a flag, the order is not marked Paid, and it is cancelled at the end of the payment window. Related AC: AC-B-133.
>
> **Edge case.** A buyer is charged twice for one order. *What the app does:* The duplicate charge is stored with a refund-needed flag; it is not resolved in the first build. Related AC: AC-B-134.

**Rule 7.2.1. Service areas, zones and lead time** BR-072

> **Use case.** A supplier serves two cities and charges ₱150 in Zone 1 and ₱300 in Zone 2 (made-up example). *What the app does:* The supplier saves its areas, a fee per zone and its lead time; one fee for all zones is also allowed. Related AC: AC-S-043, AC-S-044.

**Rule 7.2.2. Buyer address comes first** BR-073

> **Use case.** A buyer sets an address, then searches for cement. *What the app does:* Each product shows Delivers to you or Out of reach, and the buyer can show only stores that deliver to them. Related AC: AC-B-042, AC-B-050.
>
> **Edge case.** A buyer has not set an address. *What the app does:* The buyer is asked to set one so coverage can be shown. Related AC: AC-B-043.
>
> **Edge case.** A buyer tries to add an out-of-reach product. *What the app does:* Add to cart is disabled with a message; if the supplier offers pickup, the buyer can add it as Pickup only. Related AC: AC-B-087.

**Rule 7.2.3. Address from a fixed location list** BR-074

> **Human error.** A buyer misspells a city name. *What the app does:* The buyer chooses province and city from a fixed list, so a misspelled city cannot be entered and the address matches a supplier's service areas. Related AC: AC-B-101.

**Rule 7.2.4. Coverage checked again on address change** BR-075

> **Edge case.** A buyer changes the address after filling the cart. *What the app does:* The cart is checked again; products from suppliers that do not deliver there are marked Out of reach and not included at checkout. Related AC: AC-B-088, AC-B-098.

**Rule 7.2.5. Delivery fee for the buyer's zone** BR-076

> **Edge case.** A supplier has not set a fee for the buyer's zone. *What the app does:* The fee shows "Delivery fee not set" and checkout for that supplier is blocked; a missing fee is never treated as ₱0. Related AC: AC-B-108.

**Rule 7.3.1. Maximum deliverable quantity per product** BR-078

> **Use case.** A supplier sets the most it can deliver of a product to 50 bags, or 0 if it cannot deliver it (made-up example). *What the app does:* A limit is required before the listing goes live; 0 means pickup only. Related AC: AC-S-060.

**Rule 7.3.2. Item over its delivery limit** BR-079

> **Use case.** A buyer orders 80 bags where the limit is 50 and the supplier offers pickup (made-up example). *What the app does:* The buyer chooses to switch that supplier's whole order to Pickup only or reduce the quantity, and sees which product is over. Related AC: AC-B-095.
>
> **Edge case.** The supplier does not offer pickup. *What the app does:* The buyer must reduce the quantity. Related AC: AC-B-095.

**Rule 7.4.1. Delivery deadline after Ready for delivery** BR-081

> **Edge case.** A supplier marks Ready for delivery but records no Out for delivery, Delivered or failed attempt within 72 hours. *What the app does:* The order is cancelled, the buyer is refunded in full including delivery fee and it counts as a supplier failure. Related AC: AC-S-135.

**Rule 7.4.2. One redelivery after a failed attempt** BR-082

> **Use case.** Nobody is home on the first attempt. *What the app does:* The supplier records the failed attempt with a reason and has 72 more hours for one more attempt. Related AC: AC-S-130.
>
> **Edge case.** The second attempt also fails or the 72 hours pass. *What the app does:* The order is cancelled and the buyer is refunded in full including delivery fee; a missed deadline counts as a failure. Related AC: AC-S-130, AC-S-136.

**Rule 7.4.3. Buyer refuses delivery** BR-083

> **Edge case.** A buyer refuses the order at the first attempt. *What the app does:* The order is cancelled at once; if paid online, the refund starts when the supplier records Goods back in store, or automatically 72 hours after the refusal. It is not a supplier failure. Related AC: AC-S-131.

**Rule 7.6.1. Pickup collection window** BR-086

> **Edge case.** A buyer does not collect a pickup order within 7 days (168 hours). *What the app does:* The order is cancelled with the reason "not collected"; if paid online the buyer is refunded in full, and it is not a supplier failure. Related AC: AC-B-173, AC-S-113.

**Rule 8.1.1. Buyer cancels before acceptance** BR-087

> **Use case.** A buyer cancels an order that is Awaiting Acceptance. *What the app does:* A dialog states the refund outcome and cancels only when the buyer confirms. Related AC: AC-B-151, AC-B-153.
>
> **Edge case.** A buyer tries to cancel an Expired order. *What the app does:* Expired orders are finished and cannot be cancelled. Related AC: AC-B-158.

**Rule 8.1.2. Cancellation request after acceptance** BR-088

> **Use case.** A buyer asks to cancel an accepted order that is not yet Ready. *What the app does:* The request goes to the supplier; the order stays as it is until the supplier answers. Related AC: AC-B-155.
>
> **Edge case.** The supplier does not answer within 24 hours. *What the app does:* The request counts as accepted, the order is cancelled, and the silence is not a supplier failure. Related AC: AC-B-156, AC-S-115.
>
> **Edge case.** The supplier declines. *What the app does:* The order continues and the buyer is told. Related AC: AC-B-157.
>
> **Edge case.** The order is already Ready. *What the app does:* The buyer can no longer cancel or ask to cancel. Related AC: AC-B-152, AC-S-117.

**Rule 8.2.1. Full refund including delivery fee** BR-089

> **Use case.** Supplier B declines because of low stock; the buyer paid online ₱2,000 for B's items plus ₱100 delivery (made-up example). *What the app does:* The buyer is refunded ₱2,100 for B's order only; orders from other suppliers are unaffected. If the buyer chose cash on delivery, nothing was paid and there is nothing to refund. Related AC: AC-B-164, AC-B-165, AC-S-102.

**Rule 8.2.3. Refund statuses** BR-092

> **Edge case.** A refund to the buyer fails. *What the app does:* The payment status shows Refund failed and the buyer can file a complaint, recorded as Submitted. Related AC: AC-B-169.

**Rule 9.1.1. Problem report windows** BR-098

> **Use case.** A buyer finds a wrong item 3 days after delivery. *What the app does:* The report is accepted within the 7-day window and recorded as Submitted. Related AC: AC-B-201.
>
> **Edge case.** A buyer finds a product defect 40 days after delivery. *What the app does:* The report is accepted within the 60-day defect window. Related AC: AC-B-201.
>
> **Edge case.** A buyer reports a wrong item 10 days after delivery. *What the app does:* The buyer is told the reporting window has closed and that this does not limit their legal rights. Related AC: AC-B-205.

**Rule 9.1.2. Change of mind is not a reason to report** BR-096

> **Human error.** A buyer reports a delivered item because they changed their mind. *What the app does:* The app tells the buyer that change of mind is not a valid reason. Related AC: AC-B-202.

**Rule 9.1.3. Replace or refund preference** BR-097

> **Use case.** A buyer reports a damaged item and chooses Refund. *What the app does:* The preferred outcome is recorded with the report as a request; the supplier can view it but cannot answer in the first build. Related AC: AC-B-206, AC-S-156.

**Rule 9.2.2. Problem report and auto-complete** BR-101

> **Use case.** A buyer reports a problem before the order auto-completes. *What the app does:* The 72-hour auto-complete stops; the order completes 168 hours after the recorded Delivered time unless the buyer confirms earlier. The report stays Submitted and no refund starts automatically. Related AC: AC-B-161.
>
> **Edge case.** The buyer then confirms receipt. *What the app does:* The order becomes Completed and the report stays Submitted and visible. Related AC: AC-B-162.

**Rule 9.3.1. Reviews only after a completed order** BR-103

> **Edge case.** A buyer tries to review a product twice on the same order. *What the app does:* The buyer sees the existing review and cannot write another. Related AC: AC-B-184.

**Rule 9.3.2. Suppliers cannot change reviews** BR-104

> **Edge case.** A supplier looks for a way to delete a bad review. *What the app does:* There is none; the supplier can only reply. Related AC: AC-S-125.

**Rule 9.3.3. Reports of reviews are recorded only** BR-102

> **Use case.** A buyer reports a review as spam. *What the app does:* The report is recorded as Submitted; nobody handles it in the first build. Related AC: AC-B-185.

**Rule 9.4.1. Return-shipping cost for supplier-caused problems** BR-124

> **Use case.** A buyer reports a wrong or damaged item and the goods are to be returned. *What the app does:* The supplier bears the return-shipping cost; the buyer is not charged. This applies once supplier answers exist (Second Build). Related AC: AC-B-209, AC-S-157.
>
> **Edge case.** The buyer and the supplier disagree on who is at fault. *What the app does:* The report stays recorded and no cost is assigned to the buyer automatically; the cost is decided when administrators can review reports (2nd Semester). Related AC: AC-B-209.
>
> **Human error.** A buyer asks to return an item only because of a change of mind. *What the app does:* The buyer is told change of mind is not a valid reason for a problem report; no return-shipping cost is assigned. Related AC: AC-B-202.

**Rule 10.1.1. One-time code at sign-in** BR-105

> **Human error.** A buyer types a wrong code. *What the app does:* The app says the code is incorrect and the buyer can try again. Related AC: AC-B-014.
>
> **Edge case.** A code is older than 5 minutes. *What the app does:* The buyer is told it expired and can ask for a new code; the old one stops working. Related AC: AC-B-015, AC-B-016.

**Rule 10.1.2. Sign-in messages do not reveal accounts** BR-106

> **Human error.** A user enters a wrong email or password. *What the app does:* One message says the email or password is incorrect without saying which, and the password field is cleared. Related AC: AC-B-012.
>
> **Edge case.** Someone enters an email that has no account at Forgot password. *What the app does:* The same message appears as for a registered email. Related AC: AC-B-020.

**Rule 10.3.1. Account deletion and kept records** BR-109

> **Edge case.** A buyer tries to delete an account with an order not yet finished. *What the app does:* Deletion is refused and the open orders are listed; a submitted problem report does not block deletion. Related AC: AC-B-033.
>
> **Use case.** A buyer with no open orders deletes the account. *What the app does:* The profile is removed and order records are kept for a retention period pending adviser review. Related AC: AC-B-031, AC-B-034.

**Rule 10.4.1. Security and incident handling** BR-128

> **Edge case.** A user changes an order ID in the address bar to see another buyer's order (made-up example). *What the app does:* The server refuses it, because it checks every permission itself, and the refused access is logged. Related AC: to be added.
>
> **Human error. A buyer types 1.5 as a cart quantity, or a supplier types -5 as stock (made-up examples). What the app does: The value is refused with a message under the field (a whole number of 1 or more for a cart quantity, 0 or more for stock), and the last valid value is kept. Related AC: AC-B-213, AC-S-084.**
>
> **Human error. A user registers with a password that breaks the password rule, or with two passwords that do not match. What the app does: The rule or the mismatch is shown under the field and no account is created; the rule's numbers are set in the SRS. Related AC: AC-B-212, AC-S-158, AC-S-159.**

**Rule 11.2.2. Team review of supplier-added values** BR-113

> **Use case.** A supplier added "Zinc-plated" during testing. *What the app does:* The team reviews added values during testing; there is no admin screen for this in the first build. Related AC: AC-S-081.

**Rule 11.2.4. Wrong-category flags are stored only** BR-114

> **Use case.** A buyer thinks a product has the wrong category. *What the app does:* The buyer flags it with a reason and is told it was received; nobody corrects it in the first build. Related AC: AC-B-057.

**Rule 11.3.2. Timer fast-forward in testing only** BR-118

> **Use case.** The team demonstrates the 24-hour acceptance timeout in class. *What the app does:* A team member fast-forwards the timer in the test environment; the real duration does not change and the control is not available in a live deployment. Related AC: AC-S-118.
