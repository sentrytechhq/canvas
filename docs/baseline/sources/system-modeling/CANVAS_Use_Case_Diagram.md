# CANVAS Use Case Diagram

Defines the Buyer and Supplier functions and the account-verification and cash-collection relationships shown in the Release 1 model.

**Source baseline:** [System Model v2 PDF](sources/System_Model_v2.16.11.2026.pdf) and `CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio`. This is a structured transcription of the supplied draft, not evidence that its functions or database have been implemented or tested.

The PNG diagrams are extracted unchanged from the PDF and displayed directly below each diagram heading. Each has a linked SVG vector rendition generated from the original draw.io geometry, text and connector styles. SVG text layout can vary slightly; use the PNG or editable draw.io source when comparing exact original appearance. The searchable diagram labels are independently extracted from the corresponding draw.io pages. The original multi-page draw.io file is included at [sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio); use it to edit the original layouts. Keep the `assets` folder beside these Markdown files.

**Companion documents:** [Use cases](CANVAS_Use_Case_Diagram.md), [DFD](CANVAS_DFD.md), [Data dictionary](CANVAS_Data_Dictionary.md), [ERD](CANVAS_ERD.md). All page references are physical PDF page numbers, starting at 1. Editorial guidance below is separate from the source transcription.

**Image identification:** [Diagram Image Index](CANVAS_Diagram_Image_Index.md) identifies all 16 images by stable document-local IDs and links each image to its relationship tables. These IDs are navigation aids, not official SRS or business-rule IDs.

## Functional index for the development team

This is an editorial grouping of source use-case names. It does not introduce new official requirement IDs. Actor access must be enforced on the server in addition to being shown on the interface.

| Actor or supporting behavior | Function group | Source functions |
| --- | --- | --- |
| Buyer and Supplier | Accounts | Register Account; Sign In; Reset Password; Change Password; Edit Profile; Log Out |
| Supplier | Permit uploads | Upload Business Permit |
| Included or conditional verification | Account security | Verify One-Time Code; Edit Profile email-change extension |
| Supplier | Store and catalog | Set Up Store; Set Delivery Settings; Publish or Unpublish Store; List Product; Manage My Products |
| Buyer | Browse and purchase | Browse and Search Product Catalog; Manage Delivery Addresses; Add to Cart and Manage Cart; Check Out and Place Order |
| Buyer | Order follow-up | Track Order and View Order History; Cancel Order Before Acceptance; Request Cancellation After Acceptance; Confirm Receipt; Report a Problem; View My Problem Reports; View Notifications |
| Supplier | Order decisions | View Orders and Order History; Accept Order; Decline Order; Answer Cancellation Request |
| Supplier | Fulfillment | Prepare Order and Mark Ready; Mark Out for Delivery; Record Failed Delivery or Buyer Refusal; Mark Delivered; Record Pickup Hand-over; Cancel Order: Unable to Fulfill |
| Included cash behavior | Successful hand-over | Record Cash Collection is included by Mark Delivered and Record Pickup Hand-over |
| Supplier | Reports and notices | View Problem Report; View Notifications |

## Source diagram

**draw.io page:** Use Case Diagram. **PDF:** page 1.

![UC-01 — Use Case Diagram](assets/UC-01_use-case-diagram.png)

