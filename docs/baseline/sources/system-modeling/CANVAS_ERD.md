# CANVAS Entity Relationship Diagrams

Defines the database entities, key relationships, ownership paths, cardinalities, and source constraint notes for Release 1.

**Source baseline:** [System Model v2 PDF](sources/System_Model_v2.16.11.2026.pdf) and `CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio`. This is a structured transcription of the supplied draft, not evidence that its functions or database have been implemented or tested.

The PNG diagrams are extracted unchanged from the PDF and displayed directly below each diagram heading. Each has a linked SVG vector rendition generated from the original draw.io geometry, text and connector styles. SVG text layout can vary slightly; use the PNG or editable draw.io source when comparing exact original appearance. The searchable diagram labels are independently extracted from the corresponding draw.io pages. The original multi-page draw.io file is included at [sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio); use it to edit the original layouts. Keep the `assets` folder beside these Markdown files.

**Companion documents:** [Use cases](CANVAS_Use_Case_Diagram.md), [DFD](CANVAS_DFD.md), [Data dictionary](CANVAS_Data_Dictionary.md), [ERD](CANVAS_ERD.md). All page references are physical PDF page numbers, starting at 1. Editorial guidance below is separate from the source transcription.

**Image identification:** [Diagram Image Index](CANVAS_Diagram_Image_Index.md) identifies all 16 images by stable document-local IDs and links each image to its relationship tables. These IDs are navigation aids, not official SRS or business-rule IDs.

## Entity inventory

