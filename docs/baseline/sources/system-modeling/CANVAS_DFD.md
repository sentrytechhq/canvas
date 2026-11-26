# CANVAS Data Flow Diagrams Levels 0 to 2

Documents the complete supplied DFD scope: one Context Diagram at Level 0, one Parent Diagram at Level 1, and seven detailed Child Diagrams at Level 2. These nine diagrams describe system boundaries, logical processes, information exchanges, and logical data stores for function and API planning.

**Source baseline:** [System Model v2 PDF](sources/System_Model_v2.16.11.2026.pdf) and `CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio`. This is a structured transcription of the supplied draft, not evidence that its functions or database have been implemented or tested.

The PNG diagrams are extracted unchanged from the PDF and displayed directly below each diagram heading. Each has a linked SVG vector rendition generated from the original draw.io geometry, text and connector styles. SVG text layout can vary slightly; use the PNG or editable draw.io source when comparing exact original appearance. The searchable diagram labels are independently extracted from the corresponding draw.io pages. The original multi-page draw.io file is included at [sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio); use it to edit the original layouts. Keep the `assets` folder beside these Markdown files.

**Companion documents:** [Use cases](CANVAS_Use_Case_Diagram.md), [DFD](CANVAS_DFD.md), [Data dictionary](CANVAS_Data_Dictionary.md), [ERD](CANVAS_ERD.md). All page references are physical PDF page numbers, starting at 1. Editorial guidance below is separate from the source transcription.

**Image identification:** [Diagram Image Index](CANVAS_Diagram_Image_Index.md) identifies all 16 images by stable document-local IDs and links each image to its relationship tables. These IDs are navigation aids, not official SRS or business-rule IDs.

## DFD levels and supplied coverage

| Level | Representation | Source coverage |
| --- | --- | --- |
| 0 | Context: Process 0 | Context Diagram; PDF pages 4–6 |
| 1 | Parent: Processes 1.0–7.0 | Parent Diagram; PDF pages 7–10 |
| 2 | Child: subprocesses 1.1–7.6 as supplied | Seven Child Diagram tabs; PDF pages 11–34 |

All supplied DFD diagrams are included below. The identifiers “Child Diagram 1.0” through “Child Diagram 7.0” name the Level 1 process being decomposed. Each Child Diagram is a Level 2 view. The model is documented at its intended Levels 0–2; the level numbering does not indicate incomplete work.

## How the three levels connect

- **Level 0 — Context:** Canvas is Process 0. Buyer and Supplier exchange information with the system. This defines the system boundary and external inputs and outputs.
- **Level 1 — Parent:** Process 0 expands into seven major processes, 1.0–7.0, with 13 logical data stores, D1–D13. This identifies the major functional areas and their data exchanges.
- **Level 2 — Children:** Each of the seven parent processes expands into its detailed subprocesses. There are 37 subprocesses in total. This is the detailed functional breakdown supplied in the sources.

For example, Parent Process **4.0 Check Out and Place Order** expands into Child subprocesses **4.1–4.5**. Parent Process **5.0 Accept or Decline Order** expands into **5.1–5.4**. The number 5.0 identifies the fifth major process; it does not mean DFD Level 5.

## Complete Level 2 coverage

| Child diagram | Parent process | Detailed subprocesses | Count |
| --- | --- | --- | --- |
| 1.0 | Manage Accounts and Sign In | 1.1–1.6 | 6 |
| 2.0 | Manage Store and Products | 2.1–2.5 | 5 |
| 3.0 | Find Products and Manage Cart | 3.1–3.5 | 5 |
| 4.0 | Check Out and Place Order | 4.1–4.5 | 5 |
| 5.0 | Accept or Decline Order | 5.1–5.4 | 4 |
| 6.0 | Prepare Orders for Delivery or Pickup | 6.1–6.6 | 6 |
| 7.0 | Track Orders and Confirm Receipt, Manage Reports and Notifications | 7.1–7.6 | 6 |
| **Total** | **Seven parent processes decomposed** | **All supplied child subprocesses** | **37** |

## Subprocess index

| Process | Source subprocess label | draw.io page |
| --- | --- | --- |
| 1.1 | Register Account | Child Diagram 1.0 |
| 1.2 | Verify One-Time Code | Child Diagram 1.0 |
| 1.3 | Sign In and Authenticate | Child Diagram 1.0 |
| 1.4 | Reset Password | Child Diagram 1.0 |
| 1.5 | Manage Profile and Account Changes | Child Diagram 1.0 |
| 1.6 | Log Out | Child Diagram 1.0 |
| 2.1 | Set Up Store | Child Diagram 2.0 |
| 2.2 | Configure Delivery and Pickup Settings | Child Diagram 2.0 |
| 2.3 | Publish or Unpublish Store | Child Diagram 2.0 |
| 2.4 | Add Product Listing | Child Diagram 2.0 |
| 2.5 | Manage Products, Price and Stock | Child Diagram 2.0 |
| 3.1 | Manage Delivery Addresses | Child Diagram 3.0 |
| 3.2 | Search, Filter and Browse Products | Child Diagram 3.0 |
| 3.3 | View Product and Store Details | Child Diagram 3.0 |
| 3.4 | Add Products to Cart | Child Diagram 3.0 |
| 3.5 | Update or Remove Cart Items | Child Diagram 3.0 |
| 4.1 | Enter Delivery Details | Child Diagram 4.0 |
| 4.2 | Review Order and Fees | Child Diagram 4.0 |
| 4.3 | Assign Cash Payment Method | Child Diagram 4.0 |
| 4.4 | Validate and Place Order | Child Diagram 4.0 |
| 4.5 | Show Order Confirmation | Child Diagram 4.0 |
| 5.1 | View New Orders | Child Diagram 5.0 |
| 5.2 | Accept Order and Deduct Stock | Child Diagram 5.0 |
| 5.3 | Decline Order with Reason | Child Diagram 5.0 |
| 5.4 | Cancel Unanswered Orders (24 hours) | Child Diagram 5.0 |
| 6.1 | Prepare Order and Mark Ready | Child Diagram 6.0 |
| 6.2 | Mark Out for Delivery | Child Diagram 6.0 |
| 6.3 | Record Delivery or Pickup Hand-over | Child Diagram 6.0 |
| 6.4 | Record Cash Collection | Child Diagram 6.0 |
| 6.5 | Record Failed Delivery, Refusal or Unable to Fulfill | Child Diagram 6.0 |
| 6.6 | Answer Cancellation Request | Child Diagram 6.0 |
| 7.1 | Confirm Receipt or Auto-complete | Child Diagram 7.0 |
| 7.2 | Report a Problem | Child Diagram 7.0 |
| 7.3 | Track Orders and Payment Status | Child Diagram 7.0 |
| 7.4 | Cancel or Ask to Cancel Order | Child Diagram 7.0 |
| 7.5 | View Own Orders and Problem Reports | Child Diagram 7.0 |
| 7.6 | Send and View Notifications | Child Diagram 7.0 |

## Logical data stores and physical tables

The source uses 13 logical stores, not 13 physical tables. The following table-to-store mapping is an editorial crosswalk derived from the source process descriptions and dictionary. It does not add tables. Supabase Auth is a separate managed reference.

| Store ID | Source logical store | Physical-table crosswalk |
| --- | --- | --- |
| D1 | Buyer Accounts | buyer; Buyer rows in terms_acceptance |
| D2 | Supplier Accounts | supplier; business_permit; Supplier rows in terms_acceptance |
| D3 | Stores | store; store_hours |
| D4 | Delivery Settings | delivery_settings; delivery_zone |
| D5 | Products | product |
| D6 | Delivery Addresses | delivery_address |
| D7 | Cart Items | cart_item |
| D8 | Orders | order; order_item; order_event (history) |
| D9 | Payments | payment |
| D10 | Cash Collections | cash_collection |
| D11 | Problem Reports | problem_report; problem_report_item |
| D12 | Cancellation Requests | cancellation_request |
| D13 | Notifications | notification |

## Level 0 Context Diagram

**draw.io page:** Context Diagram. **PDF explanation:** pages 4–6.

![DFD-L0-01 — Context Diagram](assets/DFD-L0-01_context-diagram.png)