[Open PNG](assets/UC-01_use-case-diagram.png) · [Open scalable SVG](assets/UC-01_use-case-diagram.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** Use Case Diagram. **Image ID:** UC-01.

### Image UC-01 relationship map

**Diagram:** Use Case Diagram. **Image file:** `assets/UC-01_use-case-diagram.png`. **PDF image page:** 1. **draw.io page ID:** `5fSA8Ku-_uy7KbijURMT`.

Association lines identify actor access; they are not directional data flows. Include and extend arrows are written in their drawn direction. The extension applies when the registered email changes.

| Relationship ID | Source or actor | Relationship | Target or function | draw.io connector ID |
| --- | --- | --- | --- | --- |
| UC-01-R001 | Buyer | actor association (undirected) | Register Account | 0qKX1vjIUy1t9g3MoLlV-8 |
| UC-01-R002 | Supplier | actor association (undirected) | Register Account | 0qKX1vjIUy1t9g3MoLlV-9 |
| UC-01-R003 | Buyer | actor association (undirected) | Sign In | 0qKX1vjIUy1t9g3MoLlV-10 |
| UC-01-R004 | Supplier | actor association (undirected) | Sign In | 0qKX1vjIUy1t9g3MoLlV-11 |
| UC-01-R005 | Buyer | actor association (undirected) | Reset Password | 0qKX1vjIUy1t9g3MoLlV-12 |
| UC-01-R006 | Supplier | actor association (undirected) | Reset Password | 0qKX1vjIUy1t9g3MoLlV-13 |
| UC-01-R007 | Buyer | actor association (undirected) | Change Password | 0qKX1vjIUy1t9g3MoLlV-14 |
| UC-01-R008 | Supplier | actor association (undirected) | Change Password | 0qKX1vjIUy1t9g3MoLlV-15 |
| UC-01-R009 | Buyer | actor association (undirected) | Edit Profile | 0qKX1vjIUy1t9g3MoLlV-16 |
| UC-01-R010 | Supplier | actor association (undirected) | Edit Profile | 0qKX1vjIUy1t9g3MoLlV-17 |
| UC-01-R011 | Buyer | actor association (undirected) | Log Out | 0qKX1vjIUy1t9g3MoLlV-18 |
| UC-01-R012 | Supplier | actor association (undirected) | Log Out | 0qKX1vjIUy1t9g3MoLlV-19 |
| UC-01-R013 | Supplier | actor association (undirected) | Upload Business Permit | 0qKX1vjIUy1t9g3MoLlV-20 |
| UC-01-R014 | Supplier | actor association (undirected) | Set Up Store | 0qKX1vjIUy1t9g3MoLlV-21 |
| UC-01-R015 | Supplier | actor association (undirected) | Set Delivery Settings | 0qKX1vjIUy1t9g3MoLlV-22 |
| UC-01-R016 | Supplier | actor association (undirected) | Publish or Unpublish Store | 0qKX1vjIUy1t9g3MoLlV-23 |
| UC-01-R017 | Supplier | actor association (undirected) | List Product | 0qKX1vjIUy1t9g3MoLlV-24 |
| UC-01-R018 | Supplier | actor association (undirected) | Manage My Products | 0qKX1vjIUy1t9g3MoLlV-25 |
| UC-01-R019 | Buyer | actor association (undirected) | Browse and Search Product Catalog | 0qKX1vjIUy1t9g3MoLlV-26 |
| UC-01-R020 | Buyer | actor association (undirected) | Manage Delivery Addresses | 0qKX1vjIUy1t9g3MoLlV-27 |
| UC-01-R021 | Buyer | actor association (undirected) | Add to Cart and Manage Cart | 0qKX1vjIUy1t9g3MoLlV-28 |
| UC-01-R022 | Buyer | actor association (undirected) | Check Out and Place Order | 0qKX1vjIUy1t9g3MoLlV-29 |
| UC-01-R023 | Buyer | actor association (undirected) | Track Order and View Order History | 0qKX1vjIUy1t9g3MoLlV-30 |
| UC-01-R024 | Buyer | actor association (undirected) | Cancel Order Before Acceptance | 0qKX1vjIUy1t9g3MoLlV-31 |
| UC-01-R025 | Buyer | actor association (undirected) | Request Cancellation After Acceptance | 0qKX1vjIUy1t9g3MoLlV-32 |
| UC-01-R026 | Buyer | actor association (undirected) | Confirm Receipt | 0qKX1vjIUy1t9g3MoLlV-33 |
| UC-01-R027 | Buyer | actor association (undirected) | Report a Problem | 0qKX1vjIUy1t9g3MoLlV-34 |
| UC-01-R028 | Buyer | actor association (undirected) | View My Problem Reports | 0qKX1vjIUy1t9g3MoLlV-35 |
| UC-01-R029 | Buyer | actor association (undirected) | View Notifications | 0qKX1vjIUy1t9g3MoLlV-36 |
| UC-01-R030 | Supplier | actor association (undirected) | View Orders and Order History | 0qKX1vjIUy1t9g3MoLlV-37 |
| UC-01-R031 | Supplier | actor association (undirected) | Accept Order | 0qKX1vjIUy1t9g3MoLlV-38 |
| UC-01-R032 | Supplier | actor association (undirected) | Decline Order | 0qKX1vjIUy1t9g3MoLlV-39 |
| UC-01-R033 | Supplier | actor association (undirected) | Prepare Order and Mark Ready | 0qKX1vjIUy1t9g3MoLlV-40 |
| UC-01-R034 | Supplier | actor association (undirected) | Answer Cancellation Request | 0qKX1vjIUy1t9g3MoLlV-41 |
| UC-01-R035 | Supplier | actor association (undirected) | Mark Out for Delivery | 0qKX1vjIUy1t9g3MoLlV-42 |
| UC-01-R036 | Supplier | actor association (undirected) | Record Failed Delivery or Buyer Refusal | 0qKX1vjIUy1t9g3MoLlV-43 |
| UC-01-R037 | Supplier | actor association (undirected) | Mark Delivered | 0qKX1vjIUy1t9g3MoLlV-44 |
| UC-01-R038 | Supplier | actor association (undirected) | Record Pickup Hand-over | 0qKX1vjIUy1t9g3MoLlV-45 |
| UC-01-R039 | Supplier | actor association (undirected) | Cancel Order: Unable to Fulfill | 0qKX1vjIUy1t9g3MoLlV-46 |
| UC-01-R040 | Supplier | actor association (undirected) | View Problem Report | 0qKX1vjIUy1t9g3MoLlV-47 |
| UC-01-R041 | Supplier | actor association (undirected) | View Notifications | 0qKX1vjIUy1t9g3MoLlV-48 |
| UC-01-R042 | Register Account | include | Verify One-Time Code | 0qKX1vjIUy1t9g3MoLlV-57 |
| UC-01-R043 | Sign In | include | Verify One-Time Code | 0qKX1vjIUy1t9g3MoLlV-59 |
| UC-01-R044 | Reset Password | include | Verify One-Time Code | 0qKX1vjIUy1t9g3MoLlV-61 |
| UC-01-R045 | Change Password | include | Verify One-Time Code | 0qKX1vjIUy1t9g3MoLlV-63 |
| UC-01-R046 | Verify One-Time Code | extend; email changed | Edit Profile | 0qKX1vjIUy1t9g3MoLlV-65 |
| UC-01-R047 | Mark Delivered | include | Record Cash Collection | 0qKX1vjIUy1t9g3MoLlV-99 |
| UC-01-R048 | Record Pickup Hand-over | include | Record Cash Collection | 0qKX1vjIUy1t9g3MoLlV-100 |

## Source explanation

<!-- Source PDF page 2 -->

Description: The Use Case Diagram presents the functions available to the two actors of Canvas Release 1: the Buyer and the Supplier. It is organized into three sections: Account Registration, Store and Product Management, and Ordering and Delivery. The diagram shows how users access their accounts, how suppliers manage their stores and products, and how both actors participate in ordering, fulfillment, cancellation, receipt confirmation, problem reporting, and notifications. Lines connecting an actor to a use case identify the functions that actor can perform. The «include» and «extend» relationships identify required verification or collection activities and conditional account-verification behavior. Canvas Release 1 supports Cash on Delivery and Cash on Pickup.

### 1. Account Registration

This section shows the account functions shared by Buyers and Suppliers: Register Account, Sign In, Reset Password, Change Password, Edit Profile, and Log Out. During registration, users provide the required information and accept the applicable agreements. Supplier registration additionally requires business information and a business permit upload. Valid accounts are approved automatically in Release 1 without administrative review, while successful email verification is required before protected business functions become available.

The Verify One-Time Code use case supports registration, sign-in, password recovery, and password changes. These activities include verification where required by the account-security requirements. For Edit Profile, verification applies conditionally when the registered email address changes, as indicated by the «extend» relationship and its “email changed” condition. A mobile-number change follows the required format and uniqueness checks without mobile-code verification in Release 1.

Upload Business Permit is available only to the Supplier. The Supplier submits an allowed permit file and its expiry date and may upload a new permit later. Canvas retains earlier uploads and identifies the current permit. Permit uploading records the Supplier’s document; it does not represent verification or approval of the document by Canvas.

### 2. Store and Product Management

This section shows how the Supplier establishes and maintains the store and its product listings. Through Set Up Store, the Supplier completes the required store information, including the address, contact number, and fulfillment options. The Store name entered during registration is carried over to the later Store form. Description, logo, and operating hours are optional. Under the group’s approved Release 1 policy, each Supplier manages one Store.

Set Delivery Settings allows the Supplier to offer delivery, pickup, or both and configure the applicable service areas, delivery zones, fees, and preparation lead time. Publish or Unpublish Store controls the Store’s visibility to Buyers. Canvas checks the required setup information before publication. Unpublishing hides the Store and its products from browsing while existing orders continue.

List Product allows the Supplier to enter the required listing information, including product specifications, images, sale unit, pack price, available stock, and applicable delivery limits. Manage My Products allows the Supplier to maintain existing listings by updating product information, prices, stock, and availability or removing listings when permitted. Product changes preserve the details and prices already recorded in placed orders.

<!-- Source PDF page 3 -->

### 3. Ordering and Delivery

### 3.1 Buyer Functions

The Buyer can browse and search the Product Catalog, examine available supplies, and manage saved delivery addresses. Add to Cart and Manage Cart allows the Buyer to select products, change quantities, and remove unwanted items. Cart contents are grouped by Supplier and remain subject to current price, stock, and fulfillment checks.

Check Out and Place Order allows the Buyer to review the selected products, quantities, applicable delivery fees, lead time, and total amount before confirming placement. One checkout creates a separate Order for each Supplier involved. Delivery orders use Cash on Delivery, while pickup orders use Cash on Pickup. Orders begin with payment status Unpaid, and stock is deducted only when the Supplier accepts the Order.

Track Order and View Order History allows the Buyer to monitor current orders and review previous transactions. The diagram distinguishes two cancellation functions. Cancel Order Before Acceptance allows direct cancellation while the Order is Awaiting Acceptance. Request Cancellation After Acceptance allows the Buyer to ask the Supplier to cancel an accepted Order before it is marked Ready. An accepted cancellation request restores previously deducted stock once; a cancellation before acceptance does not restore stock because none has been deducted.

### 3.2 Supplier Functions

The Supplier can view orders and order history belonging to their Store and accept or decline newly placed orders. Acceptance applies to the whole Supplier Order and requires sufficient stock for all its items. Declining requires an applicable reason. Accepted orders proceed to preparation, after which the Supplier uses Prepare Order and Mark Ready.

For delivery orders, Mark Out for Delivery records dispatch. The Supplier then records successful delivery, a failed delivery attempt, or Buyer refusal, depending on the outcome. Record Failed Delivery or Buyer Refusal captures the applicable reason and supports the corresponding retry or cancellation rules. Cancel Order: Unable to Fulfill allows the Supplier to record that an accepted Order cannot be completed.

For pickup orders, Record Pickup Hand-over records the successful release of the goods to the Buyer. Both Mark Delivered and Record Pickup Hand-over include Record Cash Collection because full applicable cash payment is required before completing either successful hand-over action. Canvas records cash received and change given and checks that the retained amount equals the Order amount due before marking Payment Paid.

Answer Cancellation Request allows the Supplier to accept or decline an eligible Buyer request. The system applies the required response deadline and automatic outcome when no response is recorded.

### 3.3 Receipt Confirmation, Problem Reports, and Notifications

Confirm Receipt allows the Buyer to acknowledge receipt of a delivered or picked-up Order. Eligible orders may also complete automatically under the defined completion rules when the Buyer does not confirm. Automatic completion is a system status change and does not establish proof of actual receipt.

<!-- Source PDF page 4 -->

Report a Problem allows the Buyer to submit an eligible complaint about wrong, missing, damaged, defective, or unreceived goods. View My Problem Reports allows the Buyer to review their submitted reports, while View Problem Report allows the Supplier to view reports associated with their own orders. Reports remain Submitted in Release 1. An optional replacement or refund preference records the Buyer’s request without starting an in-app settlement process.

Both actors can View Notifications for relevant order changes, cancellation activity, reports, and applicable reminders. Notifications are restricted to the intended recipient. Online payments, PayMongo integration, Administrator functions, messaging, reviews and ratings, and in-app refund or replacement processing are outside this diagram’s Release 1 scope.

## Searchable draw.io labels

The repeated actor and notification labels remain as drawn. Cell IDs are source drawing identifiers, not official requirement IDs. The image relationship map above explicitly records actor associations and use-case dependencies. This additional label inventory preserves the source drawing labels.

| draw.io cell ID | Source label |
| --- | --- |
| 0qKX1vjIUy1t9g3MoLlV-4 | Use Case Diagram — Canvas Release 1 (Buyer and Supplier) |
| 0qKX1vjIUy1t9g3MoLlV-5 | Account Registration |
| 0qKX1vjIUy1t9g3MoLlV-6 | Store and Product Management |
| 0qKX1vjIUy1t9g3MoLlV-7 | Ordering and Delivery |
| 0qKX1vjIUy1t9g3MoLlV-49 | Register Account |
| 0qKX1vjIUy1t9g3MoLlV-50 | Sign In |
| 0qKX1vjIUy1t9g3MoLlV-51 | Reset Password |
| 0qKX1vjIUy1t9g3MoLlV-52 | Change Password |
| 0qKX1vjIUy1t9g3MoLlV-53 | Edit Profile |
| 0qKX1vjIUy1t9g3MoLlV-54 | Log Out |
| 0qKX1vjIUy1t9g3MoLlV-55 | Upload Business Permit |
| 0qKX1vjIUy1t9g3MoLlV-56 | Verify One-Time Code |
| 0qKX1vjIUy1t9g3MoLlV-58 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-60 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-62 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-64 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-66 | «extend» (email changed) |
| 0qKX1vjIUy1t9g3MoLlV-67 | extend condition: email changed (FRS-B-027, FRS-S-026) |
| 0qKX1vjIUy1t9g3MoLlV-68 | Canvas — Release 1 |
| 0qKX1vjIUy1t9g3MoLlV-69 | Set Up Store |
| 0qKX1vjIUy1t9g3MoLlV-70 | Set Delivery Settings |
| 0qKX1vjIUy1t9g3MoLlV-71 | Publish or Unpublish Store |
| 0qKX1vjIUy1t9g3MoLlV-72 | List Product |
| 0qKX1vjIUy1t9g3MoLlV-73 | Manage My Products |
| 0qKX1vjIUy1t9g3MoLlV-74 | Canvas — Release 1 |
| 0qKX1vjIUy1t9g3MoLlV-75 | Browse and Search Product Catalog |
| 0qKX1vjIUy1t9g3MoLlV-76 | Manage Delivery Addresses |
| 0qKX1vjIUy1t9g3MoLlV-77 | Add to Cart and Manage Cart |
| 0qKX1vjIUy1t9g3MoLlV-78 | Check Out and Place Order |
| 0qKX1vjIUy1t9g3MoLlV-79 | Track Order and View Order History |
| 0qKX1vjIUy1t9g3MoLlV-80 | Cancel Order Before Acceptance |
| 0qKX1vjIUy1t9g3MoLlV-81 | Request Cancellation After Acceptance |
| 0qKX1vjIUy1t9g3MoLlV-82 | Confirm Receipt |
| 0qKX1vjIUy1t9g3MoLlV-83 | Report a Problem |
| 0qKX1vjIUy1t9g3MoLlV-84 | View My Problem Reports |
| 0qKX1vjIUy1t9g3MoLlV-85 | View Notifications |
| 0qKX1vjIUy1t9g3MoLlV-86 | View Orders and Order History |
| 0qKX1vjIUy1t9g3MoLlV-87 | Accept Order |
| 0qKX1vjIUy1t9g3MoLlV-88 | Decline Order |
| 0qKX1vjIUy1t9g3MoLlV-89 | Prepare Order and Mark Ready |
| 0qKX1vjIUy1t9g3MoLlV-90 | Answer Cancellation Request |
| 0qKX1vjIUy1t9g3MoLlV-91 | Mark Out for Delivery |
| 0qKX1vjIUy1t9g3MoLlV-92 | Record Failed Delivery or Buyer Refusal |
| 0qKX1vjIUy1t9g3MoLlV-93 | Mark Delivered |
| 0qKX1vjIUy1t9g3MoLlV-94 | Record Pickup Hand-over |
| 0qKX1vjIUy1t9g3MoLlV-95 | Cancel Order: Unable to Fulfill |
| 0qKX1vjIUy1t9g3MoLlV-96 | View Problem Report |
| 0qKX1vjIUy1t9g3MoLlV-97 | View Notifications |
| 0qKX1vjIUy1t9g3MoLlV-98 | Record Cash Collection |
| 0qKX1vjIUy1t9g3MoLlV-101 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-102 | «include» |
| 0qKX1vjIUy1t9g3MoLlV-103 | Canvas — Release 1 |
| 0qKX1vjIUy1t9g3MoLlV-109 | Buyer |
| 0qKX1vjIUy1t9g3MoLlV-115 | Supplier |
| 0qKX1vjIUy1t9g3MoLlV-121 | Supplier |
| 0qKX1vjIUy1t9g3MoLlV-127 | Buyer |
| 0qKX1vjIUy1t9g3MoLlV-133 | Supplier |

## Applying this model during development

Use each actor action to define the relevant screen, authorized API operation, preconditions, successful result, rejection cases, and acceptance tests. Follow the source verification conditions rather than requiring an extra code for every profile edit. Treat order-level acceptance, cash collection, cancellation, and report eligibility as backend rules, not only interface controls. Map operations to DFD subprocesses and then to the dictionary and ERD; a use-case oval alone is not an API contract.

The model covers Buyer and Supplier Release 1 cash workflows. It does not authorize implementation of Admin, online payments, refunds, or other deferred features.