| Application table | Field specification |
| --- | --- |
| buyer | [Dictionary Table 1](CANVAS_Data_Dictionary.md#table-1-buyer) |
| supplier | [Dictionary Table 2](CANVAS_Data_Dictionary.md#table-2-supplier) |
| business_permit | [Dictionary Table 3](CANVAS_Data_Dictionary.md#table-3-business_permit) |
| terms_acceptance | [Dictionary Table 4](CANVAS_Data_Dictionary.md#table-4-terms_acceptance) |
| store | [Dictionary Table 5](CANVAS_Data_Dictionary.md#table-5-store) |
| store_hours | [Dictionary Table 6](CANVAS_Data_Dictionary.md#table-6-store_hours) |
| delivery_settings | [Dictionary Table 7](CANVAS_Data_Dictionary.md#table-7-delivery_settings) |
| delivery_zone | [Dictionary Table 8](CANVAS_Data_Dictionary.md#table-8-delivery_zone) |
| product | [Dictionary Table 9](CANVAS_Data_Dictionary.md#table-9-product) |
| delivery_address | [Dictionary Table 10](CANVAS_Data_Dictionary.md#table-10-delivery_address) |
| cart_item | [Dictionary Table 11](CANVAS_Data_Dictionary.md#table-11-cart_item) |
| order | [Dictionary Table 12](CANVAS_Data_Dictionary.md#table-12-order) |
| order_item | [Dictionary Table 13](CANVAS_Data_Dictionary.md#table-13-order_item) |
| payment | [Dictionary Table 14](CANVAS_Data_Dictionary.md#table-14-payment) |
| cash_collection | [Dictionary Table 15](CANVAS_Data_Dictionary.md#table-15-cash_collection) |
| problem_report | [Dictionary Table 16](CANVAS_Data_Dictionary.md#table-16-problem_report) |
| problem_report_item | [Dictionary Table 17](CANVAS_Data_Dictionary.md#table-17-problem_report_item) |
| cancellation_request | [Dictionary Table 18](CANVAS_Data_Dictionary.md#table-18-cancellation_request) |
| notification | [Dictionary Table 19](CANVAS_Data_Dictionary.md#table-19-notification) |
| order_event | [Dictionary Table 20](CANVAS_Data_Dictionary.md#table-20-order_event) |

The managed `auth.users` reference is additional to the 20 application tables. A declared foreign key alone does not enforce the full business workflow or all cross-table restrictions.

## ERD - OVERVIEW

**PDF:** pages 56–62. **draw.io page:** ERD - OVERVIEW.

![ERD-00 — ERD - OVERVIEW](assets/ERD-00_erd-overview.png)

[Open PNG](assets/ERD-00_erd-overview.png) · [Open scalable SVG](assets/ERD-00_erd-overview.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - OVERVIEW. **Image ID:** ERD-00.

### Image ERD-00 relationship map

**Diagram:** ERD - OVERVIEW. **Image file:** `assets/ERD-00_erd-overview.png`. **PDF image page:** 56. **draw.io page ID:** `rH7NE3Aud5eeM0eeDiwb`.

This overview summarizes the 20 application tables and managed auth.users reference. Its foreign-key relationships are listed below from the source Dictionary and the five detailed ERD panels. Detailed endpoint cardinalities are recorded under ERD-01 through ERD-05; this consolidated list does not infer cardinalities from proximity in the overview image.

| Relationship ID | Foreign-key column | Referenced key |
| --- | --- | --- |
| ERD-00-FK01 | buyer.buyer_id | auth.users.id |
| ERD-00-FK02 | supplier.supplier_id | auth.users.id |
| ERD-00-FK03 | business_permit.supplier_id | supplier.supplier_id |
| ERD-00-FK04 | terms_acceptance.buyer_id | buyer.buyer_id |
| ERD-00-FK05 | terms_acceptance.supplier_id | supplier.supplier_id |
| ERD-00-FK06 | store.supplier_id | supplier.supplier_id |
| ERD-00-FK07 | store_hours.store_id | store.store_id |
| ERD-00-FK08 | delivery_settings.store_id | store.store_id |
| ERD-00-FK09 | delivery_zone.settings_id | delivery_settings.settings_id |
| ERD-00-FK10 | product.store_id | store.store_id |
| ERD-00-FK11 | delivery_address.buyer_id | buyer.buyer_id |
| ERD-00-FK12 | cart_item.buyer_id | buyer.buyer_id |
| ERD-00-FK13 | cart_item.product_id | product.product_id |
| ERD-00-FK14 | order.buyer_id | buyer.buyer_id |
| ERD-00-FK15 | order.store_id | store.store_id |
| ERD-00-FK16 | order.address_id | delivery_address.address_id |
| ERD-00-FK17 | order_item.order_id | order.order_id |
| ERD-00-FK18 | order_item.product_id | product.product_id |
| ERD-00-FK19 | payment.order_id | order.order_id |
| ERD-00-FK20 | cash_collection.order_id | order.order_id |
| ERD-00-FK21 | problem_report.order_id | order.order_id |
| ERD-00-FK22 | problem_report_item.report_id | problem_report.report_id |
| ERD-00-FK23 | problem_report_item.order_item_id | order_item.order_item_id |
| ERD-00-FK24 | cancellation_request.order_id | order.order_id |
| ERD-00-FK25 | notification.buyer_id | buyer.buyer_id |
| ERD-00-FK26 | notification.supplier_id | supplier.supplier_id |
| ERD-00-FK27 | notification.order_id | order.order_id |
| ERD-00-FK28 | notification.permit_id | business_permit.permit_id |
| ERD-00-FK29 | order_event.order_id | order.order_id |
| ERD-00-FK30 | order_event.actor_id | auth.users.id |

### Source explanation and relationship tables

<!-- Source PDF page 56 -->

Description: The Entity Relationship Diagram (ERD) presents how Canvas Release 1 organizes and connects the information needed for accounts, stores, products, orders, cash payments, cancellations, problem reports, and notifications. It contains 20 application tables, including the group-approved order_event table, together with a reference to the managed Supabase auth.users table.

Each application table represents a particular type of record. Primary Keys (PK) uniquely identify records, while Foreign Keys (FK) connect related records across tables. Unique constraints prevent duplicate records where the design requires them. The overview displays the main identifiers and relationships, while the detail diagrams contain the remaining attributes.

| Symbol or label | Meaning |
| --- | --- |
| PK | Primary Key. Uniquely identifies each record in a table. |
| FK | Foreign Key. References a record in another table. |

<!-- Source PDF page 57 -->

| PK/FK | A field serves as both the table’s primary key and a foreign key. |
| --- | --- |
| UQ or UNIQUE | Prevents duplicate values or duplicate combinations of values. |
| Exactly one | A related record is required, and only one is allowed. |
| Zero or one | A related record is optional, with at most one allowed. |
| Zero or many | There may be no related records or several related records. |
| One or many | At least one related record is required. |

A composite constraint such as UNIQUE (buyer_id, product_id) applies to the combination of fields. It allows a Buyer to have several different products in the cart while preventing duplicate cart rows for the same Buyer and product.

Managed Authentication Reference: auth.users

The auth.users table represents the accounts managed by Supabase Auth. Its primary key, id, connects an authenticated account to its application profile.

The buyer_id in buyer and supplier_id in supplier reference this identifier. These fields serve as both primary keys and foreign keys, allowing Canvas to associate profile information with the correct authenticated account.

Under the approved role policy, an application account belongs to either a Buyer or a Supplier. This rule requires validation across the two profile tables because the foreign keys alone do not prevent an account from appearing in both. Passwords and authentication codes remain managed by the authentication service.

### 1. buyer

The buyer table stores the Buyer’s application profile. Its primary key is buyer_id, which also references

auth.users.id.

One Buyer can have multiple delivery addresses, cart items, orders, Terms acceptance records, and notifications. Each of these records connects back to the relevant Buyer.

For example, when a Buyer saves an address or places an order, Canvas uses buyer_id to identify who owns that information.

### 2. supplier

The supplier table stores the Supplier’s application profile. Its primary key is supplier_id, which also

references auth.users.id.

A Supplier is connected to their store, business permit records, Terms acceptance history, and notifications. The unique Supplier reference in store enforces the approved policy that one Supplier can own at most one Store.

<!-- Source PDF page 58 -->

Orders belong to the Supplier through the Store associated with each order. Canvas uses this ownership path to restrict Suppliers to their own orders.

### 3. terms_acceptance

The terms_acceptance table stores the history of a user’s acceptance of the applicable agreements and

notices. Its primary key is acceptance_id.

Each record belongs to either a Buyer through buyer_id or a Supplier through supplier_id. Exactly one of these owner references must be populated.

One user can have multiple acceptance records as agreement versions change. Keeping this history allows Canvas to identify the versions accepted by the user and validate the required acceptance before new order placement.

### 4. business_permit

The business_permit table stores the Supplier’s permit upload records. Its primary key is permit_id,

while supplier_id connects each record to its owner.

One Supplier can have multiple permit records because replacement uploads are retained as history. Only one permit per Supplier may be designated as current.

The relationship also supports permit-related notifications. A permit on file does not mean that Canvas has verified the business or its certifications.

### 5. store

The store table stores information about the Supplier’s store, including the store name and publication

details shown in the detailed model. Its primary key is store_id.

The supplier_id foreign key identifies the owner. Its unique constraint prevents a Supplier from owning multiple Stores.

A Store connects to its operating hours, delivery settings, products, and orders. In the selected design, registration creates an unpublished draft Store, allowing the registered store name to carry over to store setup and publication.

### 6. store_hours

The store_hours table stores optional operating hours for a Store. Its primary key is hours_id, and

store_id identifies the Store concerned.

One Store can have several operating-hours records, with each record representing a particular day of the week. The composite constraint UNIQUE (store_id, day_of_week) prevents duplicate entries for the same Store and weekday.

Because operating hours are optional, a Store can exist without operating-hours records.

### 7. delivery_settings

<!-- Source PDF page 59 -->

The delivery_settings table stores the Store’s delivery and pickup configuration. Its primary key is

settings_id, and store_id connects it to the Store.

The unique constraint on store_id allows at most one settings record per Store. This record contains the configuration used when checking fulfillment availability and applicable lead time.

A Store may initially lack this record during setup, but the required fulfillment configuration must be complete before publication.

### 8. delivery_zone

The delivery_zone table stores the delivery zones associated with a Store’s fulfillment settings. Its

primary key is zone_id, and settings_id connects it to delivery_settings.

One settings record can have multiple delivery zones. These records support identifying the applicable service area and delivery fee for the Buyer’s selected address.

This separation allows one Store to configure different fees for different delivery areas.

### 9. product

The product table stores the products offered by a Store. Its primary key is product_id, while store_id identifies the Store selling the product.

One Store can have multiple products. A product can appear in many Buyers’ carts and in multiple order items over time.

The product record supplies current information such as price, stock, and availability. Placed orders retain their own snapshots so later product changes do not rewrite earlier purchases.

### 10. delivery_address

The delivery_address table stores addresses saved by Buyers. Its primary key is address_id, and

buyer_id identifies the owner.

One Buyer can save multiple addresses. A saved address can be referenced by multiple delivery orders.

An order’s address reference is optional because pickup does not require a delivery address. For delivery, Canvas must also verify that the selected address belongs to the Buyer placing the order.

### 11. cart_item

The cart_item table stores a Buyer’s selected product and quantity before checkout. Its primary key is

cart_item_id.

The buyer_id foreign key identifies the cart owner, while product_id identifies the selected product. Together, these relationships allow Buyers to select many products and allow a product to appear in many Buyers’ carts.

The constraint UNIQUE (buyer_id, product_id) prevents duplicate rows for the same product in one Buyer’s cart. Adding a cart item does not reserve or deduct stock.

<!-- Source PDF page 60 -->

### 12. order

The order table stores the main record of a placed Supplier order. Its primary key is order_id.

Each order belongs to one Buyer through buyer_id and one Store through store_id. The optional

address_id connects a delivery order to its selected address.

A checkout involving several Suppliers creates separate orders for their respective Stores. The composite unique constraint on buyer_id, idempotency_key, and store_id supports preventing duplicate Supplier orders when the same placement request is retried.

An order connects to its purchased items, payment, possible cash collection, cancellation request, problem reports, notifications, and order event history

### 13. order_item

The order_item table stores the individual product lines within an order. Its primary key is

order_item_id.

The order_id foreign key identifies the parent order, while product_id identifies the purchased product. One order contains one or more order items, and a product can appear in many order items over time.

Each line preserves the relevant purchase details, including the agreed quantity and price. This allows earlier orders to remain accurate after the Supplier edits the product.

### 14. payment

The payment table stores the amount due and payment status for an order. Its primary key is

payment_id.

The order_id foreign key is unique, allowing at most one payment record per order. Under the placement process, each successfully created cash order receives its corresponding Unpaid payment record.

Payment status remains separate from order status. An order can therefore be Accepted while its payment is still Unpaid.

### 15. cash_collection

The cash_collection table stores the successful cash collection for an order, including cash received

and change given. Its primary key is collection_id.

Its unique order_id reference allows at most one successful cash collection record per order. An order can have no collection record while it remains unpaid.

A successful collection is recorded only when retained cash equals the exact amount due. An insufficient-payment attempt does not become a successful cash collection record.

<!-- Source PDF page 61 -->

### 16. cancellation_request

The cancellation_request table stores a Buyer’s request to cancel an already accepted order. Its

primary key is request_id.

The unique order_id foreign key allows at most one cancellation request per order. The record tracks the request separately from the order’s status.

Before acceptance, direct Buyer cancellation updates the order without requiring this request. After acceptance and before Ready, Canvas uses the request record to manage the Supplier’s response or automatic acceptance after the response deadline.

### 17. problem_report

The problem_report table stores a Buyer’s reported issue concerning an order. Its primary key is

report_id, while order_id connects it to the affected order.

One order can have multiple eligible reports. Each report records its own reason, supporting details, and Submitted status.

Reports do not automatically create refunds, replacements, or resolution decisions in Release 1. Access is limited to the Buyer concerned and the Supplier responsible for the order.

### 18. problem_report_item

The problem_report_item table identifies the order lines affected by a problem report. Its primary key

is report_item_id.

The report_id foreign key identifies the report, and order_item_id identifies the affected purchased

item. The composite constraint UNIQUE (report_id, order_item_id) prevents the same order item from being listed twice in one report.

Item-related reports use these links. A whole-order Not received report does not require selected item links. Canvas must verify that each linked item belongs to the same order as the report.

### 19. notification

The notification table stores in-app notices for Buyers and Suppliers. Its primary key is

notification_id.

Each notification has exactly one recipient, identified through either buyer_id or supplier_id.

Optional references to order_id and permit_id identify the related order or permit when applicable.

One user can receive many notifications. These records allow Canvas to display relevant notices and open the associated authorized information.

### 20. order_event

<!-- Source PDF page 62 -->

The order_event table stores individual events in an order’s history. Its primary key is event_id, and order_id identifies the affected order.

One order can have multiple events, such as status changes, failed delivery attempts, or unsuccessful payment attempts. The optional actor_id references the authenticated user responsible for an action. Automatically generated events may have no user actor.

The composite unique constraint on order_id and event_key helps prevent duplicate recording of the

same event. The partial unique constraint on order_id and attempt_number applies specifically to failed-delivery events.

The group approved this separate table to preserve the required order history. Event records and their related order updates are saved in the same transaction to keep the history consistent with the current order state. The requirements establish the information and history Canvas must retain, while the group must confirm whether to implement that history through this separate table.

### Canvas Release 1 ERD |  Accounts

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| UH22XMO0_ylo_2z52VcW-1 | Canvas Release 1 ERD \| 00 Overview |
| UH22XMO0_ylo_2z52VcW-2 | 20 application tables + managed Supabase Auth reference • Primary keys, foreign keys and cardinalities |
| UH22XMO0_ylo_2z52VcW-4 | auth.users |
| UH22XMO0_ylo_2z52VcW-6 | PK |
| UH22XMO0_ylo_2z52VcW-7 | id UUID |
| UH22XMO0_ylo_2z52VcW-11 | supplier |
| UH22XMO0_ylo_2z52VcW-13 | PK/FK |
| UH22XMO0_ylo_2z52VcW-14 | supplier_id UUID |
| UH22XMO0_ylo_2z52VcW-18 | terms_acceptance |
| UH22XMO0_ylo_2z52VcW-20 | PK |
| UH22XMO0_ylo_2z52VcW-21 | acceptance_id UUID |
| UH22XMO0_ylo_2z52VcW-23 | FK |
| UH22XMO0_ylo_2z52VcW-24 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-26 | FK |
| UH22XMO0_ylo_2z52VcW-27 | supplier_id UUID |
| UH22XMO0_ylo_2z52VcW-31 | business_permit |
| UH22XMO0_ylo_2z52VcW-33 | PK |
| UH22XMO0_ylo_2z52VcW-34 | permit_id UUID |
| UH22XMO0_ylo_2z52VcW-36 | FK |
| UH22XMO0_ylo_2z52VcW-37 | supplier_id UUID |
| UH22XMO0_ylo_2z52VcW-41 | buyer |
| UH22XMO0_ylo_2z52VcW-43 | PK/FK |
| UH22XMO0_ylo_2z52VcW-44 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-48 | store |
| UH22XMO0_ylo_2z52VcW-50 | PK |
| UH22XMO0_ylo_2z52VcW-51 | store_id UUID |
| UH22XMO0_ylo_2z52VcW-53 | FK UQ |
| UH22XMO0_ylo_2z52VcW-54 | supplier_id UUID |
| UH22XMO0_ylo_2z52VcW-58 | store_hours |
| UH22XMO0_ylo_2z52VcW-60 | PK |
| UH22XMO0_ylo_2z52VcW-61 | hours_id UUID |
| UH22XMO0_ylo_2z52VcW-63 | FK |
| UH22XMO0_ylo_2z52VcW-64 | store_id UUID |
| UH22XMO0_ylo_2z52VcW-65 | UNIQUE (store_id, day_of_week) |
| UH22XMO0_ylo_2z52VcW-69 | delivery_settings |
| UH22XMO0_ylo_2z52VcW-71 | PK |
| UH22XMO0_ylo_2z52VcW-72 | settings_id UUID |
| UH22XMO0_ylo_2z52VcW-74 | FK UQ |
| UH22XMO0_ylo_2z52VcW-75 | store_id UUID |
| UH22XMO0_ylo_2z52VcW-79 | delivery_zone |
| UH22XMO0_ylo_2z52VcW-81 | PK |
| UH22XMO0_ylo_2z52VcW-82 | zone_id UUID |
| UH22XMO0_ylo_2z52VcW-84 | FK |
| UH22XMO0_ylo_2z52VcW-85 | settings_id UUID |
| UH22XMO0_ylo_2z52VcW-89 | delivery_address |
| UH22XMO0_ylo_2z52VcW-91 | PK |
| UH22XMO0_ylo_2z52VcW-92 | address_id UUID |
| UH22XMO0_ylo_2z52VcW-94 | FK |
| UH22XMO0_ylo_2z52VcW-95 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-99 | product |
| UH22XMO0_ylo_2z52VcW-101 | PK |
| UH22XMO0_ylo_2z52VcW-102 | product_id UUID |
| UH22XMO0_ylo_2z52VcW-104 | FK |
| UH22XMO0_ylo_2z52VcW-105 | store_id UUID |
| UH22XMO0_ylo_2z52VcW-109 | order |
| UH22XMO0_ylo_2z52VcW-111 | PK |
| UH22XMO0_ylo_2z52VcW-112 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-114 | FK |
| UH22XMO0_ylo_2z52VcW-115 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-117 | FK |
| UH22XMO0_ylo_2z52VcW-118 | store_id UUID |
| UH22XMO0_ylo_2z52VcW-120 | FK |
| UH22XMO0_ylo_2z52VcW-121 | address_id UUID |
| UH22XMO0_ylo_2z52VcW-122 | UNIQUE (buyer_id, idempotency_key, store_id) |
| UH22XMO0_ylo_2z52VcW-126 | order_item |
| UH22XMO0_ylo_2z52VcW-128 | PK |
| UH22XMO0_ylo_2z52VcW-129 | order_item_id UUID |
| UH22XMO0_ylo_2z52VcW-131 | FK |
| UH22XMO0_ylo_2z52VcW-132 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-134 | FK |
| UH22XMO0_ylo_2z52VcW-135 | product_id UUID |
| UH22XMO0_ylo_2z52VcW-139 | cart_item |
| UH22XMO0_ylo_2z52VcW-141 | PK |
| UH22XMO0_ylo_2z52VcW-142 | cart_item_id UUID |
| UH22XMO0_ylo_2z52VcW-144 | FK |
| UH22XMO0_ylo_2z52VcW-145 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-147 | FK |
| UH22XMO0_ylo_2z52VcW-148 | product_id UUID |
| UH22XMO0_ylo_2z52VcW-149 | UNIQUE (buyer_id, product_id) |
| UH22XMO0_ylo_2z52VcW-153 | notification |
| UH22XMO0_ylo_2z52VcW-155 | PK |
| UH22XMO0_ylo_2z52VcW-156 | notification_id UUID |
| UH22XMO0_ylo_2z52VcW-158 | FK |
| UH22XMO0_ylo_2z52VcW-159 | buyer_id UUID |
| UH22XMO0_ylo_2z52VcW-161 | FK |
| UH22XMO0_ylo_2z52VcW-162 | supplier_id UUID |
| UH22XMO0_ylo_2z52VcW-164 | FK |
| UH22XMO0_ylo_2z52VcW-165 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-167 | FK |
| UH22XMO0_ylo_2z52VcW-168 | permit_id UUID |
| UH22XMO0_ylo_2z52VcW-172 | payment |
| UH22XMO0_ylo_2z52VcW-174 | PK |
| UH22XMO0_ylo_2z52VcW-175 | payment_id UUID |
| UH22XMO0_ylo_2z52VcW-177 | FK UQ |
| UH22XMO0_ylo_2z52VcW-178 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-182 | cancellation_request |
| UH22XMO0_ylo_2z52VcW-184 | PK |
| UH22XMO0_ylo_2z52VcW-185 | request_id UUID |
| UH22XMO0_ylo_2z52VcW-187 | FK UQ |
| UH22XMO0_ylo_2z52VcW-188 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-192 | problem_report |
| UH22XMO0_ylo_2z52VcW-194 | PK |
| UH22XMO0_ylo_2z52VcW-195 | report_id UUID |
| UH22XMO0_ylo_2z52VcW-197 | FK |
| UH22XMO0_ylo_2z52VcW-198 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-202 | cash_collection |
| UH22XMO0_ylo_2z52VcW-204 | PK |
| UH22XMO0_ylo_2z52VcW-205 | collection_id UUID |
| UH22XMO0_ylo_2z52VcW-207 | FK UQ |
| UH22XMO0_ylo_2z52VcW-208 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-212 | order_event |
| UH22XMO0_ylo_2z52VcW-214 | PK |
| UH22XMO0_ylo_2z52VcW-215 | event_id UUID |
| UH22XMO0_ylo_2z52VcW-217 | FK |
| UH22XMO0_ylo_2z52VcW-218 | order_id UUID |
| UH22XMO0_ylo_2z52VcW-220 | FK |
| UH22XMO0_ylo_2z52VcW-221 | actor_id UUID |
| UH22XMO0_ylo_2z52VcW-222 | UNIQUE (order_id, event_key) |
| UH22XMO0_ylo_2z52VcW-223 | PARTIAL UNIQUE (order_id, attempt_number) |
| UH22XMO0_ylo_2z52VcW-224 | WHERE event_type = 'delivery_failed' |
| UH22XMO0_ylo_2z52VcW-228 | problem_report_item |
| UH22XMO0_ylo_2z52VcW-230 | PK |
| UH22XMO0_ylo_2z52VcW-231 | report_item_id UUID |
| UH22XMO0_ylo_2z52VcW-233 | FK |
| UH22XMO0_ylo_2z52VcW-234 | report_id UUID |
| UH22XMO0_ylo_2z52VcW-236 | FK |
| UH22XMO0_ylo_2z52VcW-237 | order_item_id UUID |
| UH22XMO0_ylo_2z52VcW-238 | UNIQUE (report_id, order_item_id) |
| UH22XMO0_ylo_2z52VcW-271 | PK Primary key FK Foreign key UQ Unique \|\| Exactly one o\| Zero or one o< Zero or many \|< One or many |
| UH22XMO0_ylo_2z52VcW-272 | Exactly one Buyer or Supplier recipient per Terms Acceptance or Notification row. One role per Auth account. Permit history retains only one current upload per Supplier. |
| UH22XMO0_ylo_2z52VcW-273 | order_event retains business history; current Order timestamps control operational deadlines. Composite UNIQUE fields are unique together, not individually. |

## ERD - ACCOUNT

**PDF:** pages 63–66. **draw.io page:** ERD - ACCOUNT.

![ERD-01 — ERD - ACCOUNT](assets/ERD-01_erd-account.png)

[Open PNG](assets/ERD-01_erd-account.png) · [Open scalable SVG](assets/ERD-01_erd-account.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - ACCOUNT. **Image ID:** ERD-01.

### Image ERD-01 relationship map

**Diagram:** ERD - ACCOUNT. **Image file:** `assets/ERD-01_erd-account.png`. **PDF image page:** 63. **draw.io page ID:** `Ju8uDvXMNsHkKtQPUfhP`.

Cardinalities below preserve the endpoint symbols drawn in this detailed panel. “A per B” and “B per A” make the two directions explicit. Nullable recipient links still require the exactly-one-recipient rule across buyer_id and supplier_id.

| Relationship ID | A | A per B (drawn) | B | B per A (drawn) | Foreign-key relationship | draw.io connector ID |
| --- | --- | --- | --- | --- | --- | --- |
| ERD-01-R01 | auth.users | exactly 1 | buyer | 0 or 1 | buyer.buyer_id → auth.users.id | jc5lbhlAvVQblUm5FE37-101 |
| ERD-01-R02 | auth.users | exactly 1 | supplier | 0 or 1 | supplier.supplier_id → auth.users.id | jc5lbhlAvVQblUm5FE37-102 |
| ERD-01-R03 | supplier | exactly 1 | business_permit | 1 or more | business_permit.supplier_id → supplier.supplier_id | jc5lbhlAvVQblUm5FE37-103 |
| ERD-01-R04 | buyer | 0 or 1 | terms_acceptance | 0 or more | terms_acceptance.buyer_id → buyer.buyer_id | jc5lbhlAvVQblUm5FE37-104 |
| ERD-01-R05 | supplier | 0 or 1 | terms_acceptance | 0 or more | terms_acceptance.supplier_id → supplier.supplier_id | jc5lbhlAvVQblUm5FE37-105 |

These are the source diagram symbols, not a claim that SQL foreign keys alone enforce minimum child counts or workflow timing. See the source explanation and Dictionary for conditional and cross-table rules.

### Source explanation and relationship tables

<!-- Source PDF page 63 -->

### Description:

The Accounts ERD presents how Canvas Release 1 stores Buyer and Supplier profiles, connects them to authenticated accounts, retains business permit uploads, and records agreement acceptance history. It includes four application tables: buyer, supplier, business_permit, and terms_acceptance. The

managed auth.users table is included as a reference to show how application profiles connect to Supabase authentication.

Each application account has exactly one role, either Buyer or Supplier. Authentication information remains managed by Supabase, while Canvas stores the profile and business information needed for its functions.

### 1. auth.users (Managed Authentication Reference)

The auth.users table represents the authenticated accounts managed by Supabase. Canvas references this table rather than maintaining a separate application password table.

- id is the primary key that uniquely identifies the authenticated account.

<!-- Source PDF page 64 -->

- email is the account’s email address managed by the authentication service.

- email_confirmed_at records when the email address was confirmed.

The account identifier connects to either buyer.buyer_id or supplier.supplier_id. This allows Canvas to identify the application profile associated with the signed-in account.

Email confirmation and account approval serve different purposes. The email confirmation timestamp represents verification of the email address. It does not mean that Canvas has verified the Supplier’s business permit or certifications.

### 2. buyer

The buyer table stores the Buyer’s application profile.

- buyer_id is both the primary key and a foreign key referencing auth.users.id. It identifies the Buyer and connects the profile to the authenticated account. ● full_name stores the Buyer’s name.

- mobile_number stores the Buyer’s normalized mobile number.

- date_of_birth stores the Buyer’s birthday, following the group’s decision to retain this information. ● created_at records when the profile was created.

- updated_at records when the profile was last modified.

For example, when a Buyer registers, Canvas creates a profile using the authenticated account’s identifier. During checkout, Canvas uses the Buyer’s profile information to obtain the recipient’s name and mobile number.

One Buyer can have multiple Terms acceptance records as applicable document versions change. Other Buyer relationships, such as addresses and orders, appear in the other ERD sections.

### 3. supplier

The supplier table stores the Supplier’s application profile.

- supplier_id is both the primary key and a foreign key referencing auth.users.id.

- mobile_number stores the Supplier’s normalized mobile number.

- date_of_birth stores the Supplier’s birthday.

- created_at records when the profile was created.

- updated_at records when the profile was last modified.

The Supplier’s store name belongs to the store table in the selected design. The name entered during registration is carried over to the Store setup or publication form.

The diagram does not include an approval_status column. Canvas derives the required account display, Active (auto-approved), from the applicable account rules. Email verification remains separate from this display status.

A Supplier can have multiple permit records and multiple Terms acceptance records.

### 4. business_permit

<!-- Source PDF page 65 -->

The business_permit table stores the Supplier’s uploaded permits and retains earlier uploads when a replacement is submitted.

- permit_id is the primary key identifying a particular permit record.

- supplier_id is a foreign key identifying the Supplier who owns the permit.

- file_path stores the uploaded file’s storage location rather than the file contents.

- expiry_date stores the permit’s expiry date.

- is_current identifies whether the record is the Supplier’s current permit.

- uploaded_at records when the permit was uploaded.

Each permit belongs to exactly one Supplier. A Supplier can accumulate multiple permit records through re-uploading, while earlier records remain available as history.

A partial unique index allows at most one permit with is_current = true per Supplier. When a replacement becomes current, the previous permit remains stored but is no longer marked current.

The expiry information supports permit labels and reminders. Having a permit on file does not represent Canvas verification of the business.

### 5. terms_acceptance

The terms_acceptance table records a user’s acceptance of applicable agreements and notices.

- acceptance_id is the primary key identifying an acceptance record.

- buyer_id is a foreign key used when the acceptance belongs to a Buyer.

- supplier_id is a foreign key used when the acceptance belongs to a Supplier.

- document_type identifies the agreement or notice accepted.

- version identifies the accepted document version.

- accepted_at records when acceptance occurred.

Each record belongs to exactly one user role. A Buyer acceptance contains buyer_id and leaves

supplier_id empty. A Supplier acceptance contains supplier_id and leaves buyer_id empty. A database check must prevent both fields from being populated or both from being empty.

One user can have multiple acceptance records because different documents and later versions may require separate acceptance. Keeping these records preserves history instead of overwriting earlier acceptance.

During order placement, Canvas checks that the Buyer has accepted the current required Terms and Privacy Notice versions.

### Relationships and Cardinalities

| Relationship | Meaning |
| --- | --- |
| auth.users to buyer | Each Buyer profile belongs to exactly one authenticated account. An authenticated account can have zero or one Buyer profile. |
| auth.users to supplier | Each Supplier profile belongs to exactly one authenticated account. An authenticated account can have zero or one Supplier profile. |

auth.users to supplier Each Supplier profile belongs to exactly one authenticated account. An

<!-- Source PDF page 66 -->

| supplier to business_permit | Each permit belongs to one Supplier. A Supplier can retain multiple permit uploads, with only one designated current. |
| --- | --- |
| buyer to terms_acceptance | One Buyer can have multiple acceptance records. Each Buyer-owned acceptance references one Buyer. |
| supplier to terms_acceptance | One Supplier can have multiple acceptance records. Each Supplier- owned acceptance references one Supplier. |

The separate authentication relationships must also follow the diagram’s role constraint: the same authenticated account identifier cannot appear in both buyer and supplier. Foreign keys alone do not enforce this restriction, so the implementation must enforce it across the two profile tables.

### Important Data Rules

Normalized email addresses and mobile numbers must remain unique across Buyer and Supplier accounts. Mobile uniqueness therefore requires validation across both profile tables, rather than separate unique constraints alone.

The created_at, updated_at, uploaded_at, and accepted_at fields provide different timestamps. They distinguish profile creation, profile modification, permit upload, and agreement acceptance.

Date of birth remains permanently stored under the group’s approved retention decision. Birthday editing for a future release is not introduced by this ERD.

### Canvas Release 1 ERD |  Store and Catalog

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| jc5lbhlAvVQblUm5FE37-1 | Canvas Release 1 ERD \| 01 Accounts |
| jc5lbhlAvVQblUm5FE37-2 | Buyer and Supplier identities • Supabase Auth is managed infrastructure • Exactly one role per Auth account |
| jc5lbhlAvVQblUm5FE37-4 | auth.users [reference] |
| jc5lbhlAvVQblUm5FE37-6 | PK |
| jc5lbhlAvVQblUm5FE37-7 | id UUID |
| jc5lbhlAvVQblUm5FE37-10 | email [managed] |
| jc5lbhlAvVQblUm5FE37-13 | email_confirmed_at [managed] |
| jc5lbhlAvVQblUm5FE37-17 | buyer |
| jc5lbhlAvVQblUm5FE37-19 | PK/FK |
| jc5lbhlAvVQblUm5FE37-20 | buyer_id UUID |
| jc5lbhlAvVQblUm5FE37-23 | full_name VARCHAR(100) |
| jc5lbhlAvVQblUm5FE37-26 | mobile_number VARCHAR(13) |
| jc5lbhlAvVQblUm5FE37-29 | date_of_birth DATE |
| jc5lbhlAvVQblUm5FE37-32 | created_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-35 | updated_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-39 | supplier |
| jc5lbhlAvVQblUm5FE37-41 | PK/FK |
| jc5lbhlAvVQblUm5FE37-42 | supplier_id UUID |
| jc5lbhlAvVQblUm5FE37-45 | mobile_number VARCHAR(13) |
| jc5lbhlAvVQblUm5FE37-48 | date_of_birth DATE |
| jc5lbhlAvVQblUm5FE37-51 | created_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-54 | updated_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-58 | business_permit |
| jc5lbhlAvVQblUm5FE37-60 | PK |
| jc5lbhlAvVQblUm5FE37-61 | permit_id UUID |
| jc5lbhlAvVQblUm5FE37-63 | FK |
| jc5lbhlAvVQblUm5FE37-64 | supplier_id UUID |
| jc5lbhlAvVQblUm5FE37-67 | file_path VARCHAR(255) |
| jc5lbhlAvVQblUm5FE37-70 | expiry_date DATE |
| jc5lbhlAvVQblUm5FE37-73 | is_current BOOLEAN |
| jc5lbhlAvVQblUm5FE37-76 | uploaded_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-80 | terms_acceptance |
| jc5lbhlAvVQblUm5FE37-82 | PK |
| jc5lbhlAvVQblUm5FE37-83 | acceptance_id UUID |
| jc5lbhlAvVQblUm5FE37-85 | FK |
| jc5lbhlAvVQblUm5FE37-86 | buyer_id UUID |
| jc5lbhlAvVQblUm5FE37-88 | FK |
| jc5lbhlAvVQblUm5FE37-89 | supplier_id UUID |
| jc5lbhlAvVQblUm5FE37-92 | document_type VARCHAR(14) |
| jc5lbhlAvVQblUm5FE37-95 | version VARCHAR(20) |
| jc5lbhlAvVQblUm5FE37-98 | accepted_at TIMESTAMPTZ |
| jc5lbhlAvVQblUm5FE37-106 | Role constraint: the same auth.users.id cannot occur in both buyer and supplier. Normalized email and mobile are unique across the roles. |
| jc5lbhlAvVQblUm5FE37-107 | Approval is displayed as Active (auto-approved); approval_status is not stored. |
| jc5lbhlAvVQblUm5FE37-108 | terms_acceptance: exactly one of buyer_id and supplier_id is set per row. Permit history is retained; a partial unique index permits only one |
| jc5lbhlAvVQblUm5FE37-109 | current permit per Supplier. Date of birth remains stored. |
| jc5lbhlAvVQblUm5FE37-110 | PK primary key \| FK foreign key \| UQ unique \| \|\| exactly one \| o\| zero or one \| o< zero or many \| \|< one or many \| [reference] fields are detailed on another tab |

## ERD - STORE AND CATALOG

**PDF:** pages 67–70. **draw.io page:** ERD - STORE AND CATALOG.

![ERD-02 — ERD - STORE AND CATALOG](assets/ERD-02_erd-store-and-catalog.png)

[Open PNG](assets/ERD-02_erd-store-and-catalog.png) · [Open scalable SVG](assets/ERD-02_erd-store-and-catalog.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - STORE AND CATALOG. **Image ID:** ERD-02.

### Image ERD-02 relationship map

**Diagram:** ERD - STORE AND CATALOG. **Image file:** `assets/ERD-02_erd-store-and-catalog.png`. **PDF image page:** 67. **draw.io page ID:** `xVWBD2r5CVI9WTF6EGy4`.

Cardinalities below preserve the endpoint symbols drawn in this detailed panel. “A per B” and “B per A” make the two directions explicit. Nullable recipient links still require the exactly-one-recipient rule across buyer_id and supplier_id.

| Relationship ID | A | A per B (drawn) | B | B per A (drawn) | Foreign-key relationship | draw.io connector ID |
| --- | --- | --- | --- | --- | --- | --- |
| ERD-02-R01 | supplier | exactly 1 | store | exactly 1 | store.supplier_id → supplier.supplier_id | VLlXv4iumhMeyQ0XXXMr-181 |
| ERD-02-R02 | store | exactly 1 | store_hours | 0 or more | store_hours.store_id → store.store_id | VLlXv4iumhMeyQ0XXXMr-182 |
| ERD-02-R03 | store | exactly 1 | product | 0 or more | product.store_id → store.store_id | VLlXv4iumhMeyQ0XXXMr-183 |
| ERD-02-R04 | store | exactly 1 | delivery_settings | 0 or 1 | delivery_settings.store_id → store.store_id | VLlXv4iumhMeyQ0XXXMr-184 |
| ERD-02-R05 | delivery_settings | exactly 1 | delivery_zone | 0 or more | delivery_zone.settings_id → delivery_settings.settings_id | VLlXv4iumhMeyQ0XXXMr-185 |

These are the source diagram symbols, not a claim that SQL foreign keys alone enforce minimum child counts or workflow timing. See the source explanation and Dictionary for conditional and cross-table rules.

### Source explanation and relationship tables

<!-- Source PDF page 67 -->

### Description:

The Store and Catalog ERD presents how Canvas Release 1 organizes a Supplier’s Store, optional operating hours, delivery and pickup settings, delivery zones, and products. It includes five application tables: store, store_hours, delivery_settings, delivery_zone, and product. The supplier table appears as a reference to identify the Store’s owner.

In the selected design, Supplier registration creates an unpublished Store using the entered store name. The Supplier then completes the required setup information before publication. Each Supplier owns one Store, and each product belongs to a specific Store.

### 1. supplier (Reference)

The supplier table is included to show Store ownership. Its profile attributes are explained in the Accounts ERD.

The supplier_id connects the Supplier to the store table. Each Store belongs to exactly one Supplier.

The unique constraint on store.supplier_id prevents a Supplier from owning multiple Stores.

Under the registration design shown, each successfully registered Supplier receives one unpublished Store record.

### 2. store

The store table contains the Store’s identity, address, contact information, presentation details, and publication status.

<!-- Source PDF page 68 -->

- store_id is the primary key identifying the Store.

- supplier_id is a foreign key identifying its owner. It is unique to enforce the one-Store-per- Supplier policy. ● store_name stores the name entered during Supplier registration.

- province, city_municipality, barangay, and street store the Store’s address.

- contact_number stores the Store’s contact number.

- description stores an optional Store description.

- logo_path stores the location of the optional uploaded logo.

- is_published identifies whether the Store is published.

- created_at and updated_at record when the Store was created and last modified.

The Store starts unpublished so the registered name can carry over to the setup form while other information is completed. Some setup fields may initially be empty, but the required information must be present before publication.

The current Store name is maintained in store.store_name. An order may separately retain a Store- name snapshot to preserve the name associated with that transaction.

Unpublishing the Store hides it and its products from the Buyer catalog. Existing orders remain available for the applicable order processes.

### 3. store_hours

The store_hours table stores optional operating hours for each day of the week.

- hours_id is the primary key identifying an operating-hours record.

- store_id is a foreign key identifying the Store.

- day_of_week identifies the day covered by the record.

- is_closed indicates whether the Store is closed that day.

- opening_time and closing_time store the operating period when the Store is open.

One Store can have multiple operating-hours records. However, UNIQUE (store_id, day_of_week) prevents duplicate records for the same Store and weekday.

For example, a Store can have one Monday record and one Tuesday record, but it cannot have two separate Monday records under this design. The fields must also be validated so the closed indicator and entered times are consistent.

Operating hours are optional, so a Store can exist without records in this table.

### 4. delivery_settings

The delivery_settings table stores the Store’s fulfillment options and preparation lead time.

- settings_id is the primary key identifying the settings record.

- store_id is a foreign key connecting the settings to the Store.

- lead_time_days stores the Supplier’s configured lead time.

- offers_delivery indicates whether delivery is offered.

- offers_pickup indicates whether pickup is offered.

- created_at and updated_at record when the settings were created and last modified.

<!-- Source PDF page 69 -->

The unique constraint on store_id allows at most one settings record per Store. A draft Store may initially have no settings record, but the required configuration must be completed before publication.

A Store can offer delivery, pickup, or both. Lead time must follow the required range of zero to 14 whole calendar days.

These settings also determine the applicable cash method during checkout. Delivery uses Cash on Delivery, while pickup uses Cash on Pickup. A separate payment-provider choice is unnecessary for Release 1.

### 5. delivery_zone

The delivery_zone table stores delivery coverage and fees under a Store’s delivery settings.

- zone_id is the primary key identifying a delivery zone.

- settings_id is a foreign key connecting the zone to its delivery settings.

- zone_name identifies the configured zone.

- service_areas stores the areas included in that zone.

- delivery_fee stores the fee applied to the zone.

One delivery-settings record can have several zones. For example, a Supplier can group nearby service areas into one zone and farther areas into another, each with its own fee.

Each selected service area must belong to only one zone within the same Store. Because service areas are stored as an array in this design, Canvas must validate that they do not overlap across that Store’s zones.

Draft settings or pickup-only settings may have no delivery zones. When delivery is offered, the required coverage and fees must be configured. Delivery fees must remain within the permitted range, and an explicit zero represents free delivery. A missing fee must not be interpreted as free delivery.

### 6. product

The product table stores the products offered by a Store.

- product_id is the primary key identifying the product.

- store_id is a foreign key identifying the Store selling it.

- name stores the product name.

- category and item_type classify the product.

- specifications stores structured product specifications using JSONB.

- sale_unit identifies the unit used when ordering.

- brand, condition, and country_of_origin provide additional product information.

- pieces_per_pack identifies how many pieces are included in one pack.

- description provides the product’s descriptive information.

- image_paths stores the locations of the uploaded product images.

- price_per_pack stores the Supplier’s selling price per pack.

- stock stores the currently available quantity in the product’s sale unit.

- max_deliverable_qty stores the applicable delivery quantity limit.

- status identifies the product’s listing state.

- created_at and updated_at record creation and modification times.

<!-- Source PDF page 70 -->

Each product belongs to exactly one Store, while one Store can have multiple products. The Supplier must complete the required Store setup before listing products.

Product validation includes the required specifications, permitted sale information, valid price and stock, and required images. Release 1 permits new products only. Individually sold items use one piece per pack.

Stock is not reserved or deducted when a Buyer adds an item to the cart or places an order. Canvas rechecks and deducts stock when the Supplier accepts the order. The delivery limit is checked separately from stock because an available quantity may exceed what the Supplier offers to deliver.

Product visibility depends on the Store’s publication status and the product’s listing state. Later product edits do not rewrite the snapshots saved in existing orders.

### Relationships and Cardinalities

| Relationship | Meaning |
| --- | --- |
| supplier to store | The diagram shows one Store per Supplier. Every Store belongs to exactly one Supplier. |
| store to store_hours | A Store can have zero or many operating-hours records. Each record belongs to one Store. |
| store to delivery_settings | A Store can have zero or one settings record during setup. Each settings record belongs to one Store. |
| delivery_settings to delivery_zone | One settings record can have zero or many zones. Each zone belongs to one settings record. Offering delivery requires the applicable zones to be configured. |
| store to product | A Store can have zero or many products. Each product belongs to exactly one Store. |

These relationships allow a newly registered Store to remain incomplete while unpublished. Publication checks enforce the required setup before the Store becomes available to Buyers.

### Canvas Release 1 ERD |  Cart and Checkout

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| VLlXv4iumhMeyQ0XXXMr-1 | Canvas Release 1 ERD \| 02 Store and Catalog |
| VLlXv4iumhMeyQ0XXXMr-2 | Registration creates an unpublished Store using the entered name • One Store per Supplier • Product publication uses completed Store setup |
| VLlXv4iumhMeyQ0XXXMr-4 | supplier [reference] |
| VLlXv4iumhMeyQ0XXXMr-6 | PK/FK |
| VLlXv4iumhMeyQ0XXXMr-7 | supplier_id UUID |
| VLlXv4iumhMeyQ0XXXMr-11 | store |
| VLlXv4iumhMeyQ0XXXMr-13 | PK |
| VLlXv4iumhMeyQ0XXXMr-14 | store_id UUID |
| VLlXv4iumhMeyQ0XXXMr-16 | FK UQ |
| VLlXv4iumhMeyQ0XXXMr-17 | supplier_id UUID |
| VLlXv4iumhMeyQ0XXXMr-20 | store_name VARCHAR(80) |
| VLlXv4iumhMeyQ0XXXMr-23 | province VARCHAR(100) |
| VLlXv4iumhMeyQ0XXXMr-26 | city_municipality VARCHAR(100) |
| VLlXv4iumhMeyQ0XXXMr-29 | barangay VARCHAR(100) |
| VLlXv4iumhMeyQ0XXXMr-32 | street VARCHAR(255) |
| VLlXv4iumhMeyQ0XXXMr-35 | contact_number VARCHAR(13) |
| VLlXv4iumhMeyQ0XXXMr-38 | description VARCHAR(500) |
| VLlXv4iumhMeyQ0XXXMr-41 | logo_path VARCHAR(255) |
| VLlXv4iumhMeyQ0XXXMr-44 | is_published BOOLEAN |
| VLlXv4iumhMeyQ0XXXMr-47 | created_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-50 | updated_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-54 | store_hours |
| VLlXv4iumhMeyQ0XXXMr-56 | PK |
| VLlXv4iumhMeyQ0XXXMr-57 | hours_id UUID |
| VLlXv4iumhMeyQ0XXXMr-59 | FK |
| VLlXv4iumhMeyQ0XXXMr-60 | store_id UUID |
| VLlXv4iumhMeyQ0XXXMr-63 | day_of_week VARCHAR(3) |
| VLlXv4iumhMeyQ0XXXMr-66 | is_closed BOOLEAN |
| VLlXv4iumhMeyQ0XXXMr-69 | opening_time TIME |
| VLlXv4iumhMeyQ0XXXMr-72 | closing_time TIME |
| VLlXv4iumhMeyQ0XXXMr-74 | UNIQUE (store_id, day_of_week) |
| VLlXv4iumhMeyQ0XXXMr-77 | product |
| VLlXv4iumhMeyQ0XXXMr-79 | PK |
| VLlXv4iumhMeyQ0XXXMr-80 | product_id UUID |
| VLlXv4iumhMeyQ0XXXMr-82 | FK |
| VLlXv4iumhMeyQ0XXXMr-83 | store_id UUID |
| VLlXv4iumhMeyQ0XXXMr-86 | name VARCHAR(150) |
| VLlXv4iumhMeyQ0XXXMr-89 | category VARCHAR(50) |
| VLlXv4iumhMeyQ0XXXMr-92 | item_type VARCHAR(50) |
| VLlXv4iumhMeyQ0XXXMr-95 | specifications JSONB |
| VLlXv4iumhMeyQ0XXXMr-98 | sale_unit VARCHAR(30) |
| VLlXv4iumhMeyQ0XXXMr-101 | brand VARCHAR(50) |
| VLlXv4iumhMeyQ0XXXMr-104 | condition VARCHAR(3) |
| VLlXv4iumhMeyQ0XXXMr-107 | country_of_origin VARCHAR(56) |
| VLlXv4iumhMeyQ0XXXMr-110 | pieces_per_pack INTEGER |
| VLlXv4iumhMeyQ0XXXMr-113 | description VARCHAR(2000) |
| VLlXv4iumhMeyQ0XXXMr-116 | image_paths TEXT[] |
| VLlXv4iumhMeyQ0XXXMr-119 | price_per_pack NUMERIC(10,2) |
| VLlXv4iumhMeyQ0XXXMr-122 | stock INTEGER |
| VLlXv4iumhMeyQ0XXXMr-125 | max_deliverable_qty INTEGER |
| VLlXv4iumhMeyQ0XXXMr-128 | status VARCHAR(12) |
| VLlXv4iumhMeyQ0XXXMr-131 | created_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-134 | updated_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-138 | delivery_settings |
| VLlXv4iumhMeyQ0XXXMr-140 | PK |
| VLlXv4iumhMeyQ0XXXMr-141 | settings_id UUID |
| VLlXv4iumhMeyQ0XXXMr-143 | FK UQ |
| VLlXv4iumhMeyQ0XXXMr-144 | store_id UUID |
| VLlXv4iumhMeyQ0XXXMr-147 | lead_time_days SMALLINT |
| VLlXv4iumhMeyQ0XXXMr-150 | offers_delivery BOOLEAN |
| VLlXv4iumhMeyQ0XXXMr-153 | offers_pickup BOOLEAN |
| VLlXv4iumhMeyQ0XXXMr-156 | created_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-159 | updated_at TIMESTAMPTZ |
| VLlXv4iumhMeyQ0XXXMr-163 | delivery_zone |
| VLlXv4iumhMeyQ0XXXMr-165 | PK |
| VLlXv4iumhMeyQ0XXXMr-166 | zone_id UUID |
| VLlXv4iumhMeyQ0XXXMr-168 | FK |
| VLlXv4iumhMeyQ0XXXMr-169 | settings_id UUID |
| VLlXv4iumhMeyQ0XXXMr-172 | zone_name VARCHAR(50) |
| VLlXv4iumhMeyQ0XXXMr-175 | service_areas TEXT[] |
| VLlXv4iumhMeyQ0XXXMr-178 | delivery_fee NUMERIC(10,2) |
| VLlXv4iumhMeyQ0XXXMr-186 | store.supplier_id is UNIQUE. Store name is saved in store.store_name with case-insensitive uniqueness; order.store_name is an immutable transaction snapshot. Nullable setup |
| VLlXv4iumhMeyQ0XXXMr-187 | fields are required before publication. store_hours is optional, with UNIQUE(store_id, day_of_week). Zone names are unique per delivery-settings record, ignoring case. |
| VLlXv4iumhMeyQ0XXXMr-188 | At most one delivery_settings row per Store. Delivery requires one or more zones; each selected service area belongs to one zone for that Store. Draft setup may be incomplete. |
| VLlXv4iumhMeyQ0XXXMr-189 | PK primary key \| FK foreign key \| UQ unique \| \|\| exactly one \| o\| zero or one \| o< zero or many \| \|< one or many \| [reference] fields are detailed on another tab |

## ERD - CART AND CHECKOUT

**PDF:** pages 71–75. **draw.io page:** ERD - CART AND CHECKOUT.

![ERD-03 — ERD - CART AND CHECKOUT](assets/ERD-03_erd-cart-and-checkout.png)

[Open PNG](assets/ERD-03_erd-cart-and-checkout.png) · [Open scalable SVG](assets/ERD-03_erd-cart-and-checkout.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - CART AND CHECKOUT. **Image ID:** ERD-03.

### Image ERD-03 relationship map

**Diagram:** ERD - CART AND CHECKOUT. **Image file:** `assets/ERD-03_erd-cart-and-checkout.png`. **PDF image page:** 71. **draw.io page ID:** `hzf8Xq9jgJAOsIs0sgGT`.

Cardinalities below preserve the endpoint symbols drawn in this detailed panel. “A per B” and “B per A” make the two directions explicit. Nullable recipient links still require the exactly-one-recipient rule across buyer_id and supplier_id.

| Relationship ID | A | A per B (drawn) | B | B per A (drawn) | Foreign-key relationship | draw.io connector ID |
| --- | --- | --- | --- | --- | --- | --- |
| ERD-03-R01 | buyer | exactly 1 | order | 0 or more | order.buyer_id → buyer.buyer_id | fZZg96_t5BVQ16X6kUwD-222 |
| ERD-03-R02 | store | exactly 1 | order | 0 or more | order.store_id → store.store_id | fZZg96_t5BVQ16X6kUwD-223 |
| ERD-03-R03 | delivery_address | 0 or 1 | order | 0 or more | order.address_id → delivery_address.address_id | fZZg96_t5BVQ16X6kUwD-224 |
| ERD-03-R04 | buyer | exactly 1 | cart_item | 0 or more | cart_item.buyer_id → buyer.buyer_id | fZZg96_t5BVQ16X6kUwD-225 |
| ERD-03-R05 | buyer | exactly 1 | delivery_address | 0 or more | delivery_address.buyer_id → buyer.buyer_id | fZZg96_t5BVQ16X6kUwD-226 |
| ERD-03-R06 | product | exactly 1 | cart_item | 0 or more | cart_item.product_id → product.product_id | fZZg96_t5BVQ16X6kUwD-227 |
| ERD-03-R07 | order | exactly 1 | order_item | 1 or more | order_item.order_id → order.order_id | fZZg96_t5BVQ16X6kUwD-228 |
| ERD-03-R08 | product | exactly 1 | order_item | 0 or more | order_item.product_id → product.product_id | fZZg96_t5BVQ16X6kUwD-229 |

These are the source diagram symbols, not a claim that SQL foreign keys alone enforce minimum child counts or workflow timing. See the source explanation and Dictionary for conditional and cross-table rules.

### Source explanation and relationship tables

<!-- Source PDF page 71 -->

### Description:

The Cart and Checkout ERD presents how Canvas Release 1 stores Buyers’ delivery addresses, selected cart items, placed orders, and purchased product lines. It contains four main tables: delivery_address,

cart_item, order, and order_item. The buyer, store, and product tables appear as references to show ownership and product relationships.

Cart records represent purchase selections before checkout. After successful placement, Canvas creates a separate order for each Supplier and saves the agreed purchase details as snapshots. Stock is checked during placement but deducted only when the Supplier accepts the order.

### 1. buyer, store, and product (References)

These reference tables connect checkout records to the accounts and catalog information explained in the earlier ERD sections.

- buyer.buyer_id identifies the owner of saved addresses, cart items, and orders.

<!-- Source PDF page 72 -->

- store.store_id identifies the Store responsible for fulfilling an order.

- product.product_id identifies the product selected in a cart item or purchased through an order item.

Each order belongs to one Buyer and one Store. Each cart item belongs to one Buyer and references one product.

### 2. delivery_address

The delivery_address table stores the addresses saved by a Buyer.

- address_id is the primary key identifying the saved address.

- buyer_id is a foreign key identifying its owner.

- province, city_municipality, barangay, and street store the address components.

- created_at and updated_at record when the address was created and last modified.

One Buyer can save multiple addresses. Each address belongs to exactly one Buyer and can be used for multiple delivery orders.

During checkout, Canvas checks that the selected address belongs to the Buyer and is eligible for the Store’s delivery service. Pickup orders do not require a delivery address.

A delivery order also retains its own address copy. Changing a saved address later must not change the delivery information already agreed for an existing order.

### 3. cart_item

The cart_item table stores a Buyer’s selected product and quantity before order placement.

- cart_item_id is the primary key identifying the cart record.

- buyer_id is a foreign key identifying the Buyer.

- product_id is a foreign key identifying the selected product.

- quantity stores the selected number of sale units.

- price_when_added stores the product price when it was added.

- created_at and updated_at record when the item was added and last changed.

The composite constraint UNIQUE (buyer_id, product_id) allows only one cart row for a particular Buyer and product. The same Buyer can still select multiple different products, and the same product can appear in different Buyers’ carts.

The addition-time price allows Canvas to identify later price changes. Before placement, the system displays changed prices and obtains the required acknowledgment. Quantities and eligibility are checked against current product information.

Cart items do not represent confirmed orders and do not reserve or deduct stock.

### 4. order

The order table stores the main information for each successfully placed Supplier order. Its attributes are grouped below according to their purpose.

<!-- Source PDF page 73 -->

### 4.1 Order Identity and Ownership

- order_id is the primary key identifying the order.

- buyer_id identifies the Buyer who placed it.

- store_id identifies the Store responsible for fulfillment.

- address_id optionally references the selected saved delivery address.

- order_number provides a unique order reference for display.

Each order belongs to one Buyer and one Store. A checkout containing products from several Suppliers therefore creates separate orders.

### 4.2 Checkout Grouping and Duplicate Prevention

- checkout_id groups the separate Supplier orders created through the same checkout.

- idempotency_key identifies a placement request so retrying it does not create duplicate orders.

The checkout_id is a grouping identifier, not a foreign key to a separate checkout table in this diagram.

The composite constraint UNIQUE (buyer_id, idempotency_key, store_id) prevents the same Buyer’s placement request from creating another order for the same Store. It still allows that request to create separate orders for different Stores.

### 4.3 Fulfillment and Contact Snapshots

- fulfillment_method identifies delivery or pickup.

- recipient_name and recipient_mobile preserve the Buyer account details used for the order.

- delivery_address_copy preserves the delivery address where applicable.

- store_name preserves the Store name associated with the transaction.

- lead_time_days preserves the agreed lead time.

These snapshots keep the placed order accurate when account information, saved addresses, Store details, or fulfillment settings change later.

The recipient details come from the Buyer’s account rather than a separately entered recipient profile. The Store name in this table is a transaction snapshot; the current Store name remains maintained in store.

### 4.4 Financial Totals

- subtotal stores the combined order-item amount.

- delivery_fee stores the applicable delivery charge.

- total_amount stores the final amount due.

Canvas calculates and validates these amounts on the server. The subtotal comes from the purchased item lines, and the applicable fee is included in the total.

Payment status is maintained separately in the payment table shown in the payment ERD.

### 4.5 Status, Reasons, and Agreement Versions

<!-- Source PDF page 74 -->

- order_status stores the order’s current stage.

- status_reason records an applicable explanation for an outcome.

- cancel_reason stores the Buyer’s optional cancellation reason.

- failure_side records the applicable final Buyer-side or Supplier-side outcome classification, or no attributed failure. ● terms_version and privacy_notice_version preserve the accepted document versions associated with placement.

The agreement-version snapshots connect the transaction to the versions accepted when it was placed. The separate terms_acceptance table retains the user’s acceptance history.

The failure classification supports the applicable private counting rules. It must not create repeated counts when the same action is retried.

### 4.6 Order Timestamps and Deadlines

- placed_at records successful placement.

- accepted_at records Supplier acceptance.

- declined_at records a decline.

- cancelled_at records cancellation.

- ready_by_deadline stores the preparation deadline.

- ready_at records when the order becomes ready.

- out_for_delivery_at records dispatch.

- delivered_at records successful delivery or pickup handover.

- completed_at records completion.

- completion_type distinguishes Buyer-confirmed completion from automatic completion.

- created_at and updated_at record creation and modification of the database record.

These fields are populated when the corresponding events occur. An order does not need every outcome timestamp because it follows only the applicable path.

Despite its name, delivered_at covers both delivery and pickup handover in this design. It starts the applicable receipt-confirmation and reporting periods and is recorded only after the full-payment requirement is satisfied.

### 4.7 Stock Movement Tracking

- stock_deducted_at records when acceptance-related stock deduction occurred.

- stock_restored_at records when previously deducted stock was restored under an eligible cancellation or restock action.

These fields help prevent repeated inventory effects. Stock restoration requires an earlier deduction, and repeating an action must not deduct or restore the same quantities again.

### 5. order_item

The order_item table stores the individual purchased lines within an order.

- order_item_id is the primary key identifying the line.

- order_id is a foreign key identifying its order.

<!-- Source PDF page 75 -->

- product_id is a foreign key identifying the purchased product.

- product_name preserves the product name at placement.

- specifications preserves an immutable snapshot containing the purchased product’s specifications, sale unit, and pieces per pack at order placement. Later product edits do not change this snapshot. ● quantity stores the ordered number of sale units.

- price_per_pack preserves the agreed price.

- line_total stores the amount for that line.

- stock_entered optionally records the actual stock reported for a short item during an Out of stock decline.

Each placed order contains at least one order item. Each item belongs to exactly one order and references one product.

Product names, specifications, quantities, and prices are retained as purchase snapshots. Later catalog edits must not rewrite these historical details.

The stock_entered field is used only for the applicable short-stock decline. It records an actual available quantity below the ordered quantity. It is not the quantity deducted during successful acceptance.

### Relationships and Cardinalities

| Relationship | Meaning |
| --- | --- |
| buyer to delivery_address | A Buyer can have zero or many saved addresses. Each address belongs to one Buyer. |
| buyer to cart_item | A Buyer can have zero or many cart items. Each cart item belongs to one Buyer. |
| product to cart_item | A product can appear in zero or many cart items. Each cart item references one product. |
| buyer to order | A Buyer can place zero or many orders. Each order belongs to one Buyer. |
| store to order | A Store can receive zero or many orders. Each order belongs to one Store. |
| delivery_address to order | An address can be referenced by multiple orders. An order has zero or one saved-address reference, depending on fulfillment. |
| order to order_item | Each placed order contains one or more items. Each item belongs to one order. |
| product to order_item | A product can appear in zero or many purchased lines. Each line references one product. |

Canvas must also enforce rules that foreign keys alone cannot establish. The selected address must belong to the ordering Buyer, every purchased product must belong to the order’s Store, and successful placement must save the order together with its required item lines.

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| fZZg96_t5BVQ16X6kUwD-1 | Canvas Release 1 ERD \| 03 Cart and Checkout |
| fZZg96_t5BVQ16X6kUwD-2 | All Order and Order Item attributes are shown • One checkout groups separate Supplier Orders • Stock is deducted only when accepted |
| fZZg96_t5BVQ16X6kUwD-4 | buyer [reference] |
| fZZg96_t5BVQ16X6kUwD-6 | PK/FK |
| fZZg96_t5BVQ16X6kUwD-7 | buyer_id UUID |
| fZZg96_t5BVQ16X6kUwD-11 | store [reference] |
| fZZg96_t5BVQ16X6kUwD-13 | PK |
| fZZg96_t5BVQ16X6kUwD-14 | store_id UUID |
| fZZg96_t5BVQ16X6kUwD-18 | delivery_address |
| fZZg96_t5BVQ16X6kUwD-20 | PK |
| fZZg96_t5BVQ16X6kUwD-21 | address_id UUID |
| fZZg96_t5BVQ16X6kUwD-23 | FK |
| fZZg96_t5BVQ16X6kUwD-24 | buyer_id UUID |
| fZZg96_t5BVQ16X6kUwD-27 | province VARCHAR(100) |
| fZZg96_t5BVQ16X6kUwD-30 | city_municipality VARCHAR(100) |
| fZZg96_t5BVQ16X6kUwD-33 | barangay VARCHAR(100) |
| fZZg96_t5BVQ16X6kUwD-36 | street VARCHAR(255) |
| fZZg96_t5BVQ16X6kUwD-39 | created_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-42 | updated_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-46 | order |
| fZZg96_t5BVQ16X6kUwD-48 | PK |
| fZZg96_t5BVQ16X6kUwD-49 | order_id UUID |
| fZZg96_t5BVQ16X6kUwD-51 | FK |
| fZZg96_t5BVQ16X6kUwD-52 | buyer_id UUID |
| fZZg96_t5BVQ16X6kUwD-54 | FK |
| fZZg96_t5BVQ16X6kUwD-55 | store_id UUID |
| fZZg96_t5BVQ16X6kUwD-57 | FK |
| fZZg96_t5BVQ16X6kUwD-58 | address_id UUID |
| fZZg96_t5BVQ16X6kUwD-61 | checkout_id UUID |
| fZZg96_t5BVQ16X6kUwD-64 | idempotency_key VARCHAR(64) |
| fZZg96_t5BVQ16X6kUwD-66 | UQ |
| fZZg96_t5BVQ16X6kUwD-67 | order_number VARCHAR(32) |
| fZZg96_t5BVQ16X6kUwD-70 | fulfillment_method VARCHAR(8) |
| fZZg96_t5BVQ16X6kUwD-73 | recipient_name VARCHAR(100) |
| fZZg96_t5BVQ16X6kUwD-76 | recipient_mobile VARCHAR(13) |
| fZZg96_t5BVQ16X6kUwD-79 | delivery_address_copy TEXT |
| fZZg96_t5BVQ16X6kUwD-82 | store_name VARCHAR(80) |
| fZZg96_t5BVQ16X6kUwD-85 | lead_time_days SMALLINT |
| fZZg96_t5BVQ16X6kUwD-88 | subtotal NUMERIC(16,2) |
| fZZg96_t5BVQ16X6kUwD-91 | delivery_fee NUMERIC(10,2) |
| fZZg96_t5BVQ16X6kUwD-94 | total_amount NUMERIC(16,2) |
| fZZg96_t5BVQ16X6kUwD-97 | order_status VARCHAR(27) |
| fZZg96_t5BVQ16X6kUwD-100 | status_reason VARCHAR(200) |
| fZZg96_t5BVQ16X6kUwD-103 | cancel_reason VARCHAR(18) |
| fZZg96_t5BVQ16X6kUwD-106 | failure_side VARCHAR(8) |
| fZZg96_t5BVQ16X6kUwD-109 | terms_version VARCHAR(20) |
| fZZg96_t5BVQ16X6kUwD-112 | privacy_notice_version VARCHAR(20) |
| fZZg96_t5BVQ16X6kUwD-115 | placed_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-118 | accepted_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-121 | declined_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-124 | cancelled_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-127 | ready_by_deadline TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-130 | ready_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-133 | out_for_delivery_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-136 | delivered_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-139 | completed_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-142 | completion_type VARCHAR(16) |
| fZZg96_t5BVQ16X6kUwD-145 | stock_deducted_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-148 | stock_restored_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-151 | created_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-154 | updated_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-156 | UNIQUE (buyer_id, idempotency_key, store_id) |
| fZZg96_t5BVQ16X6kUwD-159 | cart_item |
| fZZg96_t5BVQ16X6kUwD-161 | PK |
| fZZg96_t5BVQ16X6kUwD-162 | cart_item_id UUID |
| fZZg96_t5BVQ16X6kUwD-164 | FK |
| fZZg96_t5BVQ16X6kUwD-165 | buyer_id UUID |
| fZZg96_t5BVQ16X6kUwD-167 | FK |
| fZZg96_t5BVQ16X6kUwD-168 | product_id UUID |
| fZZg96_t5BVQ16X6kUwD-171 | quantity INTEGER |
| fZZg96_t5BVQ16X6kUwD-174 | price_when_added NUMERIC(10,2) |
| fZZg96_t5BVQ16X6kUwD-177 | created_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-180 | updated_at TIMESTAMPTZ |
| fZZg96_t5BVQ16X6kUwD-182 | UNIQUE (buyer_id, product_id) |
| fZZg96_t5BVQ16X6kUwD-185 | product [reference] |
| fZZg96_t5BVQ16X6kUwD-187 | PK |
| fZZg96_t5BVQ16X6kUwD-188 | product_id UUID |
| fZZg96_t5BVQ16X6kUwD-192 | order_item |
| fZZg96_t5BVQ16X6kUwD-194 | PK |
| fZZg96_t5BVQ16X6kUwD-195 | order_item_id UUID |
| fZZg96_t5BVQ16X6kUwD-197 | FK |
| fZZg96_t5BVQ16X6kUwD-198 | order_id UUID |
| fZZg96_t5BVQ16X6kUwD-200 | FK |
| fZZg96_t5BVQ16X6kUwD-201 | product_id UUID |
| fZZg96_t5BVQ16X6kUwD-204 | product_name VARCHAR(150) |
| fZZg96_t5BVQ16X6kUwD-207 | specifications JSONB |
| fZZg96_t5BVQ16X6kUwD-210 | quantity INTEGER |
| fZZg96_t5BVQ16X6kUwD-213 | price_per_pack NUMERIC(10,2) |
| fZZg96_t5BVQ16X6kUwD-216 | line_total NUMERIC(16,2) |
| fZZg96_t5BVQ16X6kUwD-219 | stock_entered INTEGER |
| fZZg96_t5BVQ16X6kUwD-230 | delivery_address is optional for pickup; a delivery order keeps its locked address copy. Cart uniqueness: (buyer_id, product_id). idempotency_key deduplicates placement per |
| fZZg96_t5BVQ16X6kUwD-231 | Buyer and Store; checkout_id is a grouping identifier, not an FK. |
| fZZg96_t5BVQ16X6kUwD-232 | Each placed Order has at least one Order Item. Every line belongs to one Order and one Product. Product and price snapshots remain fixed. Order totals, payment assignment |
| fZZg96_t5BVQ16X6kUwD-233 | and stock changes are validated on the server. The immutable order_item.specifications JSONB snapshot contains product_specs, sale_unit and pieces_per_pack. Historical |
| fZZg96_t5BVQ16X6kUwD-234 | events are detailed on tab 04. |
| fZZg96_t5BVQ16X6kUwD-235 | PK primary key \| FK foreign key \| UQ unique \| \|\| exactly one \| o\| zero or one \| o< zero or many \| \|< one or many \| [reference] fields are detailed on another tab |

## ERD - CASH AND FULFILLMENT

**PDF:** pages 76–79. **draw.io page:** ERD - CASH AND FULFILLMENT.

![ERD-04 — ERD - CASH AND FULFILLMENT](assets/ERD-04_erd-cash-and-fulfillment.png)

[Open PNG](assets/ERD-04_erd-cash-and-fulfillment.png) · [Open scalable SVG](assets/ERD-04_erd-cash-and-fulfillment.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - CASH AND FULFILLMENT. **Image ID:** ERD-04.

### Image ERD-04 relationship map

**Diagram:** ERD - CASH AND FULFILLMENT. **Image file:** `assets/ERD-04_erd-cash-and-fulfillment.png`. **PDF image page:** 76. **draw.io page ID:** `dwNByzYQKAp-yfj7lnPg`.

Cardinalities below preserve the endpoint symbols drawn in this detailed panel. “A per B” and “B per A” make the two directions explicit. Nullable recipient links still require the exactly-one-recipient rule across buyer_id and supplier_id.

| Relationship ID | A | A per B (drawn) | B | B per A (drawn) | Foreign-key relationship | draw.io connector ID |
| --- | --- | --- | --- | --- | --- | --- |
| ERD-04-R01 | order | exactly 1 | payment | exactly 1 | payment.order_id → order.order_id | EN9yZwlR00AkWq7pOb4D-135 |
| ERD-04-R02 | order | exactly 1 | cash_collection | 0 or 1 | cash_collection.order_id → order.order_id | EN9yZwlR00AkWq7pOb4D-136 |
| ERD-04-R03 | order | exactly 1 | cancellation_request | 0 or 1 | cancellation_request.order_id → order.order_id | EN9yZwlR00AkWq7pOb4D-137 |
| ERD-04-R04 | order | exactly 1 | order_event | 0 or more | order_event.order_id → order.order_id | EN9yZwlR00AkWq7pOb4D-138 |
| ERD-04-R05 | order_event | 0 or more | auth.users | 0 or 1 | order_event.actor_id → auth.users.id | EN9yZwlR00AkWq7pOb4D-139 |

These are the source diagram symbols, not a claim that SQL foreign keys alone enforce minimum child counts or workflow timing. See the source explanation and Dictionary for conditional and cross-table rules.

### Source explanation and relationship tables

<!-- Source PDF page 76 -->

### Canvas Release 1 ERD |  Fulfillment and Cash

Description: The Fulfillment and Cash ERD presents how Canvas Release 1 records payment information, successful cash collections, cancellation requests, and order event history. It contains four application tables: payment, cash_collection, cancellation_request, and order_event. The order and auth.users tables appear as references.

Canvas supports Cash on Delivery and Cash on Pickup. Before recording a successful handover, the retained cash must equal the exact amount due. An unsuccessful payment attempt leaves the payment Unpaid and does not create a successful cash collection record.

### 1. order

The order table represents the Supplier order being paid, fulfilled, cancelled, or recorded in event history.

Its primary key, order_id, connects the order to its payment, possible successful cash collection, optional cancellation request, and event records.

<!-- Source PDF page 77 -->

These records have different purposes. Payment describes the amount due and payment status, cash collection records a successful cash transaction, and a cancellation request records the Buyer’s request and its outcome. Event history  records individual actions or attempts over time.

### 2. payment

The payment table stores the payment information for a Supplier order.

- payment_id is the primary key identifying the payment record.

- order_id is a unique foreign key identifying the associated order.

- payment_method stores the assigned Cash on Delivery or Cash on Pickup method.

- amount_due stores the exact amount payable for the order.

- status identifies whether payment is Unpaid or Paid.

- paid_at records when full payment was successfully recorded.

- created_at and updated_at record creation and modification times.

Each successfully placed order has one payment record. The unique constraint on order_id prevents multiple payment records for the same order.

Canvas assigns the method from the fulfillment type. Delivery uses Cash on Delivery, while pickup uses Cash on Pickup. The amount due must match the order’s total.

Payment begins as Unpaid. It becomes Paid only after Canvas validates the full retained cash amount. Order status remains separate, so a Paid order may still be Awaiting Buyer Confirmation.

### 3. cash_collection

The cash_collection table stores a successful cash collection for an order.

- collection_id is the primary key identifying the collection.

- order_id is a unique foreign key identifying the order paid.

- cash_received records the amount handed to the Supplier.

- change_given records the amount returned to the Buyer.

- collected_at records when the successful collection occurred.

An order can have zero or one successful collection record. There is no collection record while payment remains unsuccessful or has not yet occurred.

Canvas validates the following relationship before marking payment Paid and recording successful handover:

### Cash received − Change given = Amount due

For example, if an order costs ₱1,250 and the Buyer gives ₱1,500, the Supplier records ₱250 change. The retained ₱1,250 matches the amount due.

Both payment and cash_collection connect through the same order_id. This design does not require

a separate payment_id foreign key in cash_collection.

<!-- Source PDF page 78 -->

The unique order reference helps prevent duplicate successful collections. The implementation must also save the collection, Paid status, and applicable handover updates consistently.

### 4. cancellation_request

The cancellation_request table stores an eligible Buyer request to cancel an already accepted order.

- request_id is the primary key identifying the request.

- order_id is a unique foreign key identifying the affected order.

- reason stores the Buyer’s selected reason when provided.

- status records whether the request is pending or has reached an applicable outcome.

- requested_at records when the request was submitted.

- answered_at records when the response or automatic outcome was determined.

- ready_by_remaining preserves the remaining preparation time when the request pauses the ready-by clock.

An order can have zero or one cancellation request. The unique constraint on order_id enforces the one-request-per-order policy.

Before Supplier acceptance, direct Buyer cancellation updates the order without requiring this record. After acceptance and before Ready, Canvas saves a request and waits for the Supplier’s response.

A pending request pauses the preparation deadline and blocks the applicable fulfillment actions. If rejected, preparation resumes using the remaining time. If accepted, Canvas cancels the order and restores previously deducted stock once. An unanswered request is treated as accepted after 24 hours.

### 5. order_event

The order_event table retains individual actions, status transitions, and attempts associated with an order.

- event_id is the primary key identifying the event.

- order_id is a foreign key identifying the affected order.

- event_type identifies the action or event recorded.

- actor_id optionally references the authenticated user responsible.

- actor_role records the role associated with the action.

- from_status and to_status record the previous and resulting order statuses when applicable.

- attempt_number identifies the applicable delivery attempt.

- reason_code stores a structured reason.

- failure_side records the applicable Buyer-side, Supplier-side, or unattributed event classification. ● details stores additional explanatory information.

- occurred_at records when the event occurred.

- event_key identifies an event for duplicate prevention within the order.

One order can have multiple event records. An authenticated user can be associated with multiple events. Automatically generated events may leave actor_id empty.

<!-- Source PDF page 79 -->

Not every event changes an order’s status. For example, a payment-short attempt can be recorded while the payment remains Unpaid. Event-level failure information also does not automatically mean that a final private failure count should be assigned to the order.

The composite constraint UNIQUE (order_id, event_key) prevents duplicate recording of the same event for an order.

The partial unique constraint on order_id and attempt_number applies only when event_type =

'delivery_failed'. It prevents duplicate recording of the same numbered delivery failure. Pickup payment-short attempts do not use delivery retry numbering.

Event records and their related order updates are saved in the same transaction so that the history agrees with the current order state.

### Relationships and Cardinalities

| Relationship | Meaning |
| --- | --- |
| order to payment | Each placed order has one payment record. Each payment belongs to one order. |
| order to cash_collection | An order can have zero or one successful collection. Each collection belongs to one order. |
| order to cancellation_request | An order can have zero or one request. Each request belongs to one order. |
| order to order_event | An order can have zero or many events. Each event belongs to exactly one order. |
| auth.users to order_event | An account can be associated with multiple events. Each event has zero or one authenticated actor. |

order to payment Each placed order has one payment record. Each payment belongs to one order.

order to cash_collection An order can have zero or one successful collection. Each collection belongs to one order.

order to order_event An order can have zero or many events. Each event belongs to exactly one order.

auth.users to order_event An account can be associated with multiple events. Each event has zero or one authenticated actor.

### Insufficient Payment Handling

When the Buyer cannot pay in full, Canvas prevents handover, leaves the payment Unpaid, and saves no successful cash_collection record.

An unsuccessful payment attempt is stored in order_event. A delivery payment shortage follows the applicable failed-delivery rules. A pickup payment shortage is recorded without using delivery retry numbering. Payment remains Unpaid, and no successful cash collection or handover is recorded.

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| EN9yZwlR00AkWq7pOb4D-1 | Canvas Release 1 ERD \| 04 Fulfillment and Cash |
| EN9yZwlR00AkWq7pOb4D-2 | Cash on delivery and cash on pickup only • Full retained cash must equal amount due before Paid and successful hand-over |
| EN9yZwlR00AkWq7pOb4D-4 | order [reference] |
| EN9yZwlR00AkWq7pOb4D-6 | PK |
| EN9yZwlR00AkWq7pOb4D-7 | order_id UUID |
| EN9yZwlR00AkWq7pOb4D-11 | payment |
| EN9yZwlR00AkWq7pOb4D-13 | PK |
| EN9yZwlR00AkWq7pOb4D-14 | payment_id UUID |
| EN9yZwlR00AkWq7pOb4D-16 | FK UQ |
| EN9yZwlR00AkWq7pOb4D-17 | order_id UUID |
| EN9yZwlR00AkWq7pOb4D-20 | payment_method VARCHAR(16) |
| EN9yZwlR00AkWq7pOb4D-23 | amount_due NUMERIC(16,2) |
| EN9yZwlR00AkWq7pOb4D-26 | status VARCHAR(6) |
| EN9yZwlR00AkWq7pOb4D-29 | paid_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-32 | created_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-35 | updated_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-39 | cash_collection |
| EN9yZwlR00AkWq7pOb4D-41 | PK |
| EN9yZwlR00AkWq7pOb4D-42 | collection_id UUID |
| EN9yZwlR00AkWq7pOb4D-44 | FK UQ |
| EN9yZwlR00AkWq7pOb4D-45 | order_id UUID |
| EN9yZwlR00AkWq7pOb4D-48 | cash_received NUMERIC(16,2) |
| EN9yZwlR00AkWq7pOb4D-51 | change_given NUMERIC(16,2) |
| EN9yZwlR00AkWq7pOb4D-54 | collected_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-58 | cancellation_request |
| EN9yZwlR00AkWq7pOb4D-60 | PK |
| EN9yZwlR00AkWq7pOb4D-61 | request_id UUID |
| EN9yZwlR00AkWq7pOb4D-63 | FK UQ |
| EN9yZwlR00AkWq7pOb4D-64 | order_id UUID |
| EN9yZwlR00AkWq7pOb4D-67 | reason VARCHAR(18) |
| EN9yZwlR00AkWq7pOb4D-70 | status VARCHAR(13) |
| EN9yZwlR00AkWq7pOb4D-73 | requested_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-76 | answered_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-79 | ready_by_remaining INTERVAL |
| EN9yZwlR00AkWq7pOb4D-83 | order_event |
| EN9yZwlR00AkWq7pOb4D-85 | PK |
| EN9yZwlR00AkWq7pOb4D-86 | event_id UUID |
| EN9yZwlR00AkWq7pOb4D-88 | FK |
| EN9yZwlR00AkWq7pOb4D-89 | order_id UUID |
| EN9yZwlR00AkWq7pOb4D-92 | event_type VARCHAR(40) |
| EN9yZwlR00AkWq7pOb4D-94 | FK |
| EN9yZwlR00AkWq7pOb4D-95 | actor_id UUID |
| EN9yZwlR00AkWq7pOb4D-98 | actor_role VARCHAR(8) |
| EN9yZwlR00AkWq7pOb4D-101 | from_status VARCHAR(27) |
| EN9yZwlR00AkWq7pOb4D-104 | to_status VARCHAR(27) |
| EN9yZwlR00AkWq7pOb4D-107 | attempt_number SMALLINT |
| EN9yZwlR00AkWq7pOb4D-110 | reason_code VARCHAR(40) |
| EN9yZwlR00AkWq7pOb4D-113 | failure_side VARCHAR(8) |
| EN9yZwlR00AkWq7pOb4D-116 | details TEXT |
| EN9yZwlR00AkWq7pOb4D-119 | occurred_at TIMESTAMPTZ |
| EN9yZwlR00AkWq7pOb4D-122 | event_key VARCHAR(100) |
| EN9yZwlR00AkWq7pOb4D-124 | UNIQUE (order_id, event_key) |
| EN9yZwlR00AkWq7pOb4D-125 | PARTIAL UNIQUE (order_id, attempt_number) |
| EN9yZwlR00AkWq7pOb4D-126 | WHERE event_type = 'delivery_failed' |
| EN9yZwlR00AkWq7pOb4D-129 | auth.users [reference] |
| EN9yZwlR00AkWq7pOb4D-131 | PK |
| EN9yZwlR00AkWq7pOb4D-132 | id UUID |
| EN9yZwlR00AkWq7pOb4D-140 | One cancellation request per Order. Accepted requests restore deducted stock at most once. Cash |
| EN9yZwlR00AkWq7pOb4D-141 | collection is successful only; insufficient pickup payment is an order_event record and leaves |
| EN9yZwlR00AkWq7pOb4D-142 | Payment Unpaid. |
| EN9yZwlR00AkWq7pOb4D-143 | Parent Order state and operational timestamps are updated in the same transaction as event |
| EN9yZwlR00AkWq7pOb4D-144 | history. Actor is null for system actions. A delivery failure uses attempt 1 or 2; pickup short-cash |
| EN9yZwlR00AkWq7pOb4D-145 | attempts do not use delivery retry numbering. |
| EN9yZwlR00AkWq7pOb4D-146 | cash_collection links to Order through order_id. Its net cash must match that Order’s Payment |
| EN9yZwlR00AkWq7pOb4D-147 | amount_due; there is no separate Payment FK in the Data Dictionary. |
| EN9yZwlR00AkWq7pOb4D-148 | PK primary key \| FK foreign key \| UQ unique \| \|\| exactly one \| o\| zero or one \| o< zero or many \| \|< one or many \| [reference] fields are detailed on another tab |

## ERD - REPORTS AND NOTIFICATIONS

**PDF:** pages 80–83. **draw.io page:** ERD - REPORTS AND NOTIFICATIONS.

![ERD-05 — ERD - REPORTS AND NOTIFICATIONS](assets/ERD-05_erd-reports-and-notifications.png)

[Open PNG](assets/ERD-05_erd-reports-and-notifications.png) · [Open scalable SVG](assets/ERD-05_erd-reports-and-notifications.svg) · [Editable draw.io source](sources/CANVAS_SYSTEM-MODELING_DIAGRAMS.drawio)

**draw.io tab:** ERD - REPORTS AND NOTIFICATIONS. **Image ID:** ERD-05.

### Image ERD-05 relationship map

**Diagram:** ERD - REPORTS AND NOTIFICATIONS. **Image file:** `assets/ERD-05_erd-reports-and-notifications.png`. **PDF image page:** 80. **draw.io page ID:** `drck6hyxuaUi1kJaZNfh`.

Cardinalities below preserve the endpoint symbols drawn in this detailed panel. “A per B” and “B per A” make the two directions explicit. Nullable recipient links still require the exactly-one-recipient rule across buyer_id and supplier_id.

| Relationship ID | A | A per B (drawn) | B | B per A (drawn) | Foreign-key relationship | draw.io connector ID |
| --- | --- | --- | --- | --- | --- | --- |
| ERD-05-R01 | order | exactly 1 | problem_report | 0 or more | problem_report.order_id → order.order_id | b7RxyweOms0QOuIvvZ24-120 |
| ERD-05-R02 | order | 0 or 1 | notification | 0 or more | notification.order_id → order.order_id | b7RxyweOms0QOuIvvZ24-121 |
| ERD-05-R03 | buyer | 0 or 1 | notification | 0 or more | notification.buyer_id → buyer.buyer_id | b7RxyweOms0QOuIvvZ24-122 |
| ERD-05-R04 | supplier | 0 or 1 | notification | 0 or more | notification.supplier_id → supplier.supplier_id | b7RxyweOms0QOuIvvZ24-123 |
| ERD-05-R05 | business_permit | 0 or 1 | notification | 0 or more | notification.permit_id → business_permit.permit_id | b7RxyweOms0QOuIvvZ24-124 |
| ERD-05-R06 | problem_report | exactly 1 | problem_report_item | 0 or more | problem_report_item.report_id → problem_report.report_id | b7RxyweOms0QOuIvvZ24-125 |
| ERD-05-R07 | problem_report_item | 0 or more | order_item | exactly 1 | problem_report_item.order_item_id → order_item.order_item_id | b7RxyweOms0QOuIvvZ24-126 |

These are the source diagram symbols, not a claim that SQL foreign keys alone enforce minimum child counts or workflow timing. See the source explanation and Dictionary for conditional and cross-table rules.

### Source explanation and relationship tables

<!-- Source PDF page 80 -->

### Canvas Release 1 ERD |  Reports and Notifications

Description: The Reports and Notifications ERD presents how Canvas Release 1 stores Buyer problem reports, identifies affected purchased items, and delivers in-app notices to Buyers and Suppliers. It contains three main tables: problem_report, problem_report_item, and notification. The related account, order, order-item, and permit tables appear as references.

Problem reports are connected to the affected order and remain Submitted in Release 1. Suppliers can view reports concerning their own orders. An optional refund or replacement preference records the Buyer’s request without starting settlement. Notifications are stored separately and can be accessed only by their intended recipients.

### 1. Reference Tables

The reference tables connect reports and notifications to information explained in the other ERD sections.

- order.order_id identifies the order being reported or referenced by a notification.

- order_item.order_item_id identifies a purchased line affected by an item-related report.

- buyer.buyer_id identifies a Buyer notification recipient.

- supplier.supplier_id identifies a Supplier notification recipient.

- business_permit.permit_id identifies a permit associated with a permit-related notification.

The report’s Buyer and responsible Supplier are determined through its associated order. Separate Buyer and Supplier foreign keys are therefore unnecessary in problem_report under this design.

<!-- Source PDF page 81 -->

### 2. problem_report

The problem_report table stores an issue reported by the Buyer about an order.

- report_id is the primary key identifying the report.

- order_id is a foreign key identifying the affected order.

- reason stores the selected report reason.

- description stores the Buyer’s explanation when provided.

- photo_paths stores the locations of supporting photos.

- no_photo_reason stores the explanation when the permitted no-photo exception is used.

- preferred_remedy optionally records Replace or Refund as the Buyer’s preference.

- status stores the report’s status, which remains Submitted in Release 1.

- created_at records when the report was submitted.

Each report belongs to exactly one order. An order can have multiple distinct eligible reports, with each report retaining its own reason and supporting information.

### 2.1 Report Eligibility

Canvas checks the order, handover timestamp, selected reason, and applicable reporting period before accepting a report.

Wrong, missing, or damaged items can be reported within seven days of delivery or pickup handover. Defective items can be reported within 60 days. Change of mind is not an accepted report reason.

A Not received report applies to the whole order and is allowed only while the order is Awaiting Buyer Confirmation. It does not identify individual purchased lines.

### 2.2 Photos and Privacy

Canvas accepts up to three JPG or PNG photos, each no larger than 5 MB. Wrong, damaged, and defective item reports require a photo or the permitted no-photo explanation. Photos and descriptive text are optional for missing-item and Not received reports.

The stored paths identify private files. Knowing a file path or report identifier does not grant access. Canvas must verify authorization before providing access to report photos.

### 2.3 Report Status and Preferred Remedy

The optional preferred_remedy field records what the Buyer would prefer. It does not authorize a refund, guarantee a replacement, or begin settlement.

Reports remain Submitted even when the associated order becomes Completed. An eligible report can affect the automatic completion deadline, but completing the order does not resolve the report.

### 3. problem_report_item

The problem_report_item table identifies the purchased items affected by an item-related report.

<!-- Source PDF page 82 -->

- report_item_id is the primary key identifying the link.

- report_id is a foreign key identifying the problem report.

- order_item_id is a foreign key identifying the affected purchased line.

A report can identify several order items. For example, if two purchased items arrived damaged, Canvas creates one report and two corresponding problem_report_item records.

The composite constraint UNIQUE (report_id, order_item_id) prevents the same purchased line from being selected twice in one report. It does not prevent that line from appearing in another distinct eligible report.

Every linked order item must belong to the same order referenced by the report. Canvas must enforce this rule because the two foreign keys alone do not establish that the orders match.

Item-related reports require one or more affected lines. A whole-order Not received report has no item links.

### 4. notification

The notification table stores in-app notices for Buyers and Suppliers.

- notification_id is the primary key identifying the notice.

- buyer_id identifies the recipient when the notice is for a Buyer.

- supplier_id identifies the recipient when the notice is for a Supplier.

- order_id optionally identifies the related order.

- permit_id optionally identifies the related business permit.

- event_type identifies the event that generated the notice.

- order_status stores the applicable order status associated with the notice, when relevant.

- message stores the notification text.

- event_key uniquely identifies the notice for duplicate prevention.

- read_at records when the notice was read.

- created_at records when the notice was created.

### 4.1 Exactly One Recipient

Each notification belongs to either a Buyer or a Supplier. Exactly one of buyer_id and supplier_id must be populated.

A Buyer notice contains buyer_id and leaves supplier_id empty. A Supplier notice does the reverse. A database check must prevent a record from having both recipients or no recipient.

When the same event requires notices for both parties, Canvas creates separate records for the Buyer and Supplier.

### 4.2 Related Records and Duplicate Prevention

The order and permit references are optional because they depend on the event type. An order update references the relevant order, while a permit expiry reminder references the relevant permit.

<!-- Source PDF page 83 -->

The unique event_key includes enough information to distinguish the recipient and source event. Reprocessing that event must not create another copy of the same notice for the same recipient.

The stored order_status provides event context. When the user opens the notification, Canvas retrieves the related authorized record using its latest information.

### 4.3 Access and Read Tracking

Only the intended recipient can read a notification. Access to its related order or permit must also follow the applicable ownership rules.

A notification remains unread while read_at is empty. Recording a read timestamp tracks whether the recipient has opened the notice; it does not change the related order, report, or permit.

### Relationships and Cardinalities

| Relationship | Meaning |
| --- | --- |
| order to problem_report | An order can have zero or many reports. Each report belongs to exactly one order. |
| problem_report to problem_report_item | A report can have zero or many item links. Item-related reports require at least one; Not received reports require none. |
| order_item to problem_report_item | A purchased line can appear in zero or many report-item links. Each link identifies exactly one purchased line. |
| buyer to notification | A Buyer can receive zero or many notices. Each Buyer-addressed notice references one Buyer. |
| supplier to notification | A Supplier can receive zero or many notices. Each Supplier-addressed notice references one Supplier. |
| order to notification | An order can be referenced by many notices. A notification has zero or one order reference. |
| business_permit to notification | A permit can be referenced by many notices. A notification has zero or one permit reference. |

| Reference | What it supports | Link |
| --- | --- | --- |
| Software Requirements Specification-v3.10.11.2026 | Functional requirements, Release 1 scope, validation, statuses, security, and system behavior. | Software Requirements Specification-… |
| Canvas Business Rules and Policies Manual v5.7.11.2026 | Business policies, order processing, stock handling, cash collection, cancellation, deadlines, and reports. | Private Link |
| User Stories with Acceptance Criteria v7.7.11.2026 | Buyer and Supplier actions, expected responses, and applicable scenarios. | User Stories with Acceptance Criteria-… |
| Hierarchical Task Analysis (HTA) | Task breakdowns used to organize the Parent and Child DFD processes. | Private Link |
| Canvas General Business Steps | The seven-step Buyer and Supplier business workflow. | Private Link |

Software Requirements Specification-…

Buyer and Supplier actions, expected responses, and applicable scenarios.  User Stories with Acceptance Criteria-…

### Searchable draw.io attributes and notes

| draw.io cell ID | Source label |
| --- | --- |
| b7RxyweOms0QOuIvvZ24-1 | Canvas Release 1 ERD \| 05 Reports and Notifications |
| b7RxyweOms0QOuIvvZ24-2 | Problem reports are recorded and visible to the owning Supplier • Refund and replacement preferences do not start settlement in Release 1 |
| b7RxyweOms0QOuIvvZ24-4 | order [reference] |
| b7RxyweOms0QOuIvvZ24-6 | PK |
| b7RxyweOms0QOuIvvZ24-7 | order_id UUID |
| b7RxyweOms0QOuIvvZ24-11 | buyer [reference] |
| b7RxyweOms0QOuIvvZ24-13 | PK/FK |
| b7RxyweOms0QOuIvvZ24-14 | buyer_id UUID |
| b7RxyweOms0QOuIvvZ24-18 | supplier [reference] |
| b7RxyweOms0QOuIvvZ24-20 | PK/FK |
| b7RxyweOms0QOuIvvZ24-21 | supplier_id UUID |
| b7RxyweOms0QOuIvvZ24-25 | business_permit [reference] |
| b7RxyweOms0QOuIvvZ24-27 | PK |
| b7RxyweOms0QOuIvvZ24-28 | permit_id UUID |
| b7RxyweOms0QOuIvvZ24-32 | problem_report |
| b7RxyweOms0QOuIvvZ24-34 | PK |
| b7RxyweOms0QOuIvvZ24-35 | report_id UUID |
| b7RxyweOms0QOuIvvZ24-37 | FK |
| b7RxyweOms0QOuIvvZ24-38 | order_id UUID |
| b7RxyweOms0QOuIvvZ24-41 | reason VARCHAR(14) |
| b7RxyweOms0QOuIvvZ24-44 | description TEXT |
| b7RxyweOms0QOuIvvZ24-47 | photo_paths TEXT[] |
| b7RxyweOms0QOuIvvZ24-50 | no_photo_reason VARCHAR(200) |
| b7RxyweOms0QOuIvvZ24-53 | preferred_remedy VARCHAR(7) |
| b7RxyweOms0QOuIvvZ24-56 | status VARCHAR(9) |
| b7RxyweOms0QOuIvvZ24-59 | created_at TIMESTAMPTZ |
| b7RxyweOms0QOuIvvZ24-63 | notification |
| b7RxyweOms0QOuIvvZ24-65 | PK |
| b7RxyweOms0QOuIvvZ24-66 | notification_id UUID |
| b7RxyweOms0QOuIvvZ24-68 | FK |
| b7RxyweOms0QOuIvvZ24-69 | buyer_id UUID |
| b7RxyweOms0QOuIvvZ24-71 | FK |
| b7RxyweOms0QOuIvvZ24-72 | supplier_id UUID |
| b7RxyweOms0QOuIvvZ24-74 | FK |
| b7RxyweOms0QOuIvvZ24-75 | order_id UUID |
| b7RxyweOms0QOuIvvZ24-77 | FK |
| b7RxyweOms0QOuIvvZ24-78 | permit_id UUID |
| b7RxyweOms0QOuIvvZ24-81 | event_type VARCHAR(32) |
| b7RxyweOms0QOuIvvZ24-84 | order_status VARCHAR(27) |
| b7RxyweOms0QOuIvvZ24-87 | message VARCHAR(300) |
| b7RxyweOms0QOuIvvZ24-89 | UQ |
| b7RxyweOms0QOuIvvZ24-90 | event_key VARCHAR(100) |
| b7RxyweOms0QOuIvvZ24-93 | read_at TIMESTAMPTZ |
| b7RxyweOms0QOuIvvZ24-96 | created_at TIMESTAMPTZ |
| b7RxyweOms0QOuIvvZ24-100 | problem_report_item |
| b7RxyweOms0QOuIvvZ24-102 | PK |
| b7RxyweOms0QOuIvvZ24-103 | report_item_id UUID |
| b7RxyweOms0QOuIvvZ24-105 | FK |
| b7RxyweOms0QOuIvvZ24-106 | report_id UUID |
| b7RxyweOms0QOuIvvZ24-108 | FK |
| b7RxyweOms0QOuIvvZ24-109 | order_item_id UUID |
| b7RxyweOms0QOuIvvZ24-111 | UNIQUE (report_id, order_item_id) |
| b7RxyweOms0QOuIvvZ24-114 | order_item [reference] |
| b7RxyweOms0QOuIvvZ24-116 | PK |
| b7RxyweOms0QOuIvvZ24-117 | order_item_id UUID |
| b7RxyweOms0QOuIvvZ24-127 | Item reports must identify one or more order lines belonging to the same Order. Not received is a whole-order report with no selected lines. Multiple distinct eligible reports may reference one Order. |
| b7RxyweOms0QOuIvvZ24-128 | Report photos are private; status remains Submitted in Release 1. |
| b7RxyweOms0QOuIvvZ24-129 | Notification recipient XOR: exactly one of buyer_id and supplier_id is set. Order and Permit references are optional and depend on event type. Only the intended recipient can read the notice. |
| b7RxyweOms0QOuIvvZ24-130 | event_key includes the recipient and source event to prevent duplicate notices. |
| b7RxyweOms0QOuIvvZ24-131 | PK primary key \| FK foreign key \| UQ unique \| \|\| exactly one \| o\| zero or one \| o< zero or many \| \|< one or many \| [reference] fields are detailed on another tab |

## Database implementation boundaries

Use the Data Dictionary for full field definitions and the detail views for keys and relationships; overview boxes intentionally show only selected attributes. The same table shown on several ERD tabs is one table, not several copies. Derive migrations and indexes from the agreed dictionary and relationships, then implement access policies based on Buyer ownership or Supplier ownership through store.

Keep order_item snapshots independent of subsequent product changes. Keep one payment record and at most one successful cash collection per order as specified. Conditional relations such as Terms acceptance recipients and Notification recipients require row constraints in addition to foreign keys. Cross-table same-order checks for problem_report_item, cross-role identity and mobile uniqueness, and transactional stock restoration need additional enforcement.

**Source ambiguity:** the overview describes order_event as group-approved, then says the group must confirm the separate-table approach. It is retained here as modeled, with adoption confirmation still required. These diagrams also do not establish that database migrations, RLS policies, indexes, deadlines, or recovery procedures have been implemented or tested.

The PDF reference table cites “Software Requirements Specification-v3.10.11.2026”. That source wording is retained; this conversion does not verify which SRS version the group intends to baseline.