[Open PNG](assets/DFD-L0-01_context-diagram.png) · [Open scalable SVG](assets/DFD-L0-01_context-diagram.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Context Diagram. **Image ID:** DFD-L0-01.

### Image DFD-L0-01 relationship map

**Diagram:** Context Diagram. **Image file:** `assets/DFD-L0-01_context-diagram.png`. **PDF image page:** 4. **draw.io page ID:** `vRlNKqQoCyV_j0vc2sWX`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L0-01-F001 | BUYER | Account Details, Login Details, One-Time Codes and Profile Changes Delivery Address, Product Search and Cart Details Checkout Details, Order Status Requests, Cancellation Details and Requests, Receipt Confirmation, Problem Report Details and Attached Photos, Problem Report Viewing Requests | 0 Canvas: Construction Supply Ordering and Management System | 6Q4tVTenpkwaPs7A7u8p-10 |
| DFD-L0-01-F002 | 0 Canvas: Construction Supply Ordering and Management System | Account and Verification Results Product Catalog, Store and Cart Details Order Summary, Order History, Order and Payment Status Problem Report Status and Notifications | BUYER | 6Q4tVTenpkwaPs7A7u8p-11 |
| DFD-L0-01-F003 | SUPPLIER | Account Details, Login Details, One-Time Codes Profile Update and Business Permit Uploads Store Details, Delivery Settings, Product Details and Stock Updates Order Decisions, Cancellation Request Responses, Order, View Problem Report and Notification Requests Delivery and Pickup Updates, Cash Received and Change Given | 0 Canvas: Construction Supply Ordering and Management System | 6Q4tVTenpkwaPs7A7u8p-12 |
| DFD-L0-01-F004 | 0 Canvas: Construction Supply Ordering and Management System | Account and Verification Results, Store Status Product List and Stock Details Own Order Details, Cancellation Requests, Problem Reports and Notifications Delivery, Pickup and Payment Status | SUPPLIER | 6Q4tVTenpkwaPs7A7u8p-13 |

### Source explanation

<!-- Source PDF page 4 -->

Description: The Context Diagram represents the entire Canvas: Construction Supply Ordering and Management System as a single process, numbered 0, interacting with two external entities: the Buyer and the Supplier. It identifies the information each entity submits to Canvas and the information the system returns. These exchanges cover account access, store and product management, browsing, cart management, checkout, order processing, delivery or pickup, cash collection, cancellation, problem reporting, and notifications. Internal processes and data stores are not shown at this level; they are detailed in the Parent and Child Diagrams. The diagram covers Canvas Release 1, which supports Cash on Delivery and Cash on Pickup.

### 1. Buyer to Canvas

The Buyer provides account details, login credentials, entered one-time verification codes, and permitted profile changes. Canvas uses this information to process registration, authenticate the Buyer, verify applicable account actions, and maintain the Buyer’s account information.

For purchasing activities, the Buyer submits delivery-address information, product-search criteria, cart details, and checkout details. These inputs allow Canvas to identify relevant products, maintain selected items and quantities, check delivery eligibility, calculate applicable charges, and process Order placement.

<!-- Source PDF page 5 -->

The Buyer also submits order-status requests, cancellation details and requests, and receipt confirmation. Cancellation details cover direct cancellation before Supplier acceptance and requests for cancellation after acceptance but before Ready. For eligible complaints, the Buyer provides problem- report details and applicable supporting photos or an allowed photo exception. Problem Report Viewing Requests allow the Buyer to retrieve their own submitted reports.

### 2. Canvas to Buyer

Canvas returns account and verification results to inform the Buyer whether registration, authentication, verification, or profile changes were successful. It also provides the Product Catalog, Store information, and cart details needed to review available construction supplies and selected items.

After Order placement, Canvas provides the Order summary, Order history, and current Order and Payment statuses. These outputs allow the Buyer to review transactions and monitor acceptance, preparation, delivery or pickup, cancellation, and completion. Order status and Payment status remain separate: a cash Order may be accepted while its Payment remains Unpaid until full cash collection is recorded.

Canvas also returns problem-report statuses and notifications concerning applicable transaction changes, cancellation activity, reports, and deadlines. Buyer information is restricted to the authenticated Buyer’s authorized records.

### 3. Supplier to Canvas

The Supplier provides account details, login credentials, entered one-time verification codes, profile updates, and business-permit uploads. These inputs support Supplier registration, account access, profile maintenance, and permit submission or re-upload.

For Store operations, the Supplier submits Store details, delivery and pickup settings, Product information, and stock updates. Canvas uses these inputs to maintain the Store, determine its publication eligibility, configure fulfillment coverage and fees, and manage available Product listings.

For Order processing, the Supplier submits acceptance or decline decisions, applicable reasons, cancellation-request responses, and requests to view their own Orders, problem reports, and notifications. The Supplier also records preparation, delivery, and pickup updates, including successful hand-over, failed delivery, Buyer refusal, or inability to fulfill an Order.

Cash-related inputs consist of the cash received and change given. These are collection details recorded by the Supplier. Canvas checks the retained cash against the amount due before marking Payment Paid and allowing the applicable successful hand-over action.

### 4. Canvas to Supplier

Canvas returns account and verification results, Store status, Product listings, and stock details. These outputs allow the Supplier to confirm saved changes and monitor the information available through their Store.

The system provides the Supplier with their own Order details, Buyer cancellation requests, applicable problem reports, and notifications. It also returns delivery, pickup, and Payment statuses so the Supplier can identify the current condition of an Order and the actions available.

<!-- Source PDF page 6 -->

Order and report information is limited to transactions associated with the Supplier’s own Store. A Supplier cannot retrieve another Supplier’s Orders or their related Buyer information by changing record identifiers.

### 5. Release 1 Scope and System Boundary

The cash-related flows represent information recorded about collection; they do not represent physical money passing through Canvas. Delivery Orders use Cash on Delivery, while pickup Orders use Cash on Pickup. Online payments and PayMongo integration are excluded from Release 1.

Problem reports are recorded and made available to the relevant Supplier, but they remain Submitted without in-app resolution, refund execution, or replacement processing. Administrator functions and other deferred features are outside this diagram’s scope. The Parent Diagram expands Process 0 into the major processes responsible for handling the information shown here.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| 6Q4tVTenpkwaPs7A7u8p-1 | Context Diagram — Canvas Release 1 |
| 6Q4tVTenpkwaPs7A7u8p-6 | 0 |
| 6Q4tVTenpkwaPs7A7u8p-7 | Canvas: Construction Supply Ordering and Management System |
| 6Q4tVTenpkwaPs7A7u8p-8 | BUYER |
| 6Q4tVTenpkwaPs7A7u8p-9 | SUPPLIER |
| 6Q4tVTenpkwaPs7A7u8p-14 | Account Details, Login Details, One-Time Codes and Profile Changes Delivery Address, Product Search and Cart Details Checkout Details, Order Status Requests, Cancellation Details and Requests, Receipt Confirmation, Problem Report Details and Attached Photos, Problem Report Viewing Requests |
| 6Q4tVTenpkwaPs7A7u8p-15 | Account Details, Login Details, One-Time Codes Profile Update and Business Permit Uploads Store Details, Delivery Settings, Product Details and Stock Updates Order Decisions, Cancellation Request Responses, Order, View Problem Report and Notification Requests Delivery and Pickup Updates, Cash Received and Change Given |
| 6Q4tVTenpkwaPs7A7u8p-16 | Account and Verification Results Product Catalog, Store and Cart Details Order Summary, Order History, Order and Payment Status Problem Report Status and Notifications |
| 6Q4tVTenpkwaPs7A7u8p-17 | Account and Verification Results, Store Status Product List and Stock Details Own Order Details, Cancellation Requests, Problem Reports and Notifications Delivery, Pickup and Payment Status |
| 6Q4tVTenpkwaPs7A7u8p-18 | Cash on delivery or cash on pickup only. PayMongo, refunds and Admin are not part of Release 1. |
| 6Q4tVTenpkwaPs7A7u8p-19 | Each Supplier receives only their own orders. Flows are broken down in the Parent Diagram. |

## Level 1 Parent Diagram

**draw.io page:** Parent Diagram. **PDF explanation:** pages 7–10.

![DFD-L1-01 — Parent Diagram](assets/DFD-L1-01_parent-diagram.png)

[Open PNG](assets/DFD-L1-01_parent-diagram.png) · [Open scalable SVG](assets/DFD-L1-01_parent-diagram.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Parent Diagram. **Image ID:** DFD-L1-01.

### Image DFD-L1-01 relationship map

**Diagram:** Parent Diagram. **Image file:** `assets/DFD-L1-01_parent-diagram.png`. **PDF image page:** 7. **draw.io page ID:** `z1GCbDfRR1Yh8E9GKaLZ`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L1-01-F001 | BUYER | Account Details, Login Details, Codes and Profile Changes | 1.0 Manage Accounts and Sign In | 557n-PcYn6J5TlK-HOih-34 |
| DFD-L1-01-F002 | 1.0 Manage Accounts and Sign In | Account and Verification Results | BUYER | 557n-PcYn6J5TlK-HOih-35 |
| DFD-L1-01-F003 | SUPPLIER | Account Details, Login Details, Codes, Profile Changes and Business Permit Upload Details | 1.0 Manage Accounts and Sign In | 557n-PcYn6J5TlK-HOih-38 |
| DFD-L1-01-F004 | 1.0 Manage Accounts and Sign In | Account and Verification Results | SUPPLIER | 557n-PcYn6J5TlK-HOih-39 |
| DFD-L1-01-F005 | SUPPLIER | Store, Delivery, Product and Stock Details | 2.0 Manage Store and Products | 557n-PcYn6J5TlK-HOih-42 |
| DFD-L1-01-F006 | 2.0 Manage Store and Products | Store Status, Product List and Stock Details | SUPPLIER | 557n-PcYn6J5TlK-HOih-43 |
| DFD-L1-01-F007 | BUYER | Delivery Address, Product Search and Cart Details | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-46 |
| DFD-L1-01-F008 | 3.0 Find Products and Manage Cart | Product Catalog, Store and Cart Details | BUYER | 557n-PcYn6J5TlK-HOih-47 |
| DFD-L1-01-F009 | 1.0 Manage Accounts and Sign In | Saved Buyer Accounts | D1 Buyer Accounts | 557n-PcYn6J5TlK-HOih-59 |
| DFD-L1-01-F010 | D1 Buyer Accounts | Buyer Account Records | 1.0 Manage Accounts and Sign In | 557n-PcYn6J5TlK-HOih-61 |
| DFD-L1-01-F011 | 1.0 Manage Accounts and Sign In | Saved Supplier Accounts and Permit Records | D2 Supplier Accounts | 557n-PcYn6J5TlK-HOih-63 |
| DFD-L1-01-F012 | D2 Supplier Accounts | Supplier Account and Permit Records | 1.0 Manage Accounts and Sign In | 557n-PcYn6J5TlK-HOih-65 |
| DFD-L1-01-F013 | 1.0 Manage Accounts and Sign In | Draft Store Details | D3 Stores | 557n-PcYn6J5TlK-HOih-67 |
| DFD-L1-01-F014 | D3 Stores | Existing Store Names | 1.0 Manage Accounts and Sign In | 557n-PcYn6J5TlK-HOih-69 |
| DFD-L1-01-F015 | 2.0 Manage Store and Products | Updated Store Details | D3 Stores | 557n-PcYn6J5TlK-HOih-80 |
| DFD-L1-01-F016 | D3 Stores | Store Records | 2.0 Manage Store and Products | 557n-PcYn6J5TlK-HOih-82 |
| DFD-L1-01-F017 | 2.0 Manage Store and Products | Updated Delivery Settings | D4 Delivery Settings | 557n-PcYn6J5TlK-HOih-84 |
| DFD-L1-01-F018 | D4 Delivery Settings | Saved Delivery Settings | 2.0 Manage Store and Products | 557n-PcYn6J5TlK-HOih-86 |
| DFD-L1-01-F019 | 2.0 Manage Store and Products | Updated Products and Stock | D5 Products | 557n-PcYn6J5TlK-HOih-88 |
| DFD-L1-01-F020 | D5 Products | Product and Stock Records | 2.0 Manage Store and Products | 557n-PcYn6J5TlK-HOih-90 |
| DFD-L1-01-F021 | D3 Stores | Published Store Details | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-107 |
| DFD-L1-01-F022 | D4 Delivery Settings | Delivery Areas and Fees | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-109 |
| DFD-L1-01-F023 | D5 Products | Product Details and Stock | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-111 |
| DFD-L1-01-F024 | 3.0 Find Products and Manage Cart | Saved / Changed Addresses | D6 Delivery Addresses | 557n-PcYn6J5TlK-HOih-113 |
| DFD-L1-01-F025 | D6 Delivery Addresses | Saved Addresses | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-115 |
| DFD-L1-01-F026 | 3.0 Find Products and Manage Cart | Updated Cart Items | D7 Cart Items | 557n-PcYn6J5TlK-HOih-117 |
| DFD-L1-01-F027 | D7 Cart Items | Saved Cart Items | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-119 |
| DFD-L1-01-F028 | SUPPLIER | Order Decision and Decline Reason | 5.0 Accept or Decline Order | 557n-PcYn6J5TlK-HOih-123 |
| DFD-L1-01-F029 | 5.0 Accept or Decline Order | Own New Order Details and Decision Result | SUPPLIER | 557n-PcYn6J5TlK-HOih-124 |
| DFD-L1-01-F030 | BUYER | Checkout Details | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-127 |
| DFD-L1-01-F031 | 4.0 Check Out and Place Order | Order Summary | BUYER | 557n-PcYn6J5TlK-HOih-128 |
| DFD-L1-01-F032 | 5.0 Accept or Decline Order | Accepted / Declined / Cancelled Order | D8 Orders | 557n-PcYn6J5TlK-HOih-137 |
| DFD-L1-01-F033 | D8 Orders | Awaiting Acceptance Orders | 5.0 Accept or Decline Order | 557n-PcYn6J5TlK-HOih-139 |
| DFD-L1-01-F034 | 5.0 Accept or Decline Order | Stock Deduction or Corrected Stock | D5 Products | 557n-PcYn6J5TlK-HOih-141 |
| DFD-L1-01-F035 | D5 Products | Current Stock | 5.0 Accept or Decline Order | 557n-PcYn6J5TlK-HOih-143 |
| DFD-L1-01-F036 | D1 Buyer Accounts | Buyer Profile and Accepted Terms Versions | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-166 |
| DFD-L1-01-F037 | D4 Delivery Settings | Delivery Fees and Lead Time | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-168 |
| DFD-L1-01-F038 | D5 Products | Current Prices and Stock | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-170 |
| DFD-L1-01-F039 | D6 Delivery Addresses | Selected Address | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-172 |
| DFD-L1-01-F040 | D7 Cart Items | Selected Cart Items | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-174 |
| DFD-L1-01-F041 | 4.0 Check Out and Place Order | New Order Snapshots | D8 Orders | 557n-PcYn6J5TlK-HOih-176 |
| DFD-L1-01-F042 | 4.0 Check Out and Place Order | Unpaid Cash Amount Due | D9 Payments | 557n-PcYn6J5TlK-HOih-178 |
| DFD-L1-01-F043 | SUPPLIER | Preparation, Delivery and Pickup Updates, Cash Records and Cancellation Answers | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-183 |
| DFD-L1-01-F044 | 6.0 Prepare Orders for Delivery or Pickup | Own Order, Payment and Cancellation Details | SUPPLIER | 557n-PcYn6J5TlK-HOih-184 |
| DFD-L1-01-F045 | BUYER | Order Status Requests, Cancellation Details, Receipt Confirmation and Problem Reports | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-187 |
| DFD-L1-01-F046 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | Order History, Order and Payment Status, Problem Report Status and Notifications | BUYER | 557n-PcYn6J5TlK-HOih-188 |
| DFD-L1-01-F047 | SUPPLIER | Own Order, Report and Notification Requests | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-191 |
| DFD-L1-01-F048 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | Own Order Details, Problem Reports and Notifications | SUPPLIER | 557n-PcYn6J5TlK-HOih-192 |
| DFD-L1-01-F049 | 6.0 Prepare Orders for Delivery or Pickup | Updated Order Status | D8 Orders | 557n-PcYn6J5TlK-HOih-210 |
| DFD-L1-01-F050 | D8 Orders | Accepted Orders and Deadlines | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-212 |
| DFD-L1-01-F051 | 6.0 Prepare Orders for Delivery or Pickup | Paid Status | D9 Payments | 557n-PcYn6J5TlK-HOih-214 |
| DFD-L1-01-F052 | D9 Payments | Amount Due and Payment Status | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-216 |
| DFD-L1-01-F053 | 6.0 Prepare Orders for Delivery or Pickup | Cash Received and Change Given | D10 Cash Collections | 557n-PcYn6J5TlK-HOih-218 |
| DFD-L1-01-F054 | D10 Cash Collections | Cash Records | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-220 |
| DFD-L1-01-F055 | 6.0 Prepare Orders for Delivery or Pickup | Cancellation Request Answers | D12 Cancellation Requests | 557n-PcYn6J5TlK-HOih-222 |
| DFD-L1-01-F056 | D12 Cancellation Requests | Pending Cancellation Requests | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-224 |
| DFD-L1-01-F057 | 6.0 Prepare Orders for Delivery or Pickup | Restored Stock or Manual Restock | D5 Products | 557n-PcYn6J5TlK-HOih-226 |
| DFD-L1-01-F058 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | Receipt / Cancellation Status | D8 Orders | 557n-PcYn6J5TlK-HOih-246 |
| DFD-L1-01-F059 | D8 Orders | Order History, Status and Deadlines | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-248 |
| DFD-L1-01-F060 | D9 Payments | Payment Status | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-250 |
| DFD-L1-01-F061 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | Submitted Problem Reports | D11 Problem Reports | 557n-PcYn6J5TlK-HOih-252 |
| DFD-L1-01-F062 | D11 Problem Reports | Saved Problem Reports | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-254 |
| DFD-L1-01-F063 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | New Cancellation Requests | D12 Cancellation Requests | 557n-PcYn6J5TlK-HOih-256 |
| DFD-L1-01-F064 | D12 Cancellation Requests | Cancellation Request Status | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-258 |
| DFD-L1-01-F065 | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | New Notices | D13 Notifications | 557n-PcYn6J5TlK-HOih-260 |
| DFD-L1-01-F066 | D13 Notifications | Saved Notices | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-262 |
| DFD-L1-01-F067 | D2 Supplier Accounts | Permit Status and Expiry Dates | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-264 |
| DFD-L1-01-F068 | 1.0 Manage Accounts and Sign In | Supplier Account and Permit Status | 2.0 Manage Store and Products | 557n-PcYn6J5TlK-HOih-266 |
| DFD-L1-01-F069 | 2.0 Manage Store and Products | Product Listings | 3.0 Find Products and Manage Cart | 557n-PcYn6J5TlK-HOih-268 |
| DFD-L1-01-F070 | 3.0 Find Products and Manage Cart | Cart Items and Address | 4.0 Check Out and Place Order | 557n-PcYn6J5TlK-HOih-270 |
| DFD-L1-01-F071 | 4.0 Check Out and Place Order | New Order | 5.0 Accept or Decline Order | 557n-PcYn6J5TlK-HOih-272 |
| DFD-L1-01-F072 | 5.0 Accept or Decline Order | Accepted Order | 6.0 Prepare Orders for Delivery or Pickup | 557n-PcYn6J5TlK-HOih-274 |
| DFD-L1-01-F073 | 6.0 Prepare Orders for Delivery or Pickup | Delivered / Picked-up Order | 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications | 557n-PcYn6J5TlK-HOih-276 |

### Source explanation

<!-- Source PDF page 7 -->

### Parent Diagram

Description: The Parent Diagram expands the Canvas: Construction Supply Ordering and Management System into seven major processes, numbered 1.0 to 7.0. It shows how Buyers and Suppliers exchange information with the system and how each process reads or updates the relevant data stores. The processes cover account management, Store and Product management, browsing and cart management, checkout, Supplier Order decisions, delivery or pickup, and Order tracking, reports, and notifications. The diagram uses 13 logical data stores, D1 to D13. Repeated entities and data stores represent the same participants and records and are displayed more than once to keep connections readable. Blue arrows identify data passed between major processes. Canvas Release 1 supports Cash on Delivery and Cash on Pickup.

<!-- Source PDF page 8 -->

### 1.0 Manage Accounts and Sign In

This process handles Buyer and Supplier registration, sign-in, one-time code verification, password recovery, and permitted account changes. Both actors submit account details, login information, verification codes, and profile changes. Suppliers also submit business-permit uploads or re-uploads. Canvas validates the submitted information and returns the corresponding account, verification, or update result.

Buyer profile records are maintained through D1 (Buyer Accounts), while Supplier profiles and associated permit records are maintained through D2 (Supplier Accounts). Supabase Auth manages authentication credentials and verification challenges. Permit re-uploads retain earlier records and identify the current upload.

In the design shown, registration also checks existing Store names through D3 (Stores) and saves an unpublished draft Store containing the registered name and its Supplier. Process 2.0 later completes this same Store record. Supplier account and permit information is passed to Process 2.0 to support applicable Store setup and publication checks.

### 2.0 Manage Store and Products

This process allows Suppliers to complete and maintain their Store, configure fulfillment settings, publish or unpublish the Store, and manage Product listings. The Supplier submits Store details, delivery or pickup settings, Product information, prices, and stock updates. Canvas validates these inputs and returns Store status, Product listings, and stock information.

Store details are retrieved from and saved to D3 (Stores). The registered Store name is carried into the setup form. Delivery and pickup options, applicable service areas, zone fees, and preparation lead time are maintained through D4 (Delivery Settings). Product listings and stock information are maintained through D5 (Products).

Canvas checks the required setup before Store publication. Unpublishing hides the Store and its Products from Buyer browsing while existing Orders continue. Product information available for browsing is passed to Process 3.0.

### 3.0 Find Products and Manage Cart

This process allows Buyers to browse and search the Product Catalog, view Store and Product information, manage delivery addresses, and maintain their carts. The Buyer submits address information, search criteria, selected Products, quantities, and cart changes.

Canvas reads published Store details from D3 (Stores), delivery coverage and fees from D4 (Delivery Settings), current Product details and stock from D5 (Products), and the Supplier’s public permit label status from D2 (Supplier Accounts). Buyer addresses are maintained through D6 (Delivery Addresses), while selected Products and quantities are maintained through D7 (Cart Items).

The system returns matching Products, Store information, saved addresses, and cart details grouped by Supplier. Cart activity does not reserve or deduct stock. Selected cart items and applicable address information are passed to Process 4.0 for checkout, where prices, stock, and fulfillment eligibility are checked again.

### 4.0 Check Out and Place Order

<!-- Source PDF page 9 -->

This process allows the Buyer to review checkout information and submit the final Place Order request. Canvas reads the Buyer’s profile and associated accepted Terms versions through D1 (Buyer Accounts), current Store eligibility from D3 (Stores), delivery fees and lead time from D4 (Delivery Settings), current prices and stock from D5 (Products), the selected address from D6 (Delivery Addresses), and selected cart items from D7 (Cart Items).

Canvas validates the checkout information and calculates the subtotal, applicable delivery fee, and total for each Supplier Order. Delivery Orders are assigned Cash on Delivery, while pickup Orders are assigned Cash on Pickup. Applicable price changes require the Buyer’s acknowledgment before placement.

Successful placement saves the Orders and their transaction snapshots in D8 (Orders) and creates the corresponding Unpaid cash Payment records in D9 (Payments). One checkout creates a separate Order for each Supplier involved. The Buyer receives an Order summary, and newly placed Orders become available to Process 5.0. Stock is not deducted during placement.

### 5.0 Accept or Decline Order

This process allows Suppliers to review and decide on Orders assigned to their own Stores. Canvas retrieves Awaiting Acceptance Orders from D8 (Orders) and returns their details to the authorized Supplier. The Supplier submits an acceptance decision or a decline decision with the required reason.

When accepting an Order, Canvas checks the current stock in D5 (Products). Acceptance applies to the whole Supplier Order. If all items have sufficient stock, Canvas deducts the ordered quantities and saves the Accepted status in D8 together with the stock changes. If the Supplier declines because of insufficient stock, the required actual stock values for the affected lines are recorded.

Canvas also cancels Orders that remain unanswered for 24 hours, saving the cancellation and “No response” reason in D8. The Supplier receives the decision result. Only successfully accepted Orders are passed to Process 6.0 for preparation and fulfillment.

### 6.0 Prepare Orders for Delivery or Pickup

This process manages accepted Orders through preparation, delivery or pickup, cash collection, and applicable unsuccessful outcomes. The Supplier submits preparation updates, delivery or pickup updates, cash received and change given, failure information, and cancellation-request responses.

Canvas reads accepted Orders and their deadlines from D8 (Orders) and saves the corresponding fulfillment updates. For successful delivery or pickup hand-over, Canvas checks the amount due and Payment status in D9 (Payments). Full retained cash must equal the amount due before Payment becomes Paid and the successful hand-over action is completed. The successful cash transaction is saved in D10 (Cash Collections).

Failed delivery, Buyer refusal, and inability-to-fulfill outcomes are recorded in D8 according to the applicable rules. Pending cancellation requests are read from D12 (Cancellation Requests), and Supplier responses are saved there. Accepted cancellation requests restore previously deducted stock through D5 (Products) once only. Applicable manual-restock actions are also handled through this process. Successfully delivered or picked-up Order information is passed to Process 7.0.

### 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications

<!-- Source PDF page 10 -->

This process allows Buyers to track Orders, view history, confirm receipt, cancel eligible Orders, submit cancellation requests, and submit or view problem reports. It also allows Suppliers to view their own Orders and related problem reports. Canvas retrieves Order history, statuses, and deadlines from D8 (Orders) and Payment information from D9 (Payments).

A Buyer’s direct cancellation before acceptance is saved in D8 without restoring stock because no deduction has occurred. A cancellation request after acceptance and before Ready is saved in D12 (Cancellation Requests) for handling through Process 6.0. Process 7.0 displays the resulting request status.

Receipt confirmation updates the Order’s completion status. Where the Buyer does not confirm, Canvas applies the defined automatic-completion rules: normally 72 hours after recorded delivery or pickup hand-over, or 168 hours when an eligible Submitted report applies. Automatic completion is a system status change and does not establish proof of actual receipt.

Problem reports are saved in D11 (Problem Reports) and remain Submitted without in-app resolution, refunds, or replacement processing. Notifications are saved in D13 (Notifications) and displayed only to their intended recipients. Supplier permit information and expiry dates from D2 (Supplier Accounts) support applicable permit reminders.

### Data Flows and Data Stores

The connections show information being read, saved, or passed between processes. They do not require every Order to follow one uninterrupted sequence, because cancellation, failed fulfillment, reporting, and other outcomes depend on the Order’s condition. Repeated data-store identifiers refer to the same logical store. A logical data store may contain several related database tables; therefore, D1 to D13 do not mean the database is limited to 13 tables.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| 557n-PcYn6J5TlK-HOih-1 | Parent Diagram (Level 1 DFD) — Canvas Release 1 |
| 557n-PcYn6J5TlK-HOih-4 | 1.0 |
| 557n-PcYn6J5TlK-HOih-5 | Manage Accounts and Sign In |
| 557n-PcYn6J5TlK-HOih-8 | 2.0 |
| 557n-PcYn6J5TlK-HOih-9 | Manage Store and Products |
| 557n-PcYn6J5TlK-HOih-12 | 3.0 |
| 557n-PcYn6J5TlK-HOih-13 | Find Products and Manage Cart |
| 557n-PcYn6J5TlK-HOih-16 | 5.0 |
| 557n-PcYn6J5TlK-HOih-17 | Accept or Decline Order |
| 557n-PcYn6J5TlK-HOih-20 | 4.0 |
| 557n-PcYn6J5TlK-HOih-21 | Check Out and Place Order |
| 557n-PcYn6J5TlK-HOih-24 | 6.0 |
| 557n-PcYn6J5TlK-HOih-25 | Prepare Orders for Delivery or Pickup |
| 557n-PcYn6J5TlK-HOih-28 | 7.0 |
| 557n-PcYn6J5TlK-HOih-29 | Track Orders and Confirm Receipt, Manage Reports and Notifications |
| 557n-PcYn6J5TlK-HOih-30 | BUYER |
| 557n-PcYn6J5TlK-HOih-31 | SUPPLIER |
| 557n-PcYn6J5TlK-HOih-32 | SUPPLIER |
| 557n-PcYn6J5TlK-HOih-33 | BUYER |
| 557n-PcYn6J5TlK-HOih-36 | Account Details, Login Details, Codes and Profile Changes |
| 557n-PcYn6J5TlK-HOih-37 | Account and Verification Results |
| 557n-PcYn6J5TlK-HOih-40 | Account Details, Login Details, Codes, Profile Changes and Business Permit Upload Details |
| 557n-PcYn6J5TlK-HOih-41 | Account and Verification Results |
| 557n-PcYn6J5TlK-HOih-44 | Store, Delivery, Product and Stock Details |
| 557n-PcYn6J5TlK-HOih-45 | Store Status, Product List and Stock Details |
| 557n-PcYn6J5TlK-HOih-48 | Delivery Address, Product Search and Cart Details |
| 557n-PcYn6J5TlK-HOih-49 | Product Catalog, Store and Cart Details |
| 557n-PcYn6J5TlK-HOih-51 | D1 |
| 557n-PcYn6J5TlK-HOih-52 | Buyer Accounts |
| 557n-PcYn6J5TlK-HOih-54 | D2 |
| 557n-PcYn6J5TlK-HOih-55 | Supplier Accounts |
| 557n-PcYn6J5TlK-HOih-57 | D3 |
| 557n-PcYn6J5TlK-HOih-58 | Stores |
| 557n-PcYn6J5TlK-HOih-60 | Saved Buyer Accounts |
| 557n-PcYn6J5TlK-HOih-62 | Buyer Account Records |
| 557n-PcYn6J5TlK-HOih-64 | Saved Supplier Accounts and Permit Records |
| 557n-PcYn6J5TlK-HOih-66 | Supplier Account and Permit Records |
| 557n-PcYn6J5TlK-HOih-68 | Draft Store Details |
| 557n-PcYn6J5TlK-HOih-70 | Existing Store Names |
| 557n-PcYn6J5TlK-HOih-72 | D3 |
| 557n-PcYn6J5TlK-HOih-73 | Stores |
| 557n-PcYn6J5TlK-HOih-75 | D4 |
| 557n-PcYn6J5TlK-HOih-76 | Delivery Settings |
| 557n-PcYn6J5TlK-HOih-78 | D5 |
| 557n-PcYn6J5TlK-HOih-79 | Products |
| 557n-PcYn6J5TlK-HOih-81 | Updated Store Details |
| 557n-PcYn6J5TlK-HOih-83 | Store Records |
| 557n-PcYn6J5TlK-HOih-85 | Updated Delivery Settings |
| 557n-PcYn6J5TlK-HOih-87 | Saved Delivery Settings |
| 557n-PcYn6J5TlK-HOih-89 | Updated Products and Stock |
| 557n-PcYn6J5TlK-HOih-91 | Product and Stock Records |
| 557n-PcYn6J5TlK-HOih-93 | D3 |
| 557n-PcYn6J5TlK-HOih-94 | Stores |
| 557n-PcYn6J5TlK-HOih-96 | D4 |
| 557n-PcYn6J5TlK-HOih-97 | Delivery Settings |
| 557n-PcYn6J5TlK-HOih-99 | D5 |
| 557n-PcYn6J5TlK-HOih-100 | Products |
| 557n-PcYn6J5TlK-HOih-102 | D6 |
| 557n-PcYn6J5TlK-HOih-103 | Delivery Addresses |
| 557n-PcYn6J5TlK-HOih-105 | D7 |
| 557n-PcYn6J5TlK-HOih-106 | Cart Items |
| 557n-PcYn6J5TlK-HOih-108 | Published Store Details |
| 557n-PcYn6J5TlK-HOih-110 | Delivery Areas and Fees |
| 557n-PcYn6J5TlK-HOih-112 | Product Details and Stock |
| 557n-PcYn6J5TlK-HOih-114 | Saved / Changed Addresses |
| 557n-PcYn6J5TlK-HOih-116 | Saved Addresses |
| 557n-PcYn6J5TlK-HOih-118 | Updated Cart Items |
| 557n-PcYn6J5TlK-HOih-120 | Saved Cart Items |
| 557n-PcYn6J5TlK-HOih-121 | SUPPLIER |
| 557n-PcYn6J5TlK-HOih-122 | BUYER |
| 557n-PcYn6J5TlK-HOih-125 | Order Decision and Decline Reason |
| 557n-PcYn6J5TlK-HOih-126 | Own New Order Details and Decision Result |
| 557n-PcYn6J5TlK-HOih-129 | Checkout Details |
| 557n-PcYn6J5TlK-HOih-130 | Order Summary |
| 557n-PcYn6J5TlK-HOih-132 | D8 |
| 557n-PcYn6J5TlK-HOih-133 | Orders |
| 557n-PcYn6J5TlK-HOih-135 | D5 |
| 557n-PcYn6J5TlK-HOih-136 | Products |
| 557n-PcYn6J5TlK-HOih-138 | Accepted / Declined / Cancelled Order |
| 557n-PcYn6J5TlK-HOih-140 | Awaiting Acceptance Orders |
| 557n-PcYn6J5TlK-HOih-142 | Stock Deduction or Corrected Stock |
| 557n-PcYn6J5TlK-HOih-144 | Current Stock |
| 557n-PcYn6J5TlK-HOih-146 | D1 |
| 557n-PcYn6J5TlK-HOih-147 | Buyer Accounts |
| 557n-PcYn6J5TlK-HOih-149 | D4 |
| 557n-PcYn6J5TlK-HOih-150 | Delivery Settings |
| 557n-PcYn6J5TlK-HOih-152 | D5 |
| 557n-PcYn6J5TlK-HOih-153 | Products |
| 557n-PcYn6J5TlK-HOih-155 | D6 |
| 557n-PcYn6J5TlK-HOih-156 | Delivery Addresses |
| 557n-PcYn6J5TlK-HOih-158 | D7 |
| 557n-PcYn6J5TlK-HOih-159 | Cart Items |
| 557n-PcYn6J5TlK-HOih-161 | D8 |
| 557n-PcYn6J5TlK-HOih-162 | Orders |
| 557n-PcYn6J5TlK-HOih-164 | D9 |
| 557n-PcYn6J5TlK-HOih-165 | Payments |
| 557n-PcYn6J5TlK-HOih-167 | Buyer Profile and Accepted Terms Versions |
| 557n-PcYn6J5TlK-HOih-169 | Delivery Fees and Lead Time |
| 557n-PcYn6J5TlK-HOih-171 | Current Prices and Stock |
| 557n-PcYn6J5TlK-HOih-173 | Selected Address |
| 557n-PcYn6J5TlK-HOih-175 | Selected Cart Items |
| 557n-PcYn6J5TlK-HOih-177 | New Order Snapshots |
| 557n-PcYn6J5TlK-HOih-179 | Unpaid Cash Amount Due |
| 557n-PcYn6J5TlK-HOih-180 | SUPPLIER |
| 557n-PcYn6J5TlK-HOih-181 | BUYER |
| 557n-PcYn6J5TlK-HOih-182 | SUPPLIER |
| 557n-PcYn6J5TlK-HOih-185 | Preparation, Delivery and Pickup Updates, Cash Records and Cancellation Answers |
| 557n-PcYn6J5TlK-HOih-186 | Own Order, Payment and Cancellation Details |
| 557n-PcYn6J5TlK-HOih-189 | Order Status Requests, Cancellation Details, Receipt Confirmation and Problem Reports |
| 557n-PcYn6J5TlK-HOih-190 | Order History, Order and Payment Status, Problem Report Status and Notifications |
| 557n-PcYn6J5TlK-HOih-193 | Own Order, Report and Notification Requests |
| 557n-PcYn6J5TlK-HOih-194 | Own Order Details, Problem Reports and Notifications |
| 557n-PcYn6J5TlK-HOih-196 | D8 |
| 557n-PcYn6J5TlK-HOih-197 | Orders |
| 557n-PcYn6J5TlK-HOih-199 | D9 |
| 557n-PcYn6J5TlK-HOih-200 | Payments |
| 557n-PcYn6J5TlK-HOih-202 | D10 |
| 557n-PcYn6J5TlK-HOih-203 | Cash Collections |
| 557n-PcYn6J5TlK-HOih-205 | D12 |
| 557n-PcYn6J5TlK-HOih-206 | Cancellation Requests |
| 557n-PcYn6J5TlK-HOih-208 | D5 |
| 557n-PcYn6J5TlK-HOih-209 | Products |
| 557n-PcYn6J5TlK-HOih-211 | Updated Order Status |
| 557n-PcYn6J5TlK-HOih-213 | Accepted Orders and Deadlines |
| 557n-PcYn6J5TlK-HOih-215 | Paid Status |
| 557n-PcYn6J5TlK-HOih-217 | Amount Due and Payment Status |
| 557n-PcYn6J5TlK-HOih-219 | Cash Received and Change Given |
| 557n-PcYn6J5TlK-HOih-221 | Cash Records |
| 557n-PcYn6J5TlK-HOih-223 | Cancellation Request Answers |
| 557n-PcYn6J5TlK-HOih-225 | Pending Cancellation Requests |
| 557n-PcYn6J5TlK-HOih-227 | Restored Stock or Manual Restock |
| 557n-PcYn6J5TlK-HOih-229 | D8 |
| 557n-PcYn6J5TlK-HOih-230 | Orders |
| 557n-PcYn6J5TlK-HOih-232 | D9 |
| 557n-PcYn6J5TlK-HOih-233 | Payments |
| 557n-PcYn6J5TlK-HOih-235 | D11 |
| 557n-PcYn6J5TlK-HOih-236 | Problem Reports |
| 557n-PcYn6J5TlK-HOih-238 | D12 |
| 557n-PcYn6J5TlK-HOih-239 | Cancellation Requests |
| 557n-PcYn6J5TlK-HOih-241 | D13 |
| 557n-PcYn6J5TlK-HOih-242 | Notifications |
| 557n-PcYn6J5TlK-HOih-244 | D2 |
| 557n-PcYn6J5TlK-HOih-245 | Supplier Accounts |
| 557n-PcYn6J5TlK-HOih-247 | Receipt / Cancellation Status |
| 557n-PcYn6J5TlK-HOih-249 | Order History, Status and Deadlines |
| 557n-PcYn6J5TlK-HOih-251 | Payment Status |
| 557n-PcYn6J5TlK-HOih-253 | Submitted Problem Reports |
| 557n-PcYn6J5TlK-HOih-255 | Saved Problem Reports |
| 557n-PcYn6J5TlK-HOih-257 | New Cancellation Requests |
| 557n-PcYn6J5TlK-HOih-259 | Cancellation Request Status |
| 557n-PcYn6J5TlK-HOih-261 | New Notices |
| 557n-PcYn6J5TlK-HOih-263 | Saved Notices |
| 557n-PcYn6J5TlK-HOih-265 | Permit Status and Expiry Dates |
| 557n-PcYn6J5TlK-HOih-267 | Supplier Account and Permit Status |
| 557n-PcYn6J5TlK-HOih-269 | Product Listings |
| 557n-PcYn6J5TlK-HOih-271 | Cart Items and Address |
| 557n-PcYn6J5TlK-HOih-273 | New Order |
| 557n-PcYn6J5TlK-HOih-275 | Accepted Order |
| 557n-PcYn6J5TlK-HOih-277 | Delivered / Picked-up Order |
| 557n-PcYn6J5TlK-HOih-278 | Stores are repeated under each process to keep lines short; the same ID is the same store. Blue arrows are data handoffs between processes, not a required order. |
| 557n-PcYn6J5TlK-HOih-279 | Release 1: cash on delivery or cash on pickup only, so D9 holds Unpaid or Paid. Reports remain Submitted. PayMongo, refunds and Admin are not shown. |

## Level 2 Child Diagram 1.0

**draw.io page:** Child Diagram 1.0. **PDF explanation:** pages 11–14.

![DFD-L2-01 — Child Diagram 1.0](assets/DFD-L2-01_child-diagram-1-0.png)

[Open PNG](assets/DFD-L2-01_child-diagram-1-0.png) · [Open scalable SVG](assets/DFD-L2-01_child-diagram-1-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 1.0. **Image ID:** DFD-L2-01.

### Image DFD-L2-01 relationship map

**Diagram:** Child Diagram 1.0. **Image file:** `assets/DFD-L2-01_child-diagram-1-0.png`. **PDF image page:** 11. **draw.io page ID:** `xOu3c8uKJS8LSwuLTlzM`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-01-F001 | BUYER | Registration Details | 1.1 Register Account | c9WitcBS_RZGPDrDl1vp-36 |
| DFD-L2-01-F002 | 1.1 Register Account | Registration Result | BUYER | c9WitcBS_RZGPDrDl1vp-37 |
| DFD-L2-01-F003 | SUPPLIER | Registration Details and Business Permit Upload Details | 1.1 Register Account | c9WitcBS_RZGPDrDl1vp-40 |
| DFD-L2-01-F004 | 1.1 Register Account | Registration Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-41 |
| DFD-L2-01-F005 | BUYER | Entered Code | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-44 |
| DFD-L2-01-F006 | 1.2 Verify One-Time Code | One-Time Code and Result | BUYER | c9WitcBS_RZGPDrDl1vp-45 |
| DFD-L2-01-F007 | SUPPLIER | Entered Code | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-48 |
| DFD-L2-01-F008 | 1.2 Verify One-Time Code | One-Time Code and Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-49 |
| DFD-L2-01-F009 | BUYER | Login Details | 1.3 Sign In and Authenticate | c9WitcBS_RZGPDrDl1vp-52 |
| DFD-L2-01-F010 | 1.3 Sign In and Authenticate | Sign-in Result | BUYER | c9WitcBS_RZGPDrDl1vp-53 |
| DFD-L2-01-F011 | SUPPLIER | Login Details | 1.3 Sign In and Authenticate | c9WitcBS_RZGPDrDl1vp-56 |
| DFD-L2-01-F012 | 1.3 Sign In and Authenticate | Sign-in Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-57 |
| DFD-L2-01-F013 | BUYER | Email and New Password | 1.4 Reset Password | c9WitcBS_RZGPDrDl1vp-60 |
| DFD-L2-01-F014 | 1.4 Reset Password | Password Reset Result | BUYER | c9WitcBS_RZGPDrDl1vp-61 |
| DFD-L2-01-F015 | SUPPLIER | Email and New Password | 1.4 Reset Password | c9WitcBS_RZGPDrDl1vp-64 |
| DFD-L2-01-F016 | 1.4 Reset Password | Password Reset Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-65 |
| DFD-L2-01-F017 | BUYER | Profile and Password Changes | 1.5 Manage Profile and Account Changes | c9WitcBS_RZGPDrDl1vp-68 |
| DFD-L2-01-F018 | 1.5 Manage Profile and Account Changes | Update Result | BUYER | c9WitcBS_RZGPDrDl1vp-69 |
| DFD-L2-01-F019 | SUPPLIER | Profile and Password Changes, Business Permit Re-upload Details | 1.5 Manage Profile and Account Changes | c9WitcBS_RZGPDrDl1vp-72 |
| DFD-L2-01-F020 | 1.5 Manage Profile and Account Changes | Update Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-73 |
| DFD-L2-01-F021 | BUYER | Logout Request | 1.6 Log Out | c9WitcBS_RZGPDrDl1vp-76 |
| DFD-L2-01-F022 | 1.6 Log Out | Logout Result | BUYER | c9WitcBS_RZGPDrDl1vp-77 |
| DFD-L2-01-F023 | SUPPLIER | Logout Request | 1.6 Log Out | c9WitcBS_RZGPDrDl1vp-80 |
| DFD-L2-01-F024 | 1.6 Log Out | Logout Result | SUPPLIER | c9WitcBS_RZGPDrDl1vp-81 |
| DFD-L2-01-F025 | 1.1 Register Account | New Buyer Account and Terms Acceptance | D1 Buyer Accounts | c9WitcBS_RZGPDrDl1vp-93 |
| DFD-L2-01-F026 | D1 Buyer Accounts | Existing Mobile Numbers | 1.1 Register Account | c9WitcBS_RZGPDrDl1vp-95 |
| DFD-L2-01-F027 | 1.1 Register Account | New Supplier Account, Permit and Terms Acceptance | D2 Supplier Accounts | c9WitcBS_RZGPDrDl1vp-97 |
| DFD-L2-01-F028 | D2 Supplier Accounts | Existing Mobile Numbers | 1.1 Register Account | c9WitcBS_RZGPDrDl1vp-99 |
| DFD-L2-01-F029 | 1.1 Register Account | Draft Store Details | D3 Stores | c9WitcBS_RZGPDrDl1vp-101 |
| DFD-L2-01-F030 | D3 Stores | Existing Store Names | 1.1 Register Account | c9WitcBS_RZGPDrDl1vp-103 |
| DFD-L2-01-F031 | D1 Buyer Accounts | Buyer Account Record | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-111 |
| DFD-L2-01-F032 | D2 Supplier Accounts | Supplier Account Record | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-113 |
| DFD-L2-01-F033 | D1 Buyer Accounts | Buyer Account Record | 1.3 Sign In and Authenticate | c9WitcBS_RZGPDrDl1vp-121 |
| DFD-L2-01-F034 | D2 Supplier Accounts | Supplier Account Record | 1.3 Sign In and Authenticate | c9WitcBS_RZGPDrDl1vp-123 |
| DFD-L2-01-F035 | D1 Buyer Accounts | Buyer Account Record | 1.4 Reset Password | c9WitcBS_RZGPDrDl1vp-131 |
| DFD-L2-01-F036 | D2 Supplier Accounts | Supplier Account Record | 1.4 Reset Password | c9WitcBS_RZGPDrDl1vp-133 |
| DFD-L2-01-F037 | 1.5 Manage Profile and Account Changes | Updated Buyer Account | D1 Buyer Accounts | c9WitcBS_RZGPDrDl1vp-141 |
| DFD-L2-01-F038 | D1 Buyer Accounts | Current Buyer Account | 1.5 Manage Profile and Account Changes | c9WitcBS_RZGPDrDl1vp-143 |
| DFD-L2-01-F039 | 1.5 Manage Profile and Account Changes | Updated Supplier Account Details, New Permit Upload and Current Permit | D2 Supplier Accounts | c9WitcBS_RZGPDrDl1vp-145 |
| DFD-L2-01-F040 | D2 Supplier Accounts | Current Supplier Account and Permit | 1.5 Manage Profile and Account Changes | c9WitcBS_RZGPDrDl1vp-147 |
| DFD-L2-01-F041 | 1.1 Register Account | Supplier Account and Permit Status | PARENT 2.0 Manage Store and Products | c9WitcBS_RZGPDrDl1vp-149 |
| DFD-L2-01-F042 | 1.1 Register Account | Registration Code Request | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-151 |
| DFD-L2-01-F043 | 1.3 Sign In and Authenticate | Login Code Request | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-153 |
| DFD-L2-01-F044 | 1.4 Reset Password | Recovery Code Request | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-155 |
| DFD-L2-01-F045 | 1.2 Verify One-Time Code | Verified Recovery Code | 1.4 Reset Password | c9WitcBS_RZGPDrDl1vp-156 |
| DFD-L2-01-F046 | 1.5 Manage Profile and Account Changes | Change Code Request | 1.2 Verify One-Time Code | c9WitcBS_RZGPDrDl1vp-157 |
| DFD-L2-01-F047 | 1.2 Verify One-Time Code | Verified Change Code | 1.5 Manage Profile and Account Changes | c9WitcBS_RZGPDrDl1vp-158 |
| DFD-L2-01-F048 | 1.5 Manage Profile and Account Changes | Supplier Account and Permit Status | PARENT 2.0 Manage Store and Products | c9WitcBS_RZGPDrDl1vp-159 |

### Source explanation

<!-- Source PDF page 11 -->

### Child Diagram 1.0 Manage Accounts and Sign In

Description: Child Diagram 1.0 expands Manage Accounts and Sign In into six subprocesses: Register Account (1.1), Verify One-Time Code (1.2), Sign In and Authenticate (1.3), Reset Password (1.4), Manage Profile and Account Changes (1.5), and Log Out (1.6). Both Buyers and Suppliers use these functions to create accounts, verify applicable account actions, access protected features, maintain their information, and end their sessions. Suppliers additionally upload and re-upload business permits.

<!-- Source PDF page 12 -->

Account profiles and associated records are maintained through D1 (Buyer Accounts) and D2 (Supplier Accounts), while Supabase Auth manages authentication credentials and verification challenges. The diagram also shows the registration-time draft Store saved in D3 (Stores) and the Supplier account and permit information supplied to Process 2.0.

### 1.1 Register Account

This subprocess allows Buyers and Suppliers to register by submitting the required account information and accepting the applicable agreements. Buyers provide their personal and contact information, while Suppliers also provide the Store name, business-permit file, permit expiry date, and Supplier agreements.

Canvas validates the submitted information and checks normalized contact details for duplicates across Buyer and Supplier accounts. Existing mobile numbers are checked through D1 (Buyer Accounts) and D2 (Supplier Accounts), while email validation and uniqueness are coordinated with the managed authentication service. For Supplier registration, existing Store names are checked through D3 (Stores).

After successful validation, Canvas saves the Buyer profile and associated acceptance records through D1 or the Supplier profile, permit, and associated acceptance records through D2. In the design shown, Supplier registration also creates an unpublished draft Store in D3 containing its owner and registered name. This allows the same name to appear during later Store setup without requiring another entry.

Canvas returns the registration result and initiates the required verification through Process 1.2. Valid accounts are approved automatically in Release 1, but successful email verification is required before protected business functions become available.

### 1.2 Verify One-Time Code

This subprocess handles one-time code verification for registration, sign-in, password recovery, and applicable account changes. Buyers and Suppliers submit the code associated with the current account action. Canvas checks whether the code is correct, unexpired, unused, and bound to the appropriate account and purpose.

The code expires five minutes after issuance and can be used only once. An applicable newer code invalidates the earlier code for that challenge. Canvas applies the required resend and failed-attempt controls and returns an appropriate result when verification succeeds or fails.

Successful verification allows the requesting subprocess to continue. Registration verification establishes the required verified-email condition, while recovery and account-change verification authorize only their corresponding actions. Supabase Auth and the authentication mechanisms manage verification information; passwords and one-time codes are not duplicated in the Buyer or Supplier profile tables.

### 1.3 Sign In and Authenticate

This subprocess allows registered Buyers and Suppliers to sign in using their registered email address and password. Canvas checks the submitted credentials through Supabase Auth and retrieves the corresponding account profile from D1 (Buyer Accounts) or D2 (Supplier Accounts).

Valid credentials initiate the sign-in verification request handled by Process 1.2. A password- authenticated session alone does not grant access to protected business functions. Access becomes available only after the required code verification and account-access checks succeed.

<!-- Source PDF page 13 -->

Canvas then returns the sign-in result and allows access to the functions associated with the authenticated role. Invalid credentials or unsuccessful verification prevent protected access and produce the applicable error response. Protected requests continue to validate the user’s session, role, and ownership of the requested records. When a newer version of the Terms or Privacy Notice has been published, the Buyer must accept it at sign-in before continuing; a Buyer who refuses cannot place new orders but can finish open orders and view their history. When the applicable General Terms, Privacy Notice or Supplier terms change, the Supplier must accept the current versions at sign-in; refusal hides the Store from new orders while existing order actions and history are preserved. Earlier acceptances are retained in the acceptance records.

### 1.4 Reset Password

This subprocess allows Buyers and Suppliers to recover access when they forget their passwords. The user submits the registered email address, and Canvas initiates the recovery verification handled through Process 1.2. Recovery responses follow the required account-security behavior without unnecessarily disclosing whether an email address has an account.

After successful verification, Canvas allows the user to enter and confirm a new password. The new password must satisfy the established password requirements, and the verified recovery challenge authorizes one permitted reset action.

Supabase Auth securely updates the password. D1 and D2 provide the associated account-profile information; the new password is not stored in the Buyer or Supplier profile tables. After a successful reset, Canvas invalidates the other sessions as required, returns confirmation, and directs the user to sign in again.

### 1.5 Manage Profile and Account Changes

This subprocess allows authenticated Buyers and Suppliers to update their permitted account information. Canvas retrieves the current profile from D1 (Buyer Accounts) or D2 (Supplier Accounts), validates the submitted changes, and saves the permitted profile updates.

Changed mobile numbers must satisfy the required format and cross-role uniqueness checks. Mobile numbers are not verified through a code in Release 1. A changed email address must pass the applicable validation and uniqueness checks and be verified at the new address before replacing the current email. The previous email receives the applicable change notice without the verification code.

Password changes require the correct current password, matching compliant new passwords, and fresh purpose-bound verification through Process 1.2. Authentication-related updates are handled through the managed authentication mechanisms. Failed validation does not save the requested sensitive change.

Suppliers may also re-upload their business permits. Canvas validates the new file and expiry date, saves the new permit record through D2, retains earlier uploads, and identifies the new upload as current. The subprocess returns an update result and makes the updated Supplier account and permit information available to Process 2.0.

### 1.6 Log Out

This subprocess allows Buyers and Suppliers to end their authenticated sessions. When the user submits a logout request, Canvas terminates the current session and returns the logout result.

<!-- Source PDF page 14 -->

Subsequent requests using that ended session cannot access protected business functions. The signed- out interface clears protected account information from view, and the user must complete the required sign-in process to regain access. Logging out does not delete the account, Store, Orders, or other saved records.

### Relationship to Process 2.0

Child Diagram 1.0 supplies Supplier account and permit information to Process 2.0 (Manage Store and Products). This allows Store management to check the Supplier’s account information and permit on file when performing applicable setup and publication checks.

The draft Store created during Supplier registration is saved in D3 (Stores) and completed during Store setup. Permit uploading and re-uploading remain under account management. Process 2.0 uses the saved permit information without introducing another permit-upload function.

### Data Stores and Authentication

D1 and D2 are repeated beside several subprocesses to keep the diagram readable. Each repeated identifier represents the same logical data store. Their associated records include the relevant profile, agreement, and permit information shown in the diagram.

Authentication credentials, password updates, and verification challenges are managed through Supabase Auth and the account-security mechanisms. References to verification results do not require duplicate password, code, or verification-status columns in the application’s Buyer and Supplier profile tables.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| c9WitcBS_RZGPDrDl1vp-1 | Child Diagram 1.0 — Manage Accounts and Sign In |
| c9WitcBS_RZGPDrDl1vp-4 | BUYER |
| c9WitcBS_RZGPDrDl1vp-5 | SUPPLIER |
| c9WitcBS_RZGPDrDl1vp-7 | PARENT 2.0 |
| c9WitcBS_RZGPDrDl1vp-8 | Manage Store and Products |
| c9WitcBS_RZGPDrDl1vp-10 | PARENT 2.0 |
| c9WitcBS_RZGPDrDl1vp-11 | Manage Store and Products |
| c9WitcBS_RZGPDrDl1vp-14 | 1.1 |
| c9WitcBS_RZGPDrDl1vp-15 | Register Account |
| c9WitcBS_RZGPDrDl1vp-18 | 1.2 |
| c9WitcBS_RZGPDrDl1vp-19 | Verify One-Time Code |
| c9WitcBS_RZGPDrDl1vp-22 | 1.3 |
| c9WitcBS_RZGPDrDl1vp-23 | Sign In and Authenticate |
| c9WitcBS_RZGPDrDl1vp-26 | 1.4 |
| c9WitcBS_RZGPDrDl1vp-27 | Reset Password |
| c9WitcBS_RZGPDrDl1vp-30 | 1.5 |
| c9WitcBS_RZGPDrDl1vp-31 | Manage Profile and Account Changes |
| c9WitcBS_RZGPDrDl1vp-34 | 1.6 |
| c9WitcBS_RZGPDrDl1vp-35 | Log Out |
| c9WitcBS_RZGPDrDl1vp-38 | Registration Details |
| c9WitcBS_RZGPDrDl1vp-39 | Registration Result |
| c9WitcBS_RZGPDrDl1vp-43 | Registration Result |
| c9WitcBS_RZGPDrDl1vp-46 | Entered Code |
| c9WitcBS_RZGPDrDl1vp-47 | One-Time Code and Result |
| c9WitcBS_RZGPDrDl1vp-51 | One-Time Code and Result |
| c9WitcBS_RZGPDrDl1vp-54 | Login Details |
| c9WitcBS_RZGPDrDl1vp-55 | Sign-in Result |
| c9WitcBS_RZGPDrDl1vp-59 | Sign-in Result |
| c9WitcBS_RZGPDrDl1vp-62 | Email and New Password |
| c9WitcBS_RZGPDrDl1vp-63 | Password Reset Result |
| c9WitcBS_RZGPDrDl1vp-67 | Password Reset Result |
| c9WitcBS_RZGPDrDl1vp-70 | Profile and Password Changes |
| c9WitcBS_RZGPDrDl1vp-71 | Update Result |
| c9WitcBS_RZGPDrDl1vp-75 | Update Result |
| c9WitcBS_RZGPDrDl1vp-78 | Logout Request |
| c9WitcBS_RZGPDrDl1vp-79 | Logout Result |
| c9WitcBS_RZGPDrDl1vp-83 | Logout Result |
| c9WitcBS_RZGPDrDl1vp-85 | D1 |
| c9WitcBS_RZGPDrDl1vp-86 | Buyer Accounts |
| c9WitcBS_RZGPDrDl1vp-88 | D2 |
| c9WitcBS_RZGPDrDl1vp-89 | Supplier Accounts |
| c9WitcBS_RZGPDrDl1vp-91 | D3 |
| c9WitcBS_RZGPDrDl1vp-92 | Stores |
| c9WitcBS_RZGPDrDl1vp-94 | New Buyer Account and Terms Acceptance |
| c9WitcBS_RZGPDrDl1vp-96 | Existing Mobile Numbers |
| c9WitcBS_RZGPDrDl1vp-98 | New Supplier Account, Permit and Terms Acceptance |
| c9WitcBS_RZGPDrDl1vp-100 | Existing Mobile Numbers |
| c9WitcBS_RZGPDrDl1vp-102 | Draft Store Details |
| c9WitcBS_RZGPDrDl1vp-104 | Existing Store Names |
| c9WitcBS_RZGPDrDl1vp-106 | D1 |
| c9WitcBS_RZGPDrDl1vp-107 | Buyer Accounts |
| c9WitcBS_RZGPDrDl1vp-109 | D2 |
| c9WitcBS_RZGPDrDl1vp-110 | Supplier Accounts |
| c9WitcBS_RZGPDrDl1vp-112 | Buyer Account Record |
| c9WitcBS_RZGPDrDl1vp-114 | Supplier Account Record |
| c9WitcBS_RZGPDrDl1vp-116 | D1 |
| c9WitcBS_RZGPDrDl1vp-117 | Buyer Accounts |
| c9WitcBS_RZGPDrDl1vp-119 | D2 |
| c9WitcBS_RZGPDrDl1vp-120 | Supplier Accounts |
| c9WitcBS_RZGPDrDl1vp-122 | Buyer Account Record |
| c9WitcBS_RZGPDrDl1vp-124 | Supplier Account Record |
| c9WitcBS_RZGPDrDl1vp-126 | D1 |
| c9WitcBS_RZGPDrDl1vp-127 | Buyer Accounts |
| c9WitcBS_RZGPDrDl1vp-129 | D2 |
| c9WitcBS_RZGPDrDl1vp-130 | Supplier Accounts |
| c9WitcBS_RZGPDrDl1vp-132 | Buyer Account Record |
| c9WitcBS_RZGPDrDl1vp-134 | Supplier Account Record |
| c9WitcBS_RZGPDrDl1vp-136 | D1 |
| c9WitcBS_RZGPDrDl1vp-137 | Buyer Accounts |
| c9WitcBS_RZGPDrDl1vp-139 | D2 |
| c9WitcBS_RZGPDrDl1vp-140 | Supplier Accounts |
| c9WitcBS_RZGPDrDl1vp-142 | Updated Buyer Account |
| c9WitcBS_RZGPDrDl1vp-144 | Current Buyer Account |
| c9WitcBS_RZGPDrDl1vp-148 | Current Supplier Account and Permit |
| c9WitcBS_RZGPDrDl1vp-150 | Supplier Account and Permit Status |
| c9WitcBS_RZGPDrDl1vp-152 | Registration Code Request |
| c9WitcBS_RZGPDrDl1vp-154 | Login Code Request |
| c9WitcBS_RZGPDrDl1vp-160 | Recovery Code Request |
| c9WitcBS_RZGPDrDl1vp-161 | Verified Recovery Code |
| c9WitcBS_RZGPDrDl1vp-162 | Change Code Request |
| c9WitcBS_RZGPDrDl1vp-163 | Verified Change Code |
| c9WitcBS_RZGPDrDl1vp-164 | Supplier Account and Permit Status |
| c9WitcBS_RZGPDrDl1vp-165 | Note: password, one-time code and email-verification operations use managed Supabase Auth. No password, code or verification status is stored in D1 or D2. |
| c9WitcBS_RZGPDrDl1vp-166 | Blue arrows: flows between subprocesses or to Parent 2.0. D1 and D2 are repeated beside each subprocess; the same ID is the same store. D3 holds the unpublished draft Store. |
| c9WitcBS_RZGPDrDl1vp-167 | Sources: SRS v7.10 FR-SC-B-001 to 006, FR-SC-S-001 to 007 (FRS-S-005 permit re-upload); BRPM BR-002, BR-105, BR-106; HTA B1.1–B1.4, B15, S1–S4, S14; US-AC; Use Case v3. |
| c9WitcBS_RZGPDrDl1vp-168 | Entered Code |
| c9WitcBS_RZGPDrDl1vp-171 | Login Details |
| c9WitcBS_RZGPDrDl1vp-173 | Email and New Password |
| c9WitcBS_RZGPDrDl1vp-175 | Profile and Password Changes, Business Permit Re-upload Details |
| c9WitcBS_RZGPDrDl1vp-176 | Logout Request |
| c9WitcBS_RZGPDrDl1vp-178 | Updated Supplier Account Details, New Permit Upload and Current Permit |
| c9WitcBS_RZGPDrDl1vp-179 | Registration Details and Business Permit Upload Details |

## Level 2 Child Diagram 2.0

**draw.io page:** Child Diagram 2.0. **PDF explanation:** pages 15–18.

![DFD-L2-02 — Child Diagram 2.0](assets/DFD-L2-02_child-diagram-2-0.png)

[Open PNG](assets/DFD-L2-02_child-diagram-2-0.png) · [Open scalable SVG](assets/DFD-L2-02_child-diagram-2-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 2.0. **Image ID:** DFD-L2-02.

### Image DFD-L2-02 relationship map

**Diagram:** Child Diagram 2.0. **Image file:** `assets/DFD-L2-02_child-diagram-2-0.png`. **PDF image page:** 15. **draw.io page ID:** `yA2m0Gft7onWSsXbUoZT`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-02-F001 | SUPPLIER | Store Address, Contact, Fulfillment Options, Optional Hours and Logo | 2.1 Set Up Store | JtzYilmTn9fiDNz5na38-30 |
| DFD-L2-02-F002 | 2.1 Set Up Store | Store Setup Result | SUPPLIER | JtzYilmTn9fiDNz5na38-31 |
| DFD-L2-02-F003 | SUPPLIER | Delivery Areas, Zone Fees, Lead Time and Pickup Option | 2.2 Configure Delivery and Pickup Settings | JtzYilmTn9fiDNz5na38-34 |
| DFD-L2-02-F004 | 2.2 Configure Delivery and Pickup Settings | Saved Delivery Settings | SUPPLIER | JtzYilmTn9fiDNz5na38-35 |
| DFD-L2-02-F005 | SUPPLIER | Publish or Unpublish Request | 2.3 Publish or Unpublish Store | JtzYilmTn9fiDNz5na38-38 |
| DFD-L2-02-F006 | 2.3 Publish or Unpublish Store | Store Status | SUPPLIER | JtzYilmTn9fiDNz5na38-39 |
| DFD-L2-02-F007 | SUPPLIER | Product Details, Images, Pack Price and Stock | 2.4 Add Product Listing | JtzYilmTn9fiDNz5na38-42 |
| DFD-L2-02-F008 | 2.4 Add Product Listing | Listing Result | SUPPLIER | JtzYilmTn9fiDNz5na38-43 |
| DFD-L2-02-F009 | SUPPLIER | Product Edits, Price and Stock Updates, Deactivate or Remove | 2.5 Manage Products, Price and Stock | JtzYilmTn9fiDNz5na38-46 |
| DFD-L2-02-F010 | 2.5 Manage Products, Price and Stock | Product List and Stock Details | SUPPLIER | JtzYilmTn9fiDNz5na38-47 |
| DFD-L2-02-F011 | 2.1 Set Up Store | Completed Store Details | D3 Stores | JtzYilmTn9fiDNz5na38-53 |
| DFD-L2-02-F012 | D3 Stores | Draft Store Record and Registered Store Name | 2.1 Set Up Store | JtzYilmTn9fiDNz5na38-55 |
| DFD-L2-02-F013 | 2.2 Configure Delivery and Pickup Settings | Updated Delivery Settings | D4 Delivery Settings | JtzYilmTn9fiDNz5na38-60 |
| DFD-L2-02-F014 | D4 Delivery Settings | Saved Delivery Settings | 2.2 Configure Delivery and Pickup Settings | JtzYilmTn9fiDNz5na38-62 |
| DFD-L2-02-F015 | 2.3 Publish or Unpublish Store | Published / Unpublished Status | D3 Stores | JtzYilmTn9fiDNz5na38-67 |
| DFD-L2-02-F016 | D3 Stores | Store Setup Record | 2.3 Publish or Unpublish Store | JtzYilmTn9fiDNz5na38-69 |
| DFD-L2-02-F017 | D4 Delivery Settings | Delivery Settings Check | 2.3 Publish or Unpublish Store | JtzYilmTn9fiDNz5na38-74 |
| DFD-L2-02-F018 | D3 Stores | Store Setup Status | 2.4 Add Product Listing | JtzYilmTn9fiDNz5na38-79 |
| DFD-L2-02-F019 | 2.4 Add Product Listing | New Product Listing | D5 Products | JtzYilmTn9fiDNz5na38-84 |
| DFD-L2-02-F020 | 2.5 Manage Products, Price and Stock | Updated Products, Prices and Stock | D5 Products | JtzYilmTn9fiDNz5na38-89 |
| DFD-L2-02-F021 | D5 Products | Product and Stock Records | 2.5 Manage Products, Price and Stock | JtzYilmTn9fiDNz5na38-91 |
| DFD-L2-02-F022 | PARENT 1.0 Manage Accounts and Sign In | Supplier Account and Permit Status | 2.1 Set Up Store | JtzYilmTn9fiDNz5na38-93 |
| DFD-L2-02-F023 | 2.1 Set Up Store | Fulfillment Type | 2.2 Configure Delivery and Pickup Settings | JtzYilmTn9fiDNz5na38-95 |
| DFD-L2-02-F024 | PARENT 1.0 Manage Accounts and Sign In | Supplier Account and Permit Status | 2.3 Publish or Unpublish Store | JtzYilmTn9fiDNz5na38-97 |
| DFD-L2-02-F025 | 2.4 Add Product Listing | Product Listings | PARENT 3.0 Find Products and Manage Cart | JtzYilmTn9fiDNz5na38-99 |
| DFD-L2-02-F026 | 2.5 Manage Products, Price and Stock | Product Listings | PARENT 3.0 Find Products and Manage Cart | JtzYilmTn9fiDNz5na38-101 |

### Source explanation

<!-- Source PDF page 15 -->

### 2.0 Manage Store and Products

Description: Child Diagram 2.0 expands Manage Store and Products into five subprocesses: Set Up Store (2.1), Configure Delivery and Pickup Settings (2.2), Publish or Unpublish Store (2.3), Add Product Listing (2.4), and Manage Products, Price and Stock (2.5). The Supplier submits the information needed to complete the Store, configure fulfillment options, control Store visibility, and maintain Product listings. Canvas validates the submitted information and maintains the corresponding records through D3 (Stores), D4 (Delivery Settings), and D5 (Products). Supplier account and permit information is received from Process 1.0 for applicable setup and publication checks. Product listing information is made available to Process 3.0 for Buyer browsing and cart management.

<!-- Source PDF page 16 -->

### 2.1 Set Up Store

This subprocess allows the Supplier to complete the Store information associated with their account. Canvas retrieves the draft Store record and registered Store name from D3 (Stores). The name entered during Supplier registration is carried into the setup form, so the Supplier does not need to enter it again.

The Supplier provides the Store address, contact number, and fulfillment options. Optional information includes operating hours, a Store description, and an allowed logo. Canvas validates the required fields, checks the Store contact number against the required Philippine mobile-number format, and validates optional information when provided.

The completed Store details are saved in D3, and Canvas returns the setup result to the Supplier. The selected fulfillment type is passed to Process 2.2 for configuration. Under the approved Release 1 policy, each Supplier manages one Store, so this subprocess completes or maintains the existing Store record.

### 2.2 Configure Delivery and Pickup Settings

This subprocess allows the Supplier to configure how Buyers can receive their Orders. Based on the fulfillment options selected during Store setup, the Supplier may offer delivery, pickup, or both. When delivery is offered, the Supplier specifies the service areas, groups them into delivery zones, and assigns the applicable fee to each zone.

Canvas retrieves the existing settings from D4 (Delivery Settings) and validates the submitted changes. Each selected delivery area must belong to one zone for that Store. Zone fees must be within the permitted range of ₱0 to ₱10,000, with ₱0 representing free delivery. Preparation lead time must be a whole number from 0 to 14 calendar days.

The validated settings are saved in D4, and Canvas returns the saved configuration to the Supplier. These settings support Store publication, Buyer delivery-coverage checks, and checkout calculations. In Release 1, delivery uses Cash on Delivery and pickup uses Cash on Pickup. The Supplier does not configure an online payment provider or choose separate payment methods.

### 2.3 Publish or Unpublish Store

This subprocess allows the Supplier to control whether the Store and its available Products can appear in Buyer browsing. The Supplier submits a publish or unpublish request, and Canvas retrieves the Store setup record from D3 (Stores) and the applicable fulfillment configuration from D4 (Delivery Settings). It also uses the Supplier account and permit information received from Process 1.0.

Before publication, Canvas checks that the required Store information is complete, including the registered name, address, contact number, fulfillment options, applicable delivery settings, and a business permit on file. Missing required information prevents publication and directs the Supplier to complete the relevant fields. Permit review is outside Release 1, and an expired permit alone does not block publication under the current business rules.

When publication succeeds, Canvas updates the publication status in D3 and returns the Store status to the Supplier. Unpublishing hides the Store and its Products from Buyer browsing while existing Orders remain active and continue under the applicable fulfillment rules.

### 2.4 Add Product Listing

<!-- Source PDF page 17 -->

This subprocess allows the Supplier to create a Product listing after completing the required Store setup. Canvas reads the Store setup status from D3 (Stores) before accepting the new listing. The Supplier submits the required Product information, including the listing name, category, item type, specifications, brand, condition, country of origin, sale unit, pieces per pack, description, images, pack price, available stock, and maximum deliverable quantity.

Canvas validates the submitted information against the Product requirements. Required specifications must match the selected item type, quantities must use the appropriate sale unit, and price and stock values must fall within the permitted ranges. Product images must satisfy the allowed file types, number of images, and size limits.

If validation succeeds, Canvas saves the new listing in D5 (Products) and returns the listing result to the Supplier. If validation fails, the system identifies the fields requiring correction. Buyer visibility depends on the Store’s publication status and the Product’s current availability.

### 2.5 Manage Products, Price and Stock

This subprocess allows the Supplier to maintain existing Product listings. The Supplier submits Product edits, price changes, stock adjustments, or requests to deactivate or remove a listing. Canvas retrieves the current Product and stock records from D5 (Products) and checks that the Supplier is authorized to manage them.

Canvas validates the requested changes before saving the updated Product details, prices, stock quantities, and listing status in D5. The Supplier then receives the updated Product list and stock information. Inactive or removed listings are excluded from applicable Buyer browsing and ordering activities, while the records needed for existing Order history are preserved.

Changes to a Product do not rewrite the details, quantities, or prices already saved in placed Orders. Current listing information is made available to Process 3.0 so Buyers can browse and manage their carts using the applicable Product availability and pricing.

### Relationship to Process 1.0

Child Diagram 2.0 receives Supplier account and permit information from Process 1.0 (Manage Accounts and Sign In). This supports the checks needed during Store setup and publication. Business- permit uploading and re-uploading remain under account management.

The draft Store created during Supplier registration is retrieved through D3. Process 2.1 completes that record using the registered Store name and the additional setup information provided by the Supplier.

### Relationship to Process 3.0

Product listing information from Processes 2.4 and 2.5 is made available to Process 3.0 (Find Products and Manage Cart). Together with the saved Store and fulfillment information, these records allow Canvas to display the applicable Products, prices, stock availability, Store details, and delivery conditions to Buyers.

### Data Stores

D3 (Stores) maintains the Store setup and publication information, including associated optional operating hours. D4 (Delivery Settings) maintains fulfillment options, preparation lead time, delivery

<!-- Source PDF page 18 -->

zones, service areas, and fees. D5 (Products) maintains Product listings, prices, stock quantities, and listing status.

Repeated data-store identifiers represent the same logical store. The blue arrows identify information passed between subprocesses or to another major process..

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| JtzYilmTn9fiDNz5na38-1 | Child Diagram 2.0 — Manage Store and Products |
| JtzYilmTn9fiDNz5na38-3 | SUPPLIER |
| JtzYilmTn9fiDNz5na38-5 | PARENT 1.0 |
| JtzYilmTn9fiDNz5na38-6 | Manage Accounts and Sign In |
| JtzYilmTn9fiDNz5na38-8 | PARENT 3.0 |
| JtzYilmTn9fiDNz5na38-9 | Find Products and Manage Cart |
| JtzYilmTn9fiDNz5na38-12 | 2.1 |
| JtzYilmTn9fiDNz5na38-13 | Set Up Store |
| JtzYilmTn9fiDNz5na38-16 | 2.2 |
| JtzYilmTn9fiDNz5na38-17 | Configure Delivery and Pickup Settings |
| JtzYilmTn9fiDNz5na38-20 | 2.3 |
| JtzYilmTn9fiDNz5na38-21 | Publish or Unpublish Store |
| JtzYilmTn9fiDNz5na38-24 | 2.4 |
| JtzYilmTn9fiDNz5na38-25 | Add Product Listing |
| JtzYilmTn9fiDNz5na38-28 | 2.5 |
| JtzYilmTn9fiDNz5na38-29 | Manage Products, Price and Stock |
| JtzYilmTn9fiDNz5na38-32 | Store Address, Contact, Fulfillment Options, Optional Hours and Logo |
| JtzYilmTn9fiDNz5na38-33 | Store Setup Result |
| JtzYilmTn9fiDNz5na38-36 | Delivery Areas, Zone Fees, Lead Time and Pickup Option |
| JtzYilmTn9fiDNz5na38-37 | Saved Delivery Settings |
| JtzYilmTn9fiDNz5na38-40 | Publish or Unpublish Request |
| JtzYilmTn9fiDNz5na38-41 | Store Status |
| JtzYilmTn9fiDNz5na38-44 | Product Details, Images, Pack Price and Stock |
| JtzYilmTn9fiDNz5na38-45 | Listing Result |
| JtzYilmTn9fiDNz5na38-48 | Product Edits, Price and Stock Updates, Deactivate or Remove |
| JtzYilmTn9fiDNz5na38-49 | Product List and Stock Details |
| JtzYilmTn9fiDNz5na38-51 | D3 |
| JtzYilmTn9fiDNz5na38-52 | Stores |
| JtzYilmTn9fiDNz5na38-54 | Completed Store Details |
| JtzYilmTn9fiDNz5na38-58 | D4 |
| JtzYilmTn9fiDNz5na38-59 | Delivery Settings |
| JtzYilmTn9fiDNz5na38-61 | Updated Delivery Settings |
| JtzYilmTn9fiDNz5na38-63 | Saved Delivery Settings |
| JtzYilmTn9fiDNz5na38-65 | D3 |
| JtzYilmTn9fiDNz5na38-66 | Stores |
| JtzYilmTn9fiDNz5na38-68 | Published / Unpublished Status |
| JtzYilmTn9fiDNz5na38-70 | Store Setup Record |
| JtzYilmTn9fiDNz5na38-72 | D4 |
| JtzYilmTn9fiDNz5na38-73 | Delivery Settings |
| JtzYilmTn9fiDNz5na38-75 | Delivery Settings Check |
| JtzYilmTn9fiDNz5na38-77 | D3 |
| JtzYilmTn9fiDNz5na38-78 | Stores |
| JtzYilmTn9fiDNz5na38-80 | Store Setup Status |
| JtzYilmTn9fiDNz5na38-82 | D5 |
| JtzYilmTn9fiDNz5na38-83 | Products |
| JtzYilmTn9fiDNz5na38-85 | New Product Listing |
| JtzYilmTn9fiDNz5na38-87 | D5 |
| JtzYilmTn9fiDNz5na38-88 | Products |
| JtzYilmTn9fiDNz5na38-90 | Updated Products, Prices and Stock |
| JtzYilmTn9fiDNz5na38-92 | Product and Stock Records |
| JtzYilmTn9fiDNz5na38-94 | Supplier Account and Permit Status |
| JtzYilmTn9fiDNz5na38-96 | Fulfillment Type |
| JtzYilmTn9fiDNz5na38-98 | Supplier Account and Permit Status |
| JtzYilmTn9fiDNz5na38-100 | Product Listings |
| JtzYilmTn9fiDNz5na38-102 | Product Listings |
| JtzYilmTn9fiDNz5na38-103 | Blue arrows: flows between subprocesses or to other Parent processes. D3, D4 and D5 are repeated beside each subprocess; the same ID is the same store. |
| JtzYilmTn9fiDNz5na38-104 | Sources: SRS v7.10 FR-SC-S-010, 011, 013, 014, 016, 026; BRPM BR-001, BR-005, BR-007 to 017, BR-020, BR-021, BR-070 to 072; HTA S5 to S7; US-AC v8; Use Case v3. |
| JtzYilmTn9fiDNz5na38-106 | Draft Store Record and Registered Store Name |

## Level 2 Child Diagram 3.0

**draw.io page:** Child Diagram 3.0. **PDF explanation:** pages 19–21.

![DFD-L2-03 — Child Diagram 3.0](assets/DFD-L2-03_child-diagram-3-0.png)

[Open PNG](assets/DFD-L2-03_child-diagram-3-0.png) · [Open scalable SVG](assets/DFD-L2-03_child-diagram-3-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 3.0. **Image ID:** DFD-L2-03.

### Image DFD-L2-03 relationship map

**Diagram:** Child Diagram 3.0. **Image file:** `assets/DFD-L2-03_child-diagram-3-0.png`. **PDF image page:** 19. **draw.io page ID:** `scV1kZNImip4Epy3RCl-`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-03-F001 | BUYER | Add, Edit, Delete, or Select Address Details | 3.1 Manage Delivery Addresses | s7LFe3H6Zw3QT8cHmW-8-30 |
| DFD-L2-03-F002 | 3.1 Manage Delivery Addresses | Saved Addresses | BUYER | s7LFe3H6Zw3QT8cHmW-8-31 |
| DFD-L2-03-F003 | BUYER | Search Word, Category Filter and Sort | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-34 |
| DFD-L2-03-F004 | 3.2 Search, Filter and Browse Products | Product Catalog | BUYER | s7LFe3H6Zw3QT8cHmW-8-35 |
| DFD-L2-03-F005 | BUYER | Selected Product or Store | 3.3 View Product and Store Details | s7LFe3H6Zw3QT8cHmW-8-38 |
| DFD-L2-03-F006 | 3.3 View Product and Store Details | Product and Store Details | BUYER | s7LFe3H6Zw3QT8cHmW-8-39 |
| DFD-L2-03-F007 | BUYER | Add to Cart Request | 3.4 Add Products to Cart | s7LFe3H6Zw3QT8cHmW-8-42 |
| DFD-L2-03-F008 | 3.4 Add Products to Cart | Cart Count and Confirmation | BUYER | s7LFe3H6Zw3QT8cHmW-8-43 |
| DFD-L2-03-F009 | BUYER | Quantity Changes and Removals | 3.5 Update or Remove Cart Items | s7LFe3H6Zw3QT8cHmW-8-46 |
| DFD-L2-03-F010 | 3.5 Update or Remove Cart Items | Cart Details by Supplier | BUYER | s7LFe3H6Zw3QT8cHmW-8-47 |
| DFD-L2-03-F011 | 3.1 Manage Delivery Addresses | Added, Edited or Deleted Addresses | D6 Delivery Addresses | s7LFe3H6Zw3QT8cHmW-8-53 |
| DFD-L2-03-F012 | D6 Delivery Addresses | Saved Addresses | 3.1 Manage Delivery Addresses | s7LFe3H6Zw3QT8cHmW-8-55 |
| DFD-L2-03-F013 | D4 Delivery Settings | Delivery Areas | 3.1 Manage Delivery Addresses | s7LFe3H6Zw3QT8cHmW-8-60 |
| DFD-L2-03-F014 | D3 Stores | Published Store Details | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-65 |
| DFD-L2-03-F015 | D4 Delivery Settings | Delivery Areas and Fees | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-70 |
| DFD-L2-03-F016 | D5 Products | Product Details and Stock | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-75 |
| DFD-L2-03-F017 | D3 Stores | Store Details | 3.3 View Product and Store Details | s7LFe3H6Zw3QT8cHmW-8-80 |
| DFD-L2-03-F018 | D2 Supplier Accounts | Permit Label Status (no file or expiry date) | 3.3 View Product and Store Details | s7LFe3H6Zw3QT8cHmW-8-85 |
| DFD-L2-03-F019 | D5 Products | Product Details | 3.3 View Product and Store Details | s7LFe3H6Zw3QT8cHmW-8-90 |
| DFD-L2-03-F020 | D5 Products | Current Stock | 3.4 Add Products to Cart | s7LFe3H6Zw3QT8cHmW-8-95 |
| DFD-L2-03-F021 | D4 Delivery Settings | Delivery Areas and Pickup Option | 3.4 Add Products to Cart | s7LFe3H6Zw3QT8cHmW-8-100 |
| DFD-L2-03-F022 | 3.4 Add Products to Cart | New Cart Item | D7 Cart Items | s7LFe3H6Zw3QT8cHmW-8-105 |
| DFD-L2-03-F023 | 3.5 Update or Remove Cart Items | Updated Cart Items | D7 Cart Items | s7LFe3H6Zw3QT8cHmW-8-110 |
| DFD-L2-03-F024 | D7 Cart Items | Saved Cart Items | 3.5 Update or Remove Cart Items | s7LFe3H6Zw3QT8cHmW-8-112 |
| DFD-L2-03-F025 | D5 Products | Current Price, Stock and Delivery Limit | 3.5 Update or Remove Cart Items | s7LFe3H6Zw3QT8cHmW-8-117 |
| DFD-L2-03-F026 | D4 Delivery Settings | Lead Time and Fulfillment Settings | 3.5 Update or Remove Cart Items | s7LFe3H6Zw3QT8cHmW-8-122 |
| DFD-L2-03-F027 | PARENT 2.0 Manage Store and Products | Product Listings | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-124 |
| DFD-L2-03-F028 | 3.1 Manage Delivery Addresses | Selected Address | 3.2 Search, Filter and Browse Products | s7LFe3H6Zw3QT8cHmW-8-126 |
| DFD-L2-03-F029 | 3.2 Search, Filter and Browse Products | Selected Product or Store | 3.3 View Product and Store Details | s7LFe3H6Zw3QT8cHmW-8-128 |
| DFD-L2-03-F030 | 3.3 View Product and Store Details | Selected Product and Coverage Status | 3.4 Add Products to Cart | s7LFe3H6Zw3QT8cHmW-8-130 |
| DFD-L2-03-F031 | 3.1 Manage Delivery Addresses | Changed Address (recheck coverage) | 3.5 Update or Remove Cart Items | s7LFe3H6Zw3QT8cHmW-8-132 |
| DFD-L2-03-F032 | 3.5 Update or Remove Cart Items | Cart Items and Address | PARENT 4.0 Check Out and Place Order | s7LFe3H6Zw3QT8cHmW-8-134 |

### Source explanation

<!-- Source PDF page 19 -->

### 3.0 Find Products and Manage Cart

<!-- Source PDF page 20 -->

Description: Child Diagram 3.0 presents how Buyers find products, view product and store information, manage delivery addresses, and prepare their carts before checkout. It expands the process into five subprocesses: managing delivery addresses, searching and browsing products, viewing product and store details, adding products to the cart, and updating or removing cart items. Canvas uses current product information and Supplier fulfillment settings to check whether selected items are eligible for checkout. Adding or updating cart items does not reserve or deduct stock.

### 3.1 Manage Delivery Addresses

This subprocess allows Buyers to add, edit, delete, or select their saved delivery addresses. Canvas retrieves existing addresses from D6 (Delivery Addresses) and saves any additions, changes, or deletions in the same data store. The saved addresses are then displayed to the Buyer.

Canvas also reads delivery coverage information from D4 (Delivery Settings) to support checking whether Suppliers can deliver to the selected address. The selected address is passed to Process 3.2 for product browsing and coverage information. If the Buyer changes the address, the updated address is also passed to Process 3.5 so Canvas can recheck the eligibility of affected cart items. Buyers can browse without a selected address, but they are prompted to select one to see applicable delivery coverage.

### 3.2 Search, Filter and Browse Products

This subprocess allows Buyers to browse the product catalog, enter search words, apply category filters, and select a supported sort order. It receives product listings from Parent Process 2.0 (Manage Store and Products). Canvas reads published store details from D3 (Stores), delivery areas and fees from D4 (Delivery Settings), and product details and stock information from D5 (Products).

Canvas displays products that match the Buyer’s search and filters. When an address is selected, the system uses it to show applicable delivery coverage, including whether a store delivers to the Buyer, is out of reach, or offers pickup only. Missing delivery configuration is not treated as free delivery.

The resulting catalog is displayed to the Buyer. If no products match, Canvas displays a message and allows the Buyer to clear the filters. A selected product or store is passed to Process 3.3 for more information.

### 3.3 View Product and Store Details

This subprocess allows Buyers to open a selected product or Supplier store. Canvas retrieves store information from D3 (Stores), product information from D5 (Products), and the Supplier’s current permit status from D2 (Supplier Accounts). The store shows “Business permit on file (Not verified by Canvas)” or, after expiry, “Business permit expired”; the permit file, number and expiry date are never shown.

For a product, Canvas displays its description, images, specifications and units, pieces per pack, pack price, availability, and Supplier information. For a store, Canvas displays its details and available products. An empty store displays an appropriate message, while an unpublished store is shown as unavailable.

The Buyer can review this information before deciding whether to purchase. A selected product is then passed to Process 3.4. Displayed prices and availability remain subject to revalidation during checkout.

### 3.4 Add Products to Cart

This subprocess handles the Buyer’s Add to Cart request for a selected product. Canvas reads current stock from D5 (Products) and checks that the requested quantity is a positive whole number within the

<!-- Source PDF page 21 -->

available stock. A product with zero stock cannot be added. Canvas also reads the Supplier’s delivery areas and pickup option from D4 (Delivery Settings) and uses the coverage status passed from Process 3.3. If the Supplier does not deliver to the Buyer’s selected address, Add to Cart is disabled with an out- of-reach message; if the Supplier offers pickup, the product can be added as Pickup only.

After a valid request, Canvas saves the cart item in D7 (Cart Items), updates the cart count, and displays confirmation to the Buyer. The saved cart item identifies the selected product and quantity for later review.

Adding a product to the cart does not create an order, reserve stock, or reduce the available quantity. Stock is deducted only after the Supplier accepts a successfully placed order.

### 3.5 Update or Remove Cart Items

This subprocess allows Buyers to change product quantities or remove items from their carts. Canvas retrieves saved cart items from D7 (Cart Items), current prices, stock, and applicable delivery limits from D5 (Products), and lead time and fulfillment settings from D4 (Delivery Settings). Valid changes are saved in D7.

Canvas groups cart items by Supplier and displays the corresponding cart details and subtotals. Quantity changes must remain within available stock. Removed, inactive, and out-of-stock products are excluded from checkout. If a price has changed, Canvas identifies the change so the Buyer can acknowledge the updated price before placing the order.

An address change triggers another coverage check and identifies affected products. Items outside delivery coverage must be removed or switched to an eligible pickup option before checkout. If a quantity exceeds a delivery limit, the Buyer must reduce it or choose pickup where available. Each Supplier order uses one fulfillment type, either delivery or pickup.

When the Buyer proceeds to checkout, the selected cart items and applicable address information are passed to Parent Process 4.0 (Check Out and Place Order). Final validation and order creation take place in that process.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| s7LFe3H6Zw3QT8cHmW-8-1 | Child Diagram 3.0 — Find Products and Manage Cart |
| s7LFe3H6Zw3QT8cHmW-8-3 | BUYER |
| s7LFe3H6Zw3QT8cHmW-8-5 | PARENT 2.0 |
| s7LFe3H6Zw3QT8cHmW-8-6 | Manage Store and Products |
| s7LFe3H6Zw3QT8cHmW-8-8 | PARENT 4.0 |
| s7LFe3H6Zw3QT8cHmW-8-9 | Check Out and Place Order |
| s7LFe3H6Zw3QT8cHmW-8-12 | 3.1 |
| s7LFe3H6Zw3QT8cHmW-8-13 | Manage Delivery Addresses |
| s7LFe3H6Zw3QT8cHmW-8-16 | 3.2 |
| s7LFe3H6Zw3QT8cHmW-8-17 | Search, Filter and Browse Products |
| s7LFe3H6Zw3QT8cHmW-8-20 | 3.3 |
| s7LFe3H6Zw3QT8cHmW-8-21 | View Product and Store Details |
| s7LFe3H6Zw3QT8cHmW-8-24 | 3.4 |
| s7LFe3H6Zw3QT8cHmW-8-25 | Add Products to Cart |
| s7LFe3H6Zw3QT8cHmW-8-28 | 3.5 |
| s7LFe3H6Zw3QT8cHmW-8-29 | Update or Remove Cart Items |
| s7LFe3H6Zw3QT8cHmW-8-32 | Add, Edit, Delete, or Select Address Details |
| s7LFe3H6Zw3QT8cHmW-8-33 | Saved Addresses |
| s7LFe3H6Zw3QT8cHmW-8-36 | Search Word, Category Filter and Sort |
| s7LFe3H6Zw3QT8cHmW-8-37 | Product Catalog |
| s7LFe3H6Zw3QT8cHmW-8-40 | Selected Product or Store |
| s7LFe3H6Zw3QT8cHmW-8-41 | Product and Store Details |
| s7LFe3H6Zw3QT8cHmW-8-44 | Add to Cart Request |
| s7LFe3H6Zw3QT8cHmW-8-45 | Cart Count and Confirmation |
| s7LFe3H6Zw3QT8cHmW-8-48 | Quantity Changes and Removals |
| s7LFe3H6Zw3QT8cHmW-8-49 | Cart Details by Supplier |
| s7LFe3H6Zw3QT8cHmW-8-51 | D6 |
| s7LFe3H6Zw3QT8cHmW-8-52 | Delivery Addresses |
| s7LFe3H6Zw3QT8cHmW-8-54 | Added, Edited or Deleted Addresses |
| s7LFe3H6Zw3QT8cHmW-8-56 | Saved Addresses |
| s7LFe3H6Zw3QT8cHmW-8-58 | D4 |
| s7LFe3H6Zw3QT8cHmW-8-59 | Delivery Settings |
| s7LFe3H6Zw3QT8cHmW-8-61 | Delivery Areas |
| s7LFe3H6Zw3QT8cHmW-8-63 | D3 |
| s7LFe3H6Zw3QT8cHmW-8-64 | Stores |
| s7LFe3H6Zw3QT8cHmW-8-66 | Published Store Details |
| s7LFe3H6Zw3QT8cHmW-8-68 | D4 |
| s7LFe3H6Zw3QT8cHmW-8-69 | Delivery Settings |
| s7LFe3H6Zw3QT8cHmW-8-71 | Delivery Areas and Fees |
| s7LFe3H6Zw3QT8cHmW-8-73 | D5 |
| s7LFe3H6Zw3QT8cHmW-8-74 | Products |
| s7LFe3H6Zw3QT8cHmW-8-76 | Product Details and Stock |
| s7LFe3H6Zw3QT8cHmW-8-78 | D3 |
| s7LFe3H6Zw3QT8cHmW-8-79 | Stores |
| s7LFe3H6Zw3QT8cHmW-8-81 | Store Details |
| s7LFe3H6Zw3QT8cHmW-8-83 | D2 |
| s7LFe3H6Zw3QT8cHmW-8-84 | Supplier Accounts |
| s7LFe3H6Zw3QT8cHmW-8-88 | D5 |
| s7LFe3H6Zw3QT8cHmW-8-89 | Products |
| s7LFe3H6Zw3QT8cHmW-8-91 | Product Details |
| s7LFe3H6Zw3QT8cHmW-8-93 | D5 |
| s7LFe3H6Zw3QT8cHmW-8-94 | Products |
| s7LFe3H6Zw3QT8cHmW-8-96 | Current Stock |
| s7LFe3H6Zw3QT8cHmW-8-98 | D4 |
| s7LFe3H6Zw3QT8cHmW-8-99 | Delivery Settings |
| s7LFe3H6Zw3QT8cHmW-8-101 | Delivery Areas and Pickup Option |
| s7LFe3H6Zw3QT8cHmW-8-103 | D7 |
| s7LFe3H6Zw3QT8cHmW-8-104 | Cart Items |
| s7LFe3H6Zw3QT8cHmW-8-106 | New Cart Item |
| s7LFe3H6Zw3QT8cHmW-8-108 | D7 |
| s7LFe3H6Zw3QT8cHmW-8-109 | Cart Items |
| s7LFe3H6Zw3QT8cHmW-8-111 | Updated Cart Items |
| s7LFe3H6Zw3QT8cHmW-8-113 | Saved Cart Items |
| s7LFe3H6Zw3QT8cHmW-8-115 | D5 |
| s7LFe3H6Zw3QT8cHmW-8-116 | Products |
| s7LFe3H6Zw3QT8cHmW-8-118 | Current Price, Stock and Delivery Limit |
| s7LFe3H6Zw3QT8cHmW-8-120 | D4 |
| s7LFe3H6Zw3QT8cHmW-8-121 | Delivery Settings |
| s7LFe3H6Zw3QT8cHmW-8-123 | Lead Time and Fulfillment Settings |
| s7LFe3H6Zw3QT8cHmW-8-125 | Product Listings |
| s7LFe3H6Zw3QT8cHmW-8-127 | Selected Address |
| s7LFe3H6Zw3QT8cHmW-8-129 | Selected Product or Store |
| s7LFe3H6Zw3QT8cHmW-8-131 | Selected Product and Coverage Status |
| s7LFe3H6Zw3QT8cHmW-8-133 | Changed Address (recheck coverage) |
| s7LFe3H6Zw3QT8cHmW-8-135 | Cart Items and Address |
| s7LFe3H6Zw3QT8cHmW-8-136 | Blue arrows: flows between subprocesses or to other Parent processes. Stores are repeated beside each subprocess; the same ID is the same store. No stock is reserved or deducted here. |
| s7LFe3H6Zw3QT8cHmW-8-137 | Sources: BS v5 3.1 to 3.5; HTA B5 to B8; SRS v7.10 FR-SC-B-009 to 011, 013, 015, 016, FRS-B-028; BRPM BR-007, BR-020, BR-021, BR-023, BR-073 to 075, BR-078, BR-079; Use Case v3. |
| s7LFe3H6Zw3QT8cHmW-8-138 | Permit Label Status (no file or expiry date) |

## Level 2 Child Diagram 4.0

**draw.io page:** Child Diagram 4.0. **PDF explanation:** pages 22–24.

![DFD-L2-04 — Child Diagram 4.0](assets/DFD-L2-04_child-diagram-4-0.png)

[Open PNG](assets/DFD-L2-04_child-diagram-4-0.png) · [Open scalable SVG](assets/DFD-L2-04_child-diagram-4-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 4.0. **Image ID:** DFD-L2-04.

### Image DFD-L2-04 relationship map

**Diagram:** Child Diagram 4.0. **Image file:** `assets/DFD-L2-04_child-diagram-4-0.png`. **PDF image page:** 22. **draw.io page ID:** `IBO04kb2rXVJccT2iLw_`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-04-F001 | BUYER | Checkout Delivery Address | 4.1 Enter Delivery Details | DDXxM8x1aILmhahRrKxY-30 |
| DFD-L2-04-F002 | 4.1 Enter Delivery Details | Recipient Contact and Address Check | BUYER | DDXxM8x1aILmhahRrKxY-32 |
| DFD-L2-04-F003 | BUYER | Price-Change Acknowledgment | 4.2 Review Order and Fees | DDXxM8x1aILmhahRrKxY-34 |
| DFD-L2-04-F004 | 4.2 Review Order and Fees | Items, Subtotals, Fees, Lead Time and Total | BUYER | DDXxM8x1aILmhahRrKxY-36 |
| DFD-L2-04-F005 | 4.3 Assign Cash Payment Method | Assigned Cash Method (Cash on Delivery or Cash on Pickup) | BUYER | DDXxM8x1aILmhahRrKxY-38 |
| DFD-L2-04-F006 | BUYER | Place Order Request | 4.4 Validate and Place Order | DDXxM8x1aILmhahRrKxY-40 |
| DFD-L2-04-F007 | 4.4 Validate and Place Order | Placement Error (cart kept) | BUYER | DDXxM8x1aILmhahRrKxY-42 |
| DFD-L2-04-F008 | 4.5 Show Order Confirmation | Order Summary | BUYER | DDXxM8x1aILmhahRrKxY-44 |
| DFD-L2-04-F009 | D6 Delivery Addresses | Selected Address | 4.1 Enter Delivery Details | DDXxM8x1aILmhahRrKxY-49 |
| DFD-L2-04-F010 | D7 Cart Items | Selected Cart Items | 4.1 Enter Delivery Details | DDXxM8x1aILmhahRrKxY-54 |
| DFD-L2-04-F011 | D4 Delivery Settings | Delivery Fees and Lead Time | 4.2 Review Order and Fees | DDXxM8x1aILmhahRrKxY-59 |
| DFD-L2-04-F012 | D5 Products | Current Prices | 4.2 Review Order and Fees | DDXxM8x1aILmhahRrKxY-64 |
| DFD-L2-04-F013 | D1 Buyer Accounts | Buyer Profile and Accepted Terms Versions | 4.4 Validate and Place Order | DDXxM8x1aILmhahRrKxY-69 |
| DFD-L2-04-F014 | D5 Products | Current Stock (check only) | 4.4 Validate and Place Order | DDXxM8x1aILmhahRrKxY-74 |
| DFD-L2-04-F015 | 4.4 Validate and Place Order | New Order Snapshots | D8 Orders | DDXxM8x1aILmhahRrKxY-79 |
| DFD-L2-04-F016 | 4.4 Validate and Place Order | Unpaid Cash Amount Due | D9 Payments | DDXxM8x1aILmhahRrKxY-84 |
| DFD-L2-04-F017 | D3 Stores | Current Store Eligibility | 4.4 Validate and Place Order | DDXxM8x1aILmhahRrKxY-89 |
| DFD-L2-04-F018 | PARENT 3.0 Find Products and Manage Cart | Cart Items and Address | 4.1 Enter Delivery Details | DDXxM8x1aILmhahRrKxY-91 |
| DFD-L2-04-F019 | 4.1 Enter Delivery Details | Checkout Lines and Address | 4.2 Review Order and Fees | DDXxM8x1aILmhahRrKxY-93 |
| DFD-L2-04-F020 | 4.2 Review Order and Fees | Checkout Lines, Fulfillment Type and Totals | 4.3 Assign Cash Payment Method | DDXxM8x1aILmhahRrKxY-95 |
| DFD-L2-04-F021 | 4.3 Assign Cash Payment Method | Checkout Details and Assigned Cash Method | 4.4 Validate and Place Order | DDXxM8x1aILmhahRrKxY-97 |
| DFD-L2-04-F022 | 4.4 Validate and Place Order | Placed Orders | 4.5 Show Order Confirmation | DDXxM8x1aILmhahRrKxY-99 |
| DFD-L2-04-F023 | 4.4 Validate and Place Order | New Order | PARENT 5.0 Accept or Decline Order | DDXxM8x1aILmhahRrKxY-101 |

### Source explanation

<!-- Source PDF page 22 -->

### 4.0 Check Out and Place Order

<!-- Source PDF page 23 -->

### Description:

Child Diagram 4.0 presents how Buyers check out selected cart items and place orders in Canvas Release 1. It expands the checkout process into five subprocesses: entering delivery details, reviewing the order and fees, assigning the cash payment method, validating and placing the order, and showing the order confirmation. Canvas creates a separate order for each Supplier after successful validation. Newly placed orders have an order status of Awaiting Acceptance and a payment status of Unpaid. Stock is checked during placement and deducted only when the Supplier accepts the order.

### 4.1 Enter Delivery Details

This subprocess receives the selected cart items and address information from Parent Process 3.0 (Find Products and Manage Cart). Canvas retrieves the selected cart items from D7 (Cart Items) and the selected saved address from D6 (Delivery Addresses). For delivery orders, the Buyer selects or confirms the delivery address. Pickup orders do not require a delivery address.

The recipient’s name and mobile number come from the Buyer’s account information rather than being entered as separate recipient details. These account details are retrieved during final validation in Process 4.4. The checkout lines and applicable address information are passed to Process 4.2 for review.

### 4.2 Review Order and Fees

This subprocess allows the Buyer to review the selected products, quantities, current prices, Supplier subtotals, applicable delivery fees, lead time, and total amount. Canvas retrieves delivery fees and lead time from D4 (Delivery Settings) and current product prices from D5 (Products).

If a product’s price has changed since it was added to the cart, Canvas displays the updated price and requires the Buyer’s acknowledgment before proceeding. For delivery orders, the selected address must be eligible for the Supplier’s delivery service. A missing required delivery fee blocks placement until the issue is corrected or the whole Supplier order is switched to an eligible pickup option. The checkout lines, fulfillment type and calculated totals are then passed to Process 4.3.

### 4.3 Assign Cash Payment Method

This subprocess automatically assigns the payment method according to the fulfillment type. Delivery orders are assigned Cash on Delivery, while pickup orders are assigned Cash on Pickup. The assigned method is displayed to the Buyer and passed, together with the checkout details, to Process 4.4.

Canvas Release 1 supports cash payments only, so the Buyer does not select a separate payment provider. Assigning the payment method does not record a payment or mark the order as Paid. Cash collection takes place later during delivery or pickup.

### 4.4 Validate and Place Order

This subprocess performs the final checks when the Buyer selects Place Order. Canvas retrieves the Buyer’s profile and accepted Terms versions from D1 (Buyer Accounts), reads the current Store eligibility from D3 (Stores), and checks current stock in D5 (Products). D1 represents the Buyer’s account information and associated acceptance records at the logical DFD level.

Canvas validates the selected products, quantities, store eligibility, fulfillment settings, required fees, and assigned cash payment method. It also checks that the Buyer has accepted the current required Terms and Privacy Notice versions. The server recalculates the amounts before saving the orders.

<!-- Source PDF page 24 -->

After successful validation, Canvas creates one order per Supplier and saves the order details and snapshots in D8 (Orders). These snapshots preserve the agreed information at placement, including item prices, quantities, fees, and applicable fulfillment details. Canvas also creates the corresponding payment record in D9 (Payments), containing the amount due and an Unpaid payment status. Each order begins with the status Awaiting Acceptance.

Placement does not deduct stock. Stock is rechecked and deducted when the Supplier accepts the order in Parent Process 5.0. Repeated submissions of the same placement request return the existing result instead of creating duplicate orders. If validation or initial creation fails, Canvas displays an error, preserves the cart and delivery information, and does not show a successful confirmation. Successfully created orders are passed to Process 4.5 and made available to Parent Process 5.0 (Accept or Decline Order).

### 4.5 Show Order Confirmation

This subprocess displays the order summary after Canvas successfully saves the orders. The confirmation includes the Supplier order numbers, purchased items, quantities, applicable fees, fulfillment details, assigned cash payment method, order status, payment status, and total amount due.

The confirmation uses the successfully saved server result. If the Buyer repeats the same placement request, Canvas shows the existing order result. The displayed summary confirms that the orders were placed and are awaiting Supplier acceptance; it does not serve as proof that cash has been collected.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| DDXxM8x1aILmhahRrKxY-1 | Child Diagram 4.0 — Check Out and Place Order |
| DDXxM8x1aILmhahRrKxY-3 | BUYER |
| DDXxM8x1aILmhahRrKxY-5 | PARENT 3.0 |
| DDXxM8x1aILmhahRrKxY-6 | Find Products and Manage Cart |
| DDXxM8x1aILmhahRrKxY-8 | PARENT 5.0 |
| DDXxM8x1aILmhahRrKxY-9 | Accept or Decline Order |
| DDXxM8x1aILmhahRrKxY-12 | 4.1 |
| DDXxM8x1aILmhahRrKxY-13 | Enter Delivery Details |
| DDXxM8x1aILmhahRrKxY-16 | 4.2 |
| DDXxM8x1aILmhahRrKxY-17 | Review Order and Fees |
| DDXxM8x1aILmhahRrKxY-20 | 4.3 |
| DDXxM8x1aILmhahRrKxY-21 | Assign Cash Payment Method |
| DDXxM8x1aILmhahRrKxY-24 | 4.4 |
| DDXxM8x1aILmhahRrKxY-25 | Validate and Place Order |
| DDXxM8x1aILmhahRrKxY-28 | 4.5 |
| DDXxM8x1aILmhahRrKxY-29 | Show Order Confirmation |
| DDXxM8x1aILmhahRrKxY-31 | Checkout Delivery Address |
| DDXxM8x1aILmhahRrKxY-33 | Recipient Contact and Address Check |
| DDXxM8x1aILmhahRrKxY-35 | Price-Change Acknowledgment |
| DDXxM8x1aILmhahRrKxY-37 | Items, Subtotals, Fees, Lead Time and Total |
| DDXxM8x1aILmhahRrKxY-39 | Assigned Cash Method (Cash on Delivery or Cash on Pickup) |
| DDXxM8x1aILmhahRrKxY-41 | Place Order Request |
| DDXxM8x1aILmhahRrKxY-43 | Placement Error (cart kept) |
| DDXxM8x1aILmhahRrKxY-45 | Order Summary |
| DDXxM8x1aILmhahRrKxY-47 | D6 |
| DDXxM8x1aILmhahRrKxY-48 | Delivery Addresses |
| DDXxM8x1aILmhahRrKxY-50 | Selected Address |
| DDXxM8x1aILmhahRrKxY-52 | D7 |
| DDXxM8x1aILmhahRrKxY-53 | Cart Items |
| DDXxM8x1aILmhahRrKxY-55 | Selected Cart Items |
| DDXxM8x1aILmhahRrKxY-57 | D4 |
| DDXxM8x1aILmhahRrKxY-58 | Delivery Settings |
| DDXxM8x1aILmhahRrKxY-60 | Delivery Fees and Lead Time |
| DDXxM8x1aILmhahRrKxY-62 | D5 |
| DDXxM8x1aILmhahRrKxY-63 | Products |
| DDXxM8x1aILmhahRrKxY-65 | Current Prices |
| DDXxM8x1aILmhahRrKxY-67 | D1 |
| DDXxM8x1aILmhahRrKxY-68 | Buyer Accounts |
| DDXxM8x1aILmhahRrKxY-72 | D5 |
| DDXxM8x1aILmhahRrKxY-73 | Products |
| DDXxM8x1aILmhahRrKxY-75 | Current Stock (check only) |
| DDXxM8x1aILmhahRrKxY-77 | D8 |
| DDXxM8x1aILmhahRrKxY-78 | Orders |
| DDXxM8x1aILmhahRrKxY-80 | New Order Snapshots |
| DDXxM8x1aILmhahRrKxY-82 | D9 |
| DDXxM8x1aILmhahRrKxY-83 | Payments |
| DDXxM8x1aILmhahRrKxY-85 | Unpaid Cash Amount Due |
| DDXxM8x1aILmhahRrKxY-87 | D3 |
| DDXxM8x1aILmhahRrKxY-88 | Stores |
| DDXxM8x1aILmhahRrKxY-90 | Current Store Eligibility |
| DDXxM8x1aILmhahRrKxY-92 | Cart Items and Address |
| DDXxM8x1aILmhahRrKxY-94 | Checkout Lines and Address |
| DDXxM8x1aILmhahRrKxY-96 | Checkout Lines, Fulfillment Type and Totals |
| DDXxM8x1aILmhahRrKxY-98 | Checkout Details and Assigned Cash Method |
| DDXxM8x1aILmhahRrKxY-100 | Placed Orders |
| DDXxM8x1aILmhahRrKxY-102 | New Order |
| DDXxM8x1aILmhahRrKxY-103 | Blue arrows: flows between subprocesses or to other Parent processes. Placement does not deduct stock; 5.0 deducts it on acceptance. Cash only: no payment-method choice. |
| DDXxM8x1aILmhahRrKxY-104 | Sources: BS v5 4.1.1 to 4.1.7; HTA B9; SRS v7.10 FR-SC-B-017, 018, 019, 021 (FRS-B-060 to 074, 077, 078); BRPM BR-020, BR-023, BR-037, BR-038, BR-045, BR-056; Use Case v3. |
| DDXxM8x1aILmhahRrKxY-107 | Buyer Profile and Accepted Terms Versions |

## Level 2 Child Diagram 5.0

**draw.io page:** Child Diagram 5.0. **PDF explanation:** pages 25–27.

![DFD-L2-05 — Child Diagram 5.0](assets/DFD-L2-05_child-diagram-5-0.png)

[Open PNG](assets/DFD-L2-05_child-diagram-5-0.png) · [Open scalable SVG](assets/DFD-L2-05_child-diagram-5-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 5.0. **Image ID:** DFD-L2-05.

### Image DFD-L2-05 relationship map

**Diagram:** Child Diagram 5.0. **Image file:** `assets/DFD-L2-05_child-diagram-5-0.png`. **PDF image page:** 25. **draw.io page ID:** `Vu4bd_a187ITZcNAC4Ts`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-05-F001 | SUPPLIER | Status Tab and Order Selection | 5.1 View New Orders | Us9u8EmnGK-w74ltDgZw-26 |
| DFD-L2-05-F002 | 5.1 View New Orders | Own New Order Details | SUPPLIER | Us9u8EmnGK-w74ltDgZw-27 |
| DFD-L2-05-F003 | SUPPLIER | Accept Decision | 5.2 Accept Order and Deduct Stock | Us9u8EmnGK-w74ltDgZw-30 |
| DFD-L2-05-F004 | 5.2 Accept Order and Deduct Stock | Acceptance Result | SUPPLIER | Us9u8EmnGK-w74ltDgZw-31 |
| DFD-L2-05-F005 | SUPPLIER | Decline Reason and Short-Stock Lines | 5.3 Decline Order with Reason | Us9u8EmnGK-w74ltDgZw-34 |
| DFD-L2-05-F006 | 5.3 Decline Order with Reason | Decline Result | SUPPLIER | Us9u8EmnGK-w74ltDgZw-35 |
| DFD-L2-05-F007 | D8 Orders | Awaiting Acceptance Orders | 5.1 View New Orders | Us9u8EmnGK-w74ltDgZw-41 |
| DFD-L2-05-F008 | 5.2 Accept Order and Deduct Stock | Stock Deduction | D5 Products | Us9u8EmnGK-w74ltDgZw-46 |
| DFD-L2-05-F009 | D5 Products | Current Stock | 5.2 Accept Order and Deduct Stock | Us9u8EmnGK-w74ltDgZw-48 |
| DFD-L2-05-F010 | 5.2 Accept Order and Deduct Stock | Accepted Order | D8 Orders | Us9u8EmnGK-w74ltDgZw-53 |
| DFD-L2-05-F011 | 5.3 Decline Order with Reason | Corrected Stock for Short Lines | D5 Products | Us9u8EmnGK-w74ltDgZw-58 |
| DFD-L2-05-F012 | 5.3 Decline Order with Reason | Declined Order and Reason | D8 Orders | Us9u8EmnGK-w74ltDgZw-63 |
| DFD-L2-05-F013 | 5.4 Cancel Unanswered Orders (24 hours) | Cancelled Order (No response) | D8 Orders | Us9u8EmnGK-w74ltDgZw-68 |
| DFD-L2-05-F014 | D8 Orders | Awaiting Acceptance Orders Past 24 Hours | 5.4 Cancel Unanswered Orders (24 hours) | Us9u8EmnGK-w74ltDgZw-70 |
| DFD-L2-05-F015 | PARENT 4.0 Check Out and Place Order | New Order | 5.1 View New Orders | Us9u8EmnGK-w74ltDgZw-72 |
| DFD-L2-05-F016 | 5.1 View New Orders | Selected Order | 5.2 Accept Order and Deduct Stock | Us9u8EmnGK-w74ltDgZw-74 |
| DFD-L2-05-F017 | 5.1 View New Orders | Selected Order | 5.3 Decline Order with Reason | Us9u8EmnGK-w74ltDgZw-76 |
| DFD-L2-05-F018 | 5.2 Accept Order and Deduct Stock | Short Stock: Out of Stock Decline Required | 5.3 Decline Order with Reason | Us9u8EmnGK-w74ltDgZw-78 |
| DFD-L2-05-F019 | 5.2 Accept Order and Deduct Stock | Accepted Order | PARENT 6.0 Prepare Orders for Delivery or Pickup | Us9u8EmnGK-w74ltDgZw-80 |

### Source explanation

<!-- Source PDF page 25 -->

### 5.0 Accept or Decline Order

### Description:

Child Diagram 5.0 presents how Suppliers review and respond to newly placed orders in Canvas Release 1. It expands the process into four subprocesses: viewing new orders, accepting an order and deducting stock, declining an order with a reason, and automatically cancelling unanswered orders after 24 hours. Suppliers can access only their own orders and must accept or decline the whole order. Successfully accepted orders are passed to Parent Process 6.0 for preparation and fulfillment.

<!-- Source PDF page 26 -->

### 5.1 View New Orders

This subprocess receives new order information from Parent Process 4.0 (Check Out and Place Order). When the Supplier opens the relevant status tab or selects an order, Canvas retrieves orders with the status Awaiting Acceptance from D8 (Orders).

Canvas displays only orders belonging to the signed-in Supplier. The Supplier reviews the selected order’s items, quantities, fulfillment details, and amount due before deciding whether to accept or decline it. Newly placed cash orders remain Unpaid while awaiting the Supplier’s decision.

The selected order is passed to Process 5.2 for acceptance or Process 5.3 for decline. Viewing an order does not change its status or deduct stock.

### 5.2 Accept Order and Deduct Stock

This subprocess handles the Supplier’s decision to accept the selected order. Canvas rechecks current stock in D5 (Products) to confirm that every ordered item has sufficient quantity.

If all items have sufficient stock and the order is still eligible for acceptance, Canvas deducts the required quantities from D5 and saves the Accepted order in D8 (Orders). These changes succeed together, so the system cannot accept the order while deducting stock for only some items. Repeating the same acceptance action does not deduct stock again.

Canvas displays the acceptance result to the Supplier and passes the accepted order to Parent Process 6.0 (Prepare Orders for Delivery or Pickup). Acceptance does not mark the payment as Paid.

If any item has insufficient stock, Canvas prevents acceptance and makes no acceptance-related stock deduction. The order is directed to Process 5.3, where an Out of stock decline and the affected item details must be recorded.

### 5.3 Decline Order with Reason

This subprocess allows the Supplier to decline the selected order before acceptance. The Supplier provides a decline reason and confirms the decision. If Other is selected, an explanation is required.

For an Out of stock decline, the Supplier identifies the items with insufficient stock and enters the actual available quantity for each affected item. Each corrected quantity must be lower than the quantity ordered. Canvas saves these stock corrections in D5 (Products) together with the whole-order decline and reason in D8 (Orders).

Canvas displays the decline result to the Supplier. The entire order is declined, even when only some items are short. The stock corrections represent updated inventory information rather than a deduction for fulfilling the order. No stock restoration is needed because the order was never accepted.

### 5.4 Cancel Unanswered Orders (24 Hours)

This subprocess automatically handles orders that remain Awaiting Acceptance without a Supplier response for 24 hours after placement. Canvas checks the relevant orders in D8 (Orders) and cancels those whose response deadline has expired.

The cancelled status, No response reason, and cancellation timestamp are saved in D8. This action does not require the Supplier to submit a decline decision.

<!-- Source PDF page 27 -->

No stock is restored because awaiting-acceptance orders have not had stock deducted. Cancelled orders do not proceed to preparation. Only successfully accepted orders are passed to Parent Process 6.0.

### 6.0 Prepare Orders for Delivery or Pickup

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| Us9u8EmnGK-w74ltDgZw-1 | Child Diagram 5.0 — Accept or Decline Order |
| Us9u8EmnGK-w74ltDgZw-3 | SUPPLIER |
| Us9u8EmnGK-w74ltDgZw-5 | PARENT 4.0 |
| Us9u8EmnGK-w74ltDgZw-6 | Check Out and Place Order |
| Us9u8EmnGK-w74ltDgZw-8 | PARENT 6.0 |
| Us9u8EmnGK-w74ltDgZw-9 | Prepare Orders for Delivery or Pickup |
| Us9u8EmnGK-w74ltDgZw-12 | 5.1 |
| Us9u8EmnGK-w74ltDgZw-13 | View New Orders |
| Us9u8EmnGK-w74ltDgZw-16 | 5.2 |
| Us9u8EmnGK-w74ltDgZw-17 | Accept Order and Deduct Stock |
| Us9u8EmnGK-w74ltDgZw-20 | 5.3 |
| Us9u8EmnGK-w74ltDgZw-21 | Decline Order with Reason |
| Us9u8EmnGK-w74ltDgZw-24 | 5.4 |
| Us9u8EmnGK-w74ltDgZw-25 | Cancel Unanswered Orders (24 hours) |
| Us9u8EmnGK-w74ltDgZw-28 | Status Tab and Order Selection |
| Us9u8EmnGK-w74ltDgZw-29 | Own New Order Details |
| Us9u8EmnGK-w74ltDgZw-32 | Accept Decision |
| Us9u8EmnGK-w74ltDgZw-33 | Acceptance Result |
| Us9u8EmnGK-w74ltDgZw-36 | Decline Reason and Short-Stock Lines |
| Us9u8EmnGK-w74ltDgZw-37 | Decline Result |
| Us9u8EmnGK-w74ltDgZw-39 | D8 |
| Us9u8EmnGK-w74ltDgZw-40 | Orders |
| Us9u8EmnGK-w74ltDgZw-44 | D5 |
| Us9u8EmnGK-w74ltDgZw-45 | Products |
| Us9u8EmnGK-w74ltDgZw-47 | Stock Deduction |
| Us9u8EmnGK-w74ltDgZw-49 | Current Stock |
| Us9u8EmnGK-w74ltDgZw-51 | D8 |
| Us9u8EmnGK-w74ltDgZw-52 | Orders |
| Us9u8EmnGK-w74ltDgZw-54 | Accepted Order |
| Us9u8EmnGK-w74ltDgZw-56 | D5 |
| Us9u8EmnGK-w74ltDgZw-57 | Products |
| Us9u8EmnGK-w74ltDgZw-59 | Corrected Stock for Short Lines |
| Us9u8EmnGK-w74ltDgZw-61 | D8 |
| Us9u8EmnGK-w74ltDgZw-62 | Orders |
| Us9u8EmnGK-w74ltDgZw-64 | Declined Order and Reason |
| Us9u8EmnGK-w74ltDgZw-66 | D8 |
| Us9u8EmnGK-w74ltDgZw-67 | Orders |
| Us9u8EmnGK-w74ltDgZw-69 | Cancelled Order (No response) |
| Us9u8EmnGK-w74ltDgZw-73 | New Order |
| Us9u8EmnGK-w74ltDgZw-75 | Selected Order |
| Us9u8EmnGK-w74ltDgZw-77 | Selected Order |
| Us9u8EmnGK-w74ltDgZw-79 | Short Stock: Out of Stock Decline Required |
| Us9u8EmnGK-w74ltDgZw-81 | Accepted Order |
| Us9u8EmnGK-w74ltDgZw-82 | Blue arrows: flows between subprocesses or to other Parent processes. Whole order only: no partial acceptance. Stock is deducted only on acceptance, all lines or none. |
| Us9u8EmnGK-w74ltDgZw-83 | Sources: BS v5 5.1, 5.2 (p.17-18); HTA S8; SRS v7.10 FR-SC-S-018, 019 (FRS-S-061, 067 to 073); BRPM BR-019, BR-041 to 044 (Rules 5.1.3, 5.1.4); Use Case v3. |
| Us9u8EmnGK-w74ltDgZw-84 | Awaiting Acceptance Orders Past 24 Hours |
| Us9u8EmnGK-w74ltDgZw-85 | Awaiting Acceptance Orders |

## Level 2 Child Diagram 6.0

**draw.io page:** Child Diagram 6.0. **PDF explanation:** pages 28–30.

![DFD-L2-06 — Child Diagram 6.0](assets/DFD-L2-06_child-diagram-6-0.png)

[Open PNG](assets/DFD-L2-06_child-diagram-6-0.png) · [Open scalable SVG](assets/DFD-L2-06_child-diagram-6-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 6.0. **Image ID:** DFD-L2-06.

### Image DFD-L2-06 relationship map

**Diagram:** Child Diagram 6.0. **Image file:** `assets/DFD-L2-06_child-diagram-6-0.png`. **PDF image page:** 27. **draw.io page ID:** `HLGP-7KXQV08A_P9zVoj`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-06-F001 | SUPPLIER | Order Selection and Ready Update | 6.1 Prepare Order and Mark Ready | tVyCEeGBDVWtoddgszJe-34 |
| DFD-L2-06-F002 | 6.1 Prepare Order and Mark Ready | Own Order and Ready-by Deadline | SUPPLIER | tVyCEeGBDVWtoddgszJe-36 |
| DFD-L2-06-F003 | SUPPLIER | Out for Delivery Update | 6.2 Mark Out for Delivery | tVyCEeGBDVWtoddgszJe-38 |
| DFD-L2-06-F004 | SUPPLIER | Delivered or Handed-over Confirmation | 6.3 Record Delivery or Pickup Hand-over | tVyCEeGBDVWtoddgszJe-40 |
| DFD-L2-06-F005 | SUPPLIER | Cash Received and Change Given | 6.4 Record Cash Collection | tVyCEeGBDVWtoddgszJe-42 |
| DFD-L2-06-F006 | 6.4 Record Cash Collection | Own Payment and Cash Records | SUPPLIER | tVyCEeGBDVWtoddgszJe-44 |
| DFD-L2-06-F007 | SUPPLIER | Failure Reason or Unable to Fulfill, Manual Restock | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | tVyCEeGBDVWtoddgszJe-46 |
| DFD-L2-06-F008 | SUPPLIER | Accept or Reject Answer | 6.6 Answer Cancellation Request | tVyCEeGBDVWtoddgszJe-48 |
| DFD-L2-06-F009 | 6.6 Answer Cancellation Request | Pending Cancellation Request Details | SUPPLIER | tVyCEeGBDVWtoddgszJe-50 |
| DFD-L2-06-F010 | 6.1 Prepare Order and Mark Ready | Ready Status | D8 Orders | tVyCEeGBDVWtoddgszJe-55 |
| DFD-L2-06-F011 | D8 Orders | Accepted Orders and Deadlines | 6.1 Prepare Order and Mark Ready | tVyCEeGBDVWtoddgszJe-57 |
| DFD-L2-06-F012 | D12 Cancellation Requests | Pending Cancellation Status | 6.1 Prepare Order and Mark Ready | tVyCEeGBDVWtoddgszJe-62 |
| DFD-L2-06-F013 | 6.2 Mark Out for Delivery | Out for Delivery Status | D8 Orders | tVyCEeGBDVWtoddgszJe-67 |
| DFD-L2-06-F014 | 6.3 Record Delivery or Pickup Hand-over | Successful Hand-over (only after Paid Result) | D8 Orders | tVyCEeGBDVWtoddgszJe-72 |
| DFD-L2-06-F015 | 6.4 Record Cash Collection | Paid Status (full payment only) | D9 Payments | tVyCEeGBDVWtoddgszJe-77 |
| DFD-L2-06-F016 | D9 Payments | Amount Due and Payment Status | 6.4 Record Cash Collection | tVyCEeGBDVWtoddgszJe-79 |
| DFD-L2-06-F017 | 6.4 Record Cash Collection | Payment-Short Attempt (no hand-over, no Cash Collection) | D8 Orders | tVyCEeGBDVWtoddgszJe-84 |
| DFD-L2-06-F018 | 6.4 Record Cash Collection | Cash Received and Change Given (full payment only) | D10 Cash Collections | tVyCEeGBDVWtoddgszJe-89 |
| DFD-L2-06-F019 | D10 Cash Collections | Cash Records | 6.4 Record Cash Collection | tVyCEeGBDVWtoddgszJe-91 |
| DFD-L2-06-F020 | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | Failed, Refused, Payment Short or Unable to Fulfill | D8 Orders | tVyCEeGBDVWtoddgszJe-96 |
| DFD-L2-06-F021 | D8 Orders | Current Status and Deadlines | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | tVyCEeGBDVWtoddgszJe-98 |
| DFD-L2-06-F022 | D12 Cancellation Requests | Pending Cancellation Status | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | tVyCEeGBDVWtoddgszJe-103 |
| DFD-L2-06-F023 | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | Manual Restock | D5 Products | tVyCEeGBDVWtoddgszJe-108 |
| DFD-L2-06-F024 | 6.6 Answer Cancellation Request | Cancellation Request Answer | D12 Cancellation Requests | tVyCEeGBDVWtoddgszJe-113 |
| DFD-L2-06-F025 | D12 Cancellation Requests | Pending Cancellation Requests | 6.6 Answer Cancellation Request | tVyCEeGBDVWtoddgszJe-115 |
| DFD-L2-06-F026 | 6.6 Answer Cancellation Request | Cancelled Order | D8 Orders | tVyCEeGBDVWtoddgszJe-120 |
| DFD-L2-06-F027 | 6.6 Answer Cancellation Request | Restored Stock | D5 Products | tVyCEeGBDVWtoddgszJe-125 |
| DFD-L2-06-F028 | PARENT 5.0 Accept or Decline Order | Accepted Order | 6.1 Prepare Order and Mark Ready | tVyCEeGBDVWtoddgszJe-127 |
| DFD-L2-06-F029 | 6.1 Prepare Order and Mark Ready | Ready Delivery Order | 6.2 Mark Out for Delivery | tVyCEeGBDVWtoddgszJe-129 |
| DFD-L2-06-F030 | 6.1 Prepare Order and Mark Ready | Ready Pickup Order | 6.3 Record Delivery or Pickup Hand-over | tVyCEeGBDVWtoddgszJe-131 |
| DFD-L2-06-F031 | 6.2 Mark Out for Delivery | Order Out for Delivery | 6.3 Record Delivery or Pickup Hand-over | tVyCEeGBDVWtoddgszJe-133 |
| DFD-L2-06-F032 | 6.2 Mark Out for Delivery | Failed Attempt | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | tVyCEeGBDVWtoddgszJe-135 |
| DFD-L2-06-F033 | 6.3 Record Delivery or Pickup Hand-over | Order and Amount Due for Cash Collection | 6.4 Record Cash Collection | tVyCEeGBDVWtoddgszJe-137 |
| DFD-L2-06-F034 | 6.4 Record Cash Collection | Validated Full Cash Payment / Paid Result | 6.3 Record Delivery or Pickup Hand-over | tVyCEeGBDVWtoddgszJe-139 |
| DFD-L2-06-F035 | 6.4 Record Cash Collection | Payment Short on Delivery (failed-delivery rules) | 6.5 Record Failed Delivery, Refusal or Unable to Fulfill | tVyCEeGBDVWtoddgszJe-141 |
| DFD-L2-06-F036 | 6.3 Record Delivery or Pickup Hand-over | Delivered / Picked-up Order (hand-over recorded) | PARENT 7.0 Track Orders and Confirm Receipt | tVyCEeGBDVWtoddgszJe-143 |

### Source explanation

<!-- Source PDF page 28 -->

### Description:

Child Diagram 6.0 presents how Suppliers prepare accepted orders, manage delivery or pickup, record cash collection, handle fulfillment problems, and answer cancellation requests. It expands the process into six subprocesses. Canvas records a successful handover only after validating full cash payment. Successfully delivered or picked-up orders are then passed to Parent Process 7.0 for Buyer receipt confirmation and order tracking.

### 6.1 Prepare Order and Mark Ready

This subprocess receives accepted orders from Parent Process 5.0 (Accept or Decline Order). Canvas retrieves the accepted order information and applicable deadlines from D8 (Orders). The Supplier selects an order, prepares its items, and marks it ready when preparation is complete.

The ready-by deadline is calculated using the acceptance time, the Supplier’s lead time, and the additional 24-hour allowance. Preparation may be tracked internally while the visible order status remains Accepted. Once the Supplier marks the order ready, Canvas saves the appropriate ready status in D8.

A ready delivery order proceeds to Process 6.2. A ready pickup order proceeds to Process 6.3 when the Buyer arrives for collection. A pending cancellation request pauses the preparation deadline and blocks marking the order ready until the request is resolved. If the ready-by deadline passes before the order is marked ready, Canvas cancels the order automatically, records one Supplier failure and offers manual restock (Process 6.5).

### 6.2 Mark Out for Delivery

This subprocess allows the Supplier to mark a ready delivery order as Out for Delivery when the goods leave the store. Canvas saves the updated status in D8 (Orders).

The Supplier must record a delivery outcome within the applicable delivery period. The initial delivery window is 72 hours from Ready for Delivery. Marking the order Out for Delivery does not restart that period. If no delivery, refusal or failed attempt is recorded within 72 hours of Ready for Delivery, Canvas cancels the order automatically and counts it as a Supplier failure (Process 6.5).

The order proceeds to Process 6.3 for successful delivery and handover, or Process 6.5 when a delivery attempt fails or the Buyer refuses the goods. Pickup orders bypass this subprocess.

### 6.3 Record Delivery or Pickup Hand-over

This subprocess handles the Supplier’s confirmation that a delivery or pickup is ready to be recorded as successfully handed over. Delivery orders arrive from Process 6.2, while pickup orders arrive from Process 6.1.

Before saving a successful handover, Canvas passes the order and amount due to Process 6.4 for cash collection validation. Process 6.3 records the handover only after Process 6.4 returns a validated full- payment result. A Supplier confirmation alone is insufficient to complete this action.

After full payment is validated, Canvas saves the handover and server timestamp in D8 (Orders) and moves the order to Awaiting Buyer Confirmation. The delivered or picked-up order is then passed to Parent Process 7.0 (Track Orders and Confirm Receipt). Handover does not immediately mark the order Completed because Buyer confirmation or the applicable automatic completion rule follows.

<!-- Source PDF page 29 -->

Pickup orders have a collection window of 168 hours from Ready for Pickup. An uncollected order is cancelled when this window expires, with manual restocking available under the applicable rules.

### 6.4 Record Cash Collection

This subprocess records and validates the cash received and change given for a Supplier order. Canvas retrieves the amount due and current payment status from D9 (Payments), together with existing cash records from D10 (Cash Collections).

The Supplier enters the cash received and change given. Canvas calculates the retained amount by subtracting the change from the cash received. This amount must equal the exact order amount due before Canvas marks the payment Paid.

For a valid full payment, Canvas saves the cash collection details in D10, updates the payment status in D9, and returns the validated Paid result to Process 6.3. Repeating the same collection request must not create duplicate collection records or repeat its payment effects.

If the Buyer cannot pay in full, Canvas prevents handover and records a payment-short attempt in D8 (Orders). The payment remains Unpaid, and no successful cash collection is saved in D10. Payment shortage is not treated as a Supplier failure. For delivery orders, the shortage is also passed to Process 6.5 for handling under the failed-delivery rules.

### 6.5 Record Failed Delivery, Refusal or Unable to Fulfill

This subprocess records unsuccessful fulfillment outcomes. Canvas reads the order’s current status and deadlines from D8 (Orders). The Supplier provides the applicable reason, and Canvas saves the outcome in D8. The same read supports the automatic cancellations: a missed ready-by deadline, no delivery outcome within 72 hours of Ready for Delivery, a missed retry deadline, and a pickup order not collected within 168 hours of Ready for Pickup. It also receives delivery payment-short information from Process 6.4.

For a failed delivery attempt, Canvas records the server timestamp and the applicable Buyer-side or Supplier-side reason. After the first failure, the order remains Out for Delivery and is allowed one additional attempt within 72 hours of the recorded failure. A second failure or an expired retry deadline cancels the order.

Buyer refusal cancels the order without attributing a Supplier failure. Delivery payment shortage is recorded without a Supplier failure and follows the applicable failed-delivery handling. If the Supplier cannot fulfill an order, a reason is required and the affected order is cancelled. Unable to Fulfill is unavailable while a cancellation request is pending.

Where the cancellation rules allow manual restocking, the Supplier can restore the applicable previously deducted quantities through D5 (Products). Recording a failure alone does not automatically restore stock.

### 6.6 Answer Cancellation Request

This subprocess allows the Supplier to accept or reject an eligible Buyer cancellation request submitted after order acceptance and before the order becomes Ready. Canvas retrieves pending requests from D12 (Cancellation Requests) and displays their details to the Supplier.

<!-- Source PDF page 30 -->

The Supplier’s answer is saved in D12. If the Supplier accepts the request, Canvas cancels the affected order in D8 (Orders) and restores its previously deducted stock in D5 (Products). Restoration occurs only once.

If the Supplier rejects the request, the order remains active and preparation can continue with the applicable preparation clock resumed. The order remains blocked from being marked Ready, dispatched, or cancelled as Unable to Fulfill while the request is pending.

If the Supplier does not respond within 24 hours, Canvas treats the request as accepted, cancels the affected order, and restores the deducted stock once. This automatic acceptance does not count as a Supplier failure.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| tVyCEeGBDVWtoddgszJe-1 | Child Diagram 6.0 — Prepare Orders for Delivery or Pickup |
| tVyCEeGBDVWtoddgszJe-3 | SUPPLIER |
| tVyCEeGBDVWtoddgszJe-5 | PARENT 5.0 |
| tVyCEeGBDVWtoddgszJe-6 | Accept or Decline Order |
| tVyCEeGBDVWtoddgszJe-8 | PARENT 7.0 |
| tVyCEeGBDVWtoddgszJe-9 | Track Orders and Confirm Receipt |
| tVyCEeGBDVWtoddgszJe-12 | 6.1 |
| tVyCEeGBDVWtoddgszJe-13 | Prepare Order and Mark Ready |
| tVyCEeGBDVWtoddgszJe-16 | 6.2 |
| tVyCEeGBDVWtoddgszJe-17 | Mark Out for Delivery |
| tVyCEeGBDVWtoddgszJe-20 | 6.3 |
| tVyCEeGBDVWtoddgszJe-21 | Record Delivery or Pickup Hand-over |
| tVyCEeGBDVWtoddgszJe-24 | 6.4 |
| tVyCEeGBDVWtoddgszJe-25 | Record Cash Collection |
| tVyCEeGBDVWtoddgszJe-28 | 6.5 |
| tVyCEeGBDVWtoddgszJe-29 | Record Failed Delivery, Refusal or Unable to Fulfill |
| tVyCEeGBDVWtoddgszJe-32 | 6.6 |
| tVyCEeGBDVWtoddgszJe-33 | Answer Cancellation Request |
| tVyCEeGBDVWtoddgszJe-35 | Order Selection and Ready Update |
| tVyCEeGBDVWtoddgszJe-37 | Own Order and Ready-by Deadline |
| tVyCEeGBDVWtoddgszJe-39 | Out for Delivery Update |
| tVyCEeGBDVWtoddgszJe-41 | Delivered or Handed-over Confirmation |
| tVyCEeGBDVWtoddgszJe-43 | Cash Received and Change Given |
| tVyCEeGBDVWtoddgszJe-45 | Own Payment and Cash Records |
| tVyCEeGBDVWtoddgszJe-47 | Failure Reason or Unable to Fulfill, Manual Restock |
| tVyCEeGBDVWtoddgszJe-49 | Accept or Reject Answer |
| tVyCEeGBDVWtoddgszJe-51 | Pending Cancellation Request Details |
| tVyCEeGBDVWtoddgszJe-53 | D8 |
| tVyCEeGBDVWtoddgszJe-54 | Orders |
| tVyCEeGBDVWtoddgszJe-56 | Ready Status |
| tVyCEeGBDVWtoddgszJe-58 | Accepted Orders and Deadlines |
| tVyCEeGBDVWtoddgszJe-60 | D12 |
| tVyCEeGBDVWtoddgszJe-61 | Cancellation Requests |
| tVyCEeGBDVWtoddgszJe-63 | Pending Cancellation Status |
| tVyCEeGBDVWtoddgszJe-65 | D8 |
| tVyCEeGBDVWtoddgszJe-66 | Orders |
| tVyCEeGBDVWtoddgszJe-68 | Out for Delivery Status |
| tVyCEeGBDVWtoddgszJe-70 | D8 |
| tVyCEeGBDVWtoddgszJe-71 | Orders |
| tVyCEeGBDVWtoddgszJe-73 | Successful Hand-over (only after Paid Result) |
| tVyCEeGBDVWtoddgszJe-75 | D9 |
| tVyCEeGBDVWtoddgszJe-76 | Payments |
| tVyCEeGBDVWtoddgszJe-78 | Paid Status (full payment only) |
| tVyCEeGBDVWtoddgszJe-80 | Amount Due and Payment Status |
| tVyCEeGBDVWtoddgszJe-82 | D8 |
| tVyCEeGBDVWtoddgszJe-83 | Orders |
| tVyCEeGBDVWtoddgszJe-85 | Payment-Short Attempt (no hand-over, no Cash Collection) |
| tVyCEeGBDVWtoddgszJe-87 | D10 |
| tVyCEeGBDVWtoddgszJe-88 | Cash Collections |
| tVyCEeGBDVWtoddgszJe-90 | Cash Received and Change Given (full payment only) |
| tVyCEeGBDVWtoddgszJe-92 | Cash Records |
| tVyCEeGBDVWtoddgszJe-94 | D8 |
| tVyCEeGBDVWtoddgszJe-95 | Orders |
| tVyCEeGBDVWtoddgszJe-97 | Failed, Refused, Payment Short or Unable to Fulfill |
| tVyCEeGBDVWtoddgszJe-99 | Current Status and Deadlines |
| tVyCEeGBDVWtoddgszJe-101 | D12 |
| tVyCEeGBDVWtoddgszJe-102 | Cancellation Requests |
| tVyCEeGBDVWtoddgszJe-104 | Pending Cancellation Status |
| tVyCEeGBDVWtoddgszJe-106 | D5 |
| tVyCEeGBDVWtoddgszJe-107 | Products |
| tVyCEeGBDVWtoddgszJe-109 | Manual Restock |
| tVyCEeGBDVWtoddgszJe-111 | D12 |
| tVyCEeGBDVWtoddgszJe-112 | Cancellation Requests |
| tVyCEeGBDVWtoddgszJe-114 | Cancellation Request Answer |
| tVyCEeGBDVWtoddgszJe-116 | Pending Cancellation Requests |
| tVyCEeGBDVWtoddgszJe-118 | D8 |
| tVyCEeGBDVWtoddgszJe-119 | Orders |
| tVyCEeGBDVWtoddgszJe-121 | Cancelled Order |
| tVyCEeGBDVWtoddgszJe-123 | D5 |
| tVyCEeGBDVWtoddgszJe-124 | Products |
| tVyCEeGBDVWtoddgszJe-126 | Restored Stock |
| tVyCEeGBDVWtoddgszJe-128 | Accepted Order |
| tVyCEeGBDVWtoddgszJe-130 | Ready Delivery Order |
| tVyCEeGBDVWtoddgszJe-132 | Ready Pickup Order |
| tVyCEeGBDVWtoddgszJe-134 | Order Out for Delivery |
| tVyCEeGBDVWtoddgszJe-136 | Failed Attempt |
| tVyCEeGBDVWtoddgszJe-138 | Order and Amount Due for Cash Collection |
| tVyCEeGBDVWtoddgszJe-140 | Validated Full Cash Payment / Paid Result |
| tVyCEeGBDVWtoddgszJe-142 | Payment Short on Delivery (failed-delivery rules) |
| tVyCEeGBDVWtoddgszJe-144 | Delivered / Picked-up Order (hand-over recorded) |
| tVyCEeGBDVWtoddgszJe-145 | Blue arrows: flows between subprocesses or to other Parent processes. Hand-over is saved only after 6.4 returns a full-payment Paid result (FRS-S-107, FRS-S-110). Release 1 is cash only. Preparing is internal to Accepted. |
| tVyCEeGBDVWtoddgszJe-146 | Sources: BS v5 6.1 to 6.3 (p.18-20); HTA S9; SRS v7.10 FR-SC-S-020, 021, 027 to 030 (FRS-S-106 to 110); BRPM BR-019, BR-050, BR-053, BR-062, BR-063; Use Case v3. |

## Level 2 Child Diagram 7.0

**draw.io page:** Child Diagram 7.0. **PDF explanation:** pages 31–34.

![DFD-L2-07 — Child Diagram 7.0](assets/DFD-L2-07_child-diagram-7-0.png)

[Open PNG](assets/DFD-L2-07_child-diagram-7-0.png) · [Open scalable SVG](assets/DFD-L2-07_child-diagram-7-0.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Child Diagram 7.0. **Image ID:** DFD-L2-07.

### Image DFD-L2-07 relationship map

**Diagram:** Child Diagram 7.0. **Image file:** `assets/DFD-L2-07_child-diagram-7-0.png`. **PDF image page:** 31. **draw.io page ID:** `CdSxZvBRnwGLUfaXbzBo`.

Each row records a directed source → destination connection from the drawing. Process and data-store IDs retain their source meanings. Blue connections are data handoffs, not an unconditional execution sequence.

| Flow ID | From | Data or condition shown | To | draw.io connector ID |
| --- | --- | --- | --- | --- |
| DFD-L2-07-F001 | BUYER | Receipt Confirmation | 7.1 Confirm Receipt or Auto-complete | awc9X362Om1rFOXKcV1r-35 |
| DFD-L2-07-F002 | 7.1 Confirm Receipt or Auto-complete | Receipt Result | BUYER | awc9X362Om1rFOXKcV1r-36 |
| DFD-L2-07-F003 | BUYER | Problem Report Details and Report Viewing Requests | 7.2 Report a Problem | awc9X362Om1rFOXKcV1r-39 |
| DFD-L2-07-F004 | 7.2 Report a Problem | Problem Report Details and Status | BUYER | awc9X362Om1rFOXKcV1r-40 |
| DFD-L2-07-F005 | BUYER | Order Status Requests | 7.3 Track Orders and Payment Status | awc9X362Om1rFOXKcV1r-43 |
| DFD-L2-07-F006 | 7.3 Track Orders and Payment Status | Order History, Order and Payment Status | BUYER | awc9X362Om1rFOXKcV1r-44 |
| DFD-L2-07-F007 | BUYER | Cancellation Details | 7.4 Cancel or Ask to Cancel Order | awc9X362Om1rFOXKcV1r-47 |
| DFD-L2-07-F008 | 7.4 Cancel or Ask to Cancel Order | Cancellation Request Status | BUYER | awc9X362Om1rFOXKcV1r-48 |
| DFD-L2-07-F009 | 7.6 Send and View Notifications | Notifications | BUYER | awc9X362Om1rFOXKcV1r-51 |
| DFD-L2-07-F010 | 7.1 Confirm Receipt or Auto-complete | Completed Status | D8 Orders | awc9X362Om1rFOXKcV1r-56 |
| DFD-L2-07-F011 | D8 Orders | Delivered / Awaiting Confirmation Orders | 7.1 Confirm Receipt or Auto-complete | awc9X362Om1rFOXKcV1r-58 |
| DFD-L2-07-F012 | D11 Problem Reports | Eligible Report Details | 7.1 Confirm Receipt or Auto-complete | awc9X362Om1rFOXKcV1r-63 |
| DFD-L2-07-F013 | 7.2 Report a Problem | Submitted Problem Reports | D11 Problem Reports | awc9X362Om1rFOXKcV1r-68 |
| DFD-L2-07-F014 | D11 Problem Reports | Saved Problem Reports | 7.2 Report a Problem | awc9X362Om1rFOXKcV1r-70 |
| DFD-L2-07-F015 | D8 Orders | Delivered Time and Report Windows | 7.2 Report a Problem | awc9X362Om1rFOXKcV1r-75 |
| DFD-L2-07-F016 | D8 Orders | Order History, Status and Deadlines | 7.3 Track Orders and Payment Status | awc9X362Om1rFOXKcV1r-80 |
| DFD-L2-07-F017 | D9 Payments | Payment Status | 7.3 Track Orders and Payment Status | awc9X362Om1rFOXKcV1r-85 |
| DFD-L2-07-F018 | 7.4 Cancel or Ask to Cancel Order | New Cancellation Request | D12 Cancellation Requests | awc9X362Om1rFOXKcV1r-90 |
| DFD-L2-07-F019 | D12 Cancellation Requests | Cancellation Request Status | 7.4 Cancel or Ask to Cancel Order | awc9X362Om1rFOXKcV1r-92 |
| DFD-L2-07-F020 | 7.4 Cancel or Ask to Cancel Order | Pre-acceptance Cancellation | D8 Orders | awc9X362Om1rFOXKcV1r-97 |
| DFD-L2-07-F021 | D8 Orders | Current Order Status and Ownership | 7.4 Cancel or Ask to Cancel Order | awc9X362Om1rFOXKcV1r-99 |
| DFD-L2-07-F022 | D8 Orders | Own Orders | 7.5 View Own Orders and Problem Reports | awc9X362Om1rFOXKcV1r-104 |
| DFD-L2-07-F023 | D11 Problem Reports | Problem Reports on Own Orders | 7.5 View Own Orders and Problem Reports | awc9X362Om1rFOXKcV1r-109 |
| DFD-L2-07-F024 | 7.6 Send and View Notifications | New Notices | D13 Notifications | awc9X362Om1rFOXKcV1r-114 |
| DFD-L2-07-F025 | D13 Notifications | Saved Notices | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-116 |
| DFD-L2-07-F026 | D8 Orders | Order Events and Deadlines | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-121 |
| DFD-L2-07-F027 | D2 Supplier Accounts | Permit Status and Expiry Dates | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-126 |
| DFD-L2-07-F028 | SUPPLIER | Own Order and Report Requests | 7.5 View Own Orders and Problem Reports | awc9X362Om1rFOXKcV1r-128 |
| DFD-L2-07-F029 | 7.5 View Own Orders and Problem Reports | Own Order Details and Problem Reports | SUPPLIER | awc9X362Om1rFOXKcV1r-130 |
| DFD-L2-07-F030 | SUPPLIER | Notification Requests | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-132 |
| DFD-L2-07-F031 | 7.6 Send and View Notifications | Notifications | SUPPLIER | awc9X362Om1rFOXKcV1r-134 |
| DFD-L2-07-F032 | PARENT 6.0 Prepare Orders for Delivery or Pickup | Delivered / Picked-up Order | 7.1 Confirm Receipt or Auto-complete | awc9X362Om1rFOXKcV1r-136 |
| DFD-L2-07-F033 | 7.1 Confirm Receipt or Auto-complete | Delivered or Completed Order | 7.2 Report a Problem | awc9X362Om1rFOXKcV1r-138 |
| DFD-L2-07-F034 | 7.1 Confirm Receipt or Auto-complete | Order Completion Events | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-140 |
| DFD-L2-07-F035 | 7.2 Report a Problem | Problem Report Events | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-142 |
| DFD-L2-07-F036 | 7.4 Cancel or Ask to Cancel Order | Cancellation Events | 7.6 Send and View Notifications | awc9X362Om1rFOXKcV1r-144 |

### Source explanation

<!-- Source PDF page 31 -->

### 7.0 Track Orders and Confirm Receipt, Manage Reports and Notifications

Description: Child Diagram 7.0 presents how Buyers confirm receipt, track orders and payment statuses, submit and view problem reports, and cancel or request cancellation of orders. It also shows

<!-- Source PDF page 32 -->

how Suppliers view their own orders and related problem reports, and how both users receive notifications. The process is divided into six subprocesses. Canvas keeps order status, payment status, cancellation request status, and problem report status separate so each record accurately reflects its purpose.

### 7.1 Confirm Receipt or Auto-complete

This subprocess receives delivered or picked-up orders from Parent Process 6.0 (Prepare Orders for Delivery or Pickup). Canvas retrieves orders awaiting Buyer confirmation from D8 (Orders) and checks eligible problem report information from D11 (Problem Reports).

The Buyer can confirm receipt, after which Canvas saves the Completed status in D8 and displays the result. If the Buyer does not confirm and there is no Submitted report affecting completion, Canvas automatically completes the order 72 hours after the recorded delivery or pickup handover.

An eligible Submitted report stops the normal 72-hour automatic completion. The Buyer can still confirm receipt earlier; otherwise, Canvas automatically completes the order 168 hours after the original handover timestamp. This period starts from handover, rather than from report submission.

Automatic completion does not prove that the Buyer physically received the goods. It also does not resolve a problem report. Reports remain Submitted, and a later eligible report does not reopen an already completed order. Completion events are passed to Process 7.6 for notification.

### 7.2 Report a Problem

This subprocess allows Buyers to submit problem reports and view their previously submitted reports. Canvas reads order information and the recorded handover time from D8 (Orders) to determine report eligibility. It saves new reports in D11 (Problem Reports) and retrieves existing reports from the same data store for viewing.

Buyers may report wrong, missing, or damaged items within seven days of delivery or pickup handover, and defective items within 60 days. Item-related reports identify the affected order lines. A Not received report applies to the whole order and is allowed only while the order is Awaiting Buyer Confirmation. Change of mind is not an accepted report reason.

Canvas accepts up to three JPG or PNG photos, each no larger than 5 MB. Wrong, damaged, and defective item reports require a photo or the permitted explanation for being unable to provide one. Photos and text are optional for missing-item and Not received reports.

The Buyer may record Replace or Refund as an optional preferred outcome. This preference does not initiate a refund, replacement, or settlement. Canvas saves the report with Submitted status and displays its details to the Buyer. Report events are passed to Process 7.6 for notification, and the applicable Supplier can view the report through Process 7.5.

### 7.3 Track Orders and Payment Status

This subprocess allows Buyers to view their order history, current order statuses, payment statuses, and applicable deadlines. Canvas retrieves order information from D8 (Orders) and payment information from D9 (Payments).

<!-- Source PDF page 33 -->

Canvas displays only records belonging to the signed-in Buyer. Order information shows the progress of each Supplier order, while payment information separately indicates whether the amount due is Unpaid or Paid.

For example, an order may be Accepted while its payment remains Unpaid because cash collection has not yet occurred. Recording full cash payment does not by itself mean that Buyer receipt confirmation has been completed. This separation helps Buyers understand both fulfillment progress and payment progress.

### 7.4 Cancel or Ask to Cancel Order

This subprocess handles two cancellation situations according to the order’s current stage.

Before Supplier acceptance, the Buyer can cancel the order directly. Canvas saves the cancellation in D8 (Orders). No stock restoration is required because stock has not yet been deducted.

After acceptance but before the order becomes Ready, the Buyer can submit a cancellation request. Canvas saves the request in D12 (Cancellation Requests) and displays its status. Submitting the request does not immediately cancel the order. The Supplier’s response and any resulting cancellation and stock restoration are handled through Process 6.6 (Answer Cancellation Request).

Only one cancellation request is allowed per order. While it is pending, the preparation deadline is paused and the applicable fulfillment actions are blocked. An unanswered request is treated as accepted after 24 hours. Once the order becomes Ready, the Buyer can no longer submit this cancellation request.

Cancellation events are passed to Process 7.6 for notification. Process 7.4 does not restore stock for post- acceptance requests because that action belongs to Process 6.6.

### 7.5 View Own Orders and Problem Reports

This subprocess allows Suppliers to view their own orders and related Buyer problem reports. Canvas retrieves authorized order information from D8 (Orders) and reports concerning those orders from D11 (Problem Reports).

The Supplier can review the affected items, report reason, available photos, optional preferred outcome, and Submitted status. Access is restricted to the Supplier responsible for the order. Report photos remain private and are available only through authorized access.

In Release 1, this subprocess supports viewing reports. It does not allow Suppliers to approve remedies, process refunds, arrange replacements, or mark reports resolved. Reports remain Submitted.

### 7.6 Send and View Notifications

This subprocess creates and displays applicable in-app notifications for Buyers and Suppliers. It receives completion, problem report, and cancellation events from the other subprocesses. It also reads order events and deadlines from D8 (Orders), and permit status and expiry information from D2 (Supplier Accounts).

Canvas saves new notices in D13 (Notifications) and retrieves saved notices for display. Each user receives only notifications relevant to their own authorized records. Notices can inform users about

<!-- Source PDF page 34 -->

order changes, cancellation requests and outcomes, problem reports, applicable deadlines, and Supplier permit expiry.

Selecting a notification opens the related authorized record using its latest information. Required order notifications remain enabled, and repeated processing of the same event must not create duplicate notices. Permit reminders inform the Supplier about expiry; they do not represent Canvas verification of the permit.

### Searchable diagram labels

Each label below is retained from draw.io. Directed relationships are recorded in the image relationship map above. This additional inventory preserves the original labels.

| draw.io cell ID | Source label |
| --- | --- |
| awc9X362Om1rFOXKcV1r-1 | Child Diagram 7.0 — Track Orders and Confirm Receipt, Manage Reports and Notifications |
| awc9X362Om1rFOXKcV1r-3 | BUYER |
| awc9X362Om1rFOXKcV1r-5 | BUYER |
| awc9X362Om1rFOXKcV1r-7 | SUPPLIER |
| awc9X362Om1rFOXKcV1r-9 | PARENT 6.0 |
| awc9X362Om1rFOXKcV1r-10 | Prepare Orders for Delivery or Pickup |
| awc9X362Om1rFOXKcV1r-13 | 7.1 |
| awc9X362Om1rFOXKcV1r-14 | Confirm Receipt or Auto-complete |
| awc9X362Om1rFOXKcV1r-17 | 7.2 |
| awc9X362Om1rFOXKcV1r-18 | Report a Problem |
| awc9X362Om1rFOXKcV1r-21 | 7.3 |
| awc9X362Om1rFOXKcV1r-22 | Track Orders and Payment Status |
| awc9X362Om1rFOXKcV1r-25 | 7.4 |
| awc9X362Om1rFOXKcV1r-26 | Cancel or Ask to Cancel Order |
| awc9X362Om1rFOXKcV1r-29 | 7.5 |
| awc9X362Om1rFOXKcV1r-30 | View Own Orders and Problem Reports |
| awc9X362Om1rFOXKcV1r-33 | 7.6 |
| awc9X362Om1rFOXKcV1r-34 | Send and View Notifications |
| awc9X362Om1rFOXKcV1r-37 | Receipt Confirmation |
| awc9X362Om1rFOXKcV1r-38 | Receipt Result |
| awc9X362Om1rFOXKcV1r-41 | Problem Report Details and Report Viewing Requests |
| awc9X362Om1rFOXKcV1r-42 | Problem Report Details and Status |
| awc9X362Om1rFOXKcV1r-45 | Order Status Requests |
| awc9X362Om1rFOXKcV1r-46 | Order History, Order and Payment Status |
| awc9X362Om1rFOXKcV1r-49 | Cancellation Details |
| awc9X362Om1rFOXKcV1r-50 | Cancellation Request Status |
| awc9X362Om1rFOXKcV1r-52 | Notifications |
| awc9X362Om1rFOXKcV1r-54 | D8 |
| awc9X362Om1rFOXKcV1r-55 | Orders |
| awc9X362Om1rFOXKcV1r-57 | Completed Status |
| awc9X362Om1rFOXKcV1r-59 | Delivered / Awaiting Confirmation Orders |
| awc9X362Om1rFOXKcV1r-61 | D11 |
| awc9X362Om1rFOXKcV1r-62 | Problem Reports |
| awc9X362Om1rFOXKcV1r-64 | Eligible Report Details |
| awc9X362Om1rFOXKcV1r-66 | D11 |
| awc9X362Om1rFOXKcV1r-67 | Problem Reports |
| awc9X362Om1rFOXKcV1r-69 | Submitted Problem Reports |
| awc9X362Om1rFOXKcV1r-71 | Saved Problem Reports |
| awc9X362Om1rFOXKcV1r-73 | D8 |
| awc9X362Om1rFOXKcV1r-74 | Orders |
| awc9X362Om1rFOXKcV1r-76 | Delivered Time and Report Windows |
| awc9X362Om1rFOXKcV1r-78 | D8 |
| awc9X362Om1rFOXKcV1r-79 | Orders |
| awc9X362Om1rFOXKcV1r-81 | Order History, Status and Deadlines |
| awc9X362Om1rFOXKcV1r-83 | D9 |
| awc9X362Om1rFOXKcV1r-84 | Payments |
| awc9X362Om1rFOXKcV1r-86 | Payment Status |
| awc9X362Om1rFOXKcV1r-88 | D12 |
| awc9X362Om1rFOXKcV1r-89 | Cancellation Requests |
| awc9X362Om1rFOXKcV1r-91 | New Cancellation Request |
| awc9X362Om1rFOXKcV1r-93 | Cancellation Request Status |
| awc9X362Om1rFOXKcV1r-95 | D8 |
| awc9X362Om1rFOXKcV1r-96 | Orders |
| awc9X362Om1rFOXKcV1r-98 | Pre-acceptance Cancellation |
| awc9X362Om1rFOXKcV1r-100 | Current Order Status and Ownership |
| awc9X362Om1rFOXKcV1r-102 | D8 |
| awc9X362Om1rFOXKcV1r-103 | Orders |
| awc9X362Om1rFOXKcV1r-105 | Own Orders |
| awc9X362Om1rFOXKcV1r-107 | D11 |
| awc9X362Om1rFOXKcV1r-108 | Problem Reports |
| awc9X362Om1rFOXKcV1r-110 | Problem Reports on Own Orders |
| awc9X362Om1rFOXKcV1r-112 | D13 |
| awc9X362Om1rFOXKcV1r-113 | Notifications |
| awc9X362Om1rFOXKcV1r-115 | New Notices |
| awc9X362Om1rFOXKcV1r-117 | Saved Notices |
| awc9X362Om1rFOXKcV1r-119 | D8 |
| awc9X362Om1rFOXKcV1r-120 | Orders |
| awc9X362Om1rFOXKcV1r-122 | Order Events and Deadlines |
| awc9X362Om1rFOXKcV1r-124 | D2 |
| awc9X362Om1rFOXKcV1r-125 | Supplier Accounts |
| awc9X362Om1rFOXKcV1r-127 | Permit Status and Expiry Dates |
| awc9X362Om1rFOXKcV1r-129 | Own Order and Report Requests |
| awc9X362Om1rFOXKcV1r-131 | Own Order Details and Problem Reports |
| awc9X362Om1rFOXKcV1r-135 | Notifications |
| awc9X362Om1rFOXKcV1r-137 | Delivered / Picked-up Order |
| awc9X362Om1rFOXKcV1r-139 | Delivered or Completed Order |
| awc9X362Om1rFOXKcV1r-141 | Order Completion Events |
| awc9X362Om1rFOXKcV1r-143 | Problem Report Events |
| awc9X362Om1rFOXKcV1r-145 | Cancellation Events |
| awc9X362Om1rFOXKcV1r-146 | Blue arrows: flows between subprocesses or to other Parent processes. Auto-complete 72 hours after Delivered, or 168 hours if a report is open. Report window: 7 days (wrong, missing, damaged), 60 days (defect). |
| awc9X362Om1rFOXKcV1r-147 | Sources: BS v5 7.1 to 7.4, 8.6; HTA B10, B13, B14, S12, S13; SRS v7.10 FR-SC-B-022 to 024, 027, 030, 031, FR-SC-S-021, 034, 035; BRPM BR-050, 052, 087, 088, 096 to 100. |
| awc9X362Om1rFOXKcV1r-148 | Notification Requests |

## Using the DFD for function and database development

Define API inputs, authorization, validations, responses, and errors per subprocess. DFD arrows describe data, not a mandatory execution sequence. Repeated D identifiers reference the same logical store. Keep accepted-order stock changes, related order records, and order-event history consistent in transactions. Use server-owned deadlines and idempotent background processing for automatic outcomes.

The detailed database contains order_event, but the DFD has no separately named event-history store. This document maps it into D8 for planning; confirm that crosswalk before treating the DFD as a complete database-access specification. Internal services, verification infrastructure, transaction boundaries, worker retry behavior, and concrete endpoints require technical specifications beyond these diagrams.

### Example of following a function into its data

Use Parent Process 4.0 to identify the checkout feature, then read subprocess 4.4 for final validation and order placement. The source describes checking current prices, stock and fulfillment eligibility, creating one order per Supplier, and recording Unpaid cash payments. It also states that placement does not deduct stock. Follow Process 5.0 to subprocess 5.2 for acceptance and stock deduction.

Use D8 (Orders), D9 (Payments), and D5 (Products) as the logical-store references. The editorial table crosswalk points to order/order_item, payment, and product; the Data Dictionary gives the fields and constraints, and the ERD gives their relationships. This connects the detailed functional model to database design without equating a logical store with a single physical table.

For implementation, turn these source behaviors into the feature's API contract, validations, authorization checks, transaction rules, and tests. This technical specification work implements the detailed Level 2 model; it does not require another DFD level for this documented scope.
