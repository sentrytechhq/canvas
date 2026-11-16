# Source copy: Prioritization v3 (business implementation)

> Markdown copy of a source file for the CANVAS SDD docs. Everything below the line is the source text, converted as-is. It is not a summary and adds no requirements. If this copy and the original file differ, the original file governs.
>
> - **Original file (as uploaded):** `Prioritization v3 1.docx`
> - **Version and date in the filename:** v3 (no date in filename)
> - **Version and date stated inside the file:** Title inside the file is "Canvas Business Steps (Homeowner and Seller, 7 steps)"; it says "Draft, November 7, 2026 (v5)".
> - **SHA-256 of the uploaded file:** `d1477d20e4e0b48146a4a65a44f6712e7fec8dd855bf4da164cf88086b34eb3d`
> - **Converted:** Nov 16, 2026 (pandoc and a table clean-up script; text checked word-for-word against the original, no words missing)
> - **Review status:** Collected, converted to Markdown. Not yet read for alignment. No approval is claimed.
>
> **Conversion notes**
>
> - The page header logo image is not converted.
> - The main steps table has 51 merged cells (group and section title rows that span the full width).
> - Word tables with merged cells were turned into plain Markdown tables: the merged text sits in the first cell and the cells it covered are left blank. Line breaks inside a cell are shown as `<br>`. Cell colours, fonts, highlights, column widths and page layout are not kept.

---

# **Canvas Business Steps (Homeowner and Seller, 7 steps)**

Group 7, Canvas: Construction Supply Ordering and Management Application. Draft, November 7, 2026 (v5).

**Scope.** One table, in HTA v8.2 Part 1 order (1.1 to 1.11), from registration to a completed order. Both personas are in it, and the Actor column says who does each step. The Admin is 2nd Semester and is not part of this process (BR‑111). The payment method in Release 1 is cash on delivery. Online payment and anything PayMongo-related are Release 2 (later, not scheduled).

**Sources. HTA Version 10.0 (Nov 7, 2026), User Stories with Acceptance Criteria v8 (Nov 7, 2026), BRPM-CAN-001 v1.15, Project Charter rev 6, final SRS v5 (Nov 4, 2026).**‑ Form and screen IDs (F-xx, SCR-xx) come from the HTA.

## **Business steps**

How to read it: the Steps column lists only what the actor does, in order. Every step has its own row, numbered 1.1.1, 1.1.2 and so on. The Test data, Input details and Rules columns sit on the same row as the step, so read across to find the field format, the sample value and the business rules for that step. Each group starts with its name from the Project Charter. An underlined “To confirm” means the Manual v1.7, HTA 8.4 and US-AC do not state that detail. Filters and sorts are only those the rules support: category filter, “Show only stores that deliver to me”, sort by price (low to high) or newest, and status tabs.

| **Step** | **Steps** | **Test data (made-up samples)** | **Input details** | **Rules** |
|---|---|---|---|---|
| **1. Register and sign in** |  |  |  |  |
| **HOMEOWNER**<br>**1.1 Register**<br>*Charter name: 2.1 Login and Registration \> Registration \> Buyer Registration Form; Complete Basic Information* |  |  |  |  |
| **1.1.1** | Open the registration form. The Privacy Notice shows before any field. |  |  | BR‑130 |
| **1.1.2** | Enter the full name. | Maria Santos | **Full name**<br>Required<br>Type: text<br><u>To confirm: length and allowed characters</u> |  |
| **1.1.3** | Enter the email. | maria.santos@example.com | **Email**<br>Required<br>Type: text<br>Capitals ignored.<br>Not used by any other account (homeowner or seller). | BR‑127 |
| **1.1.4** | Enter the mobile number. | 0917 123 4567 (saved as +639171234567) | **Mobile number**<br>Required<br>Type: text<br>09XXXXXXXXX or +639XXXXXXXXX.<br>Spaces and dashes are removed.<br>639XXXXXXXXX without the plus is refused.<br>Stored as +639XXXXXXXXX.<br>Not used by any other account.<br>Not verified in Release 1. | BR‑127 |
| **1.1.5** | Enter the password. | (a test password) | **Password**<br>Required<br>Type: text hidden as dots<br><u>To confirm: password rule (length, composition) is not set (SRS S1)</u> | BR‑128 |
| **1.1.6** | Enter the password again. | (same test password) | **Confirm password**<br>Required<br>Must match. |  |
| **1.1.7** | Enter your date of birth. | 14/03/1990 (made-up) | **Date of birth. Required. Type: date. Under 18 shows “You must be 18 or older to register” and the account is not created.** | BR‑130 |
| **1.1.8** | Tick the Terms and Privacy Notice box. | Ticked | **Terms and Privacy Notice**<br>Required<br>Type: tick box<br>The version and time are recorded. | BR‑004, BR‑130 |
| **1.1.9** | Select Submit. |  |  |  |
| **1.1.10** | Enter the 6-digit code sent to the email. | 482916 (made-up code) | **One-time code**<br>Required<br>Type: 6 digits<br>6 digits, sent to the email, valid 5 minutes.<br>In the prototype the code is shown on screen as “Simulated code (no email sent)”. | BR‑105 |
| **1.2 Sign in**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Login \> OTP Verification* |  |  |  |  |
| **1.2.1** | Enter the email. | maria.santos@example.com | **Email**<br>Required<br>Type: text | BR‑106 |
| **1.2.2** | Enter the password. | (the registered password) | **Password**<br>Required<br>Type: text hidden as dots | BR‑106 |
| **1.2.3** | Select Sign in. |  |  | BR‑105 |
| **1.2.4** | Enter the 6-digit code sent to the email. | 482916 (made-up code) | **One-time code**<br>Required<br>Type: 6 digits<br>Valid 5 minutes.<br>A wrong code can be retried.<br>An expired code needs a new code, and a new code voids the old one.<br><u>To confirm: the wait and limit for resending a code (set in the SRS)</u> | BR‑105 |
| **1.3 Forgot password**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Login \> Forgot Password; Reset Password* |  |  |  |  |
| **1.3.1** | Select Forgot password and enter the email. | maria.santos@example.com | **Email**<br>Required<br>Type: text<br>The same message shows for any email. | BR‑106 |
| **1.3.2** | Enter the 6-digit code sent to the email. | 305127 (made-up code) | **Code**<br>Required<br>Type: 6 digits | BR‑105 |
| **1.3.3** | Enter the new password. | (a new password) | **New password**<br>Required<br>Type: text hidden as dots<br>Same rule as registration.<br><u>To confirm: password rule (length, composition) is not set (SRS S1)</u> | BR‑128 |
| **1.3.4** | Enter the new password again. | (same new password) | **Confirm new password**<br>Required<br>Must match. |  |
| **1.3.5** | Select Save. |  |  |  |
| **SELLER**<br>**1.1 Register**<br>*Charter name: 3.1 Login and Registration \> Registration \> Supplier Registration Form; Complete Basic Information; Provide Business Permit; Agree to Supplier Terms* |  |  |  |  |
| **1.1.1** | Open the registration form. The Privacy Notice shows before any field. |  |  | BR‑130 |
| **1.1.2** | Enter the business email. | orders@santoshardware.example | **Business email**<br>Required<br>Type: text<br>Capitals ignored.<br>Not used by any other account (homeowner or seller).<br>Used to sign in. | BR‑127 |
| **1.1.3** | Enter the password. | (a test password) | **Password**<br>Required<br>Type: text hidden as dots<br><u>To confirm: password rule (length, composition) is not set (SRS S1)</u> | BR‑128 |
| **1.1.4** | Enter the password again. | (same test password) | **Confirm password**<br>Required<br>Must match.<br><u>To confirm: the HTA and US-AC list no confirm-password field for sellers</u> |  |
| **1.1.5** | Enter the store name. | Santos Hardware and Construction Supply | **Store name**<br>Required<br>Type: text<br>Not already used by another store.<br><u>To confirm: length</u> | BR‑001 |
| **1.1.6** | Enter the mobile number. | 0928 555 0147 (saved as +639285550147) | **Mobile number**<br>Required<br>Type: text<br>09XXXXXXXXX or +639XXXXXXXXX.<br>Spaces and dashes are removed.<br>639XXXXXXXXX without the plus is refused.<br>Stored as +639XXXXXXXXX.<br>Not used by any other account.<br>Not verified in Release 1. | BR‑127 |
| **1.1.7** | Upload the business permit file. | santos-permit.pdf (a test file) | **Business permit file**<br>Required<br>Type: PDF, PNG or JPEG<br>Only the seller and authorized Canvas team members can see it.<br>Submit stays disabled while the file uploads.<br><u>To confirm: the file size limit</u> | BR‑002, BR‑108 |
| **1.1.8** | Enter the permit expiry date. | 2027-06-30 | **Permit expiry date**<br>Required<br>Type: date<br>Today or later. | BR‑002 |
| **1.1.9** | Choose the document type (Mayor’s Permit, DTI or SEC). | Mayor's Permit | **Document type**<br>Optional<br>Type: choice<br><u>To confirm: whether this field exists in Release 1 (only a US-AC note names it)</u> | BR‑002 |
| **1.1.10** | Enter the date of birth of the person registering (a business registers through an adult representative). | 14/03/1990 (made-up) | **Date of birth. Required. Type: date. Under 18 shows “You must be 18 or older to register” and the account is not created.** | BR‑130 |
| **1.1.11** | Tick the Terms and Privacy Notice box. | Ticked | **Terms and Privacy Notice**<br>Required<br>Type: tick box<br>The version and time are recorded. | BR‑004, BR‑130 |
| **1.1.12** | Tick the seller terms agreement box. | Ticked | **Seller terms agreement**<br>Required<br>Type: tick box<br>The date and time are recorded.<br>Canvas does not verify certifications or clearances.<br><u>To confirm: whether this is its own box or part of the Terms box</u> | BR‑003 |
| **1.1.13** | Select Submit. The account is approved automatically and shows the status “Active (auto-approved)”. |  |  | BR‑001 |
| **1.1.14** | Enter the 6-digit code sent to the email. | 719304 (made-up code) | **One-time code**<br>Required<br>Type: 6 digits<br>6 digits, sent to the email, valid 5 minutes.<br>In the prototype the code is shown on screen as “Simulated code (no email sent)”. | BR‑105 |
| **1.2 Sign in**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Login \> OTP Verification* |  |  |  |  |
| **1.2.1** | Enter the email. | maria.santos@example.com | **Email**<br>Required<br>Type: text | BR‑106 |
| **1.2.2** | Enter the password. | (the registered password) | **Password**<br>Required<br>Type: text hidden as dots | BR‑106 |
| **1.2.3** | Select Sign in. |  |  | BR‑105 |
| **1.2.4** | Enter the 6-digit code sent to the email. | 482916 (made-up code) | **One-time code**<br>Required<br>Type: 6 digits<br>Valid 5 minutes.<br>A wrong code can be retried.<br>An expired code needs a new code, and a new code voids the old one.<br><u>To confirm: the wait and limit for resending a code (set in the SRS)</u> | BR‑105 |
| **1.3 Forgot password**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Login \> Forgot Password; Reset Password* |  |  |  |  |
| **1.3.1** | Select Forgot password and enter the email. | maria.santos@example.com | **Email**<br>Required<br>Type: text<br>The same message shows for any email. | BR‑106 |
| **1.3.2** | Enter the 6-digit code sent to the email. | 305127 (made-up code) | **Code**<br>Required<br>Type: 6 digits | BR‑105 |
| **1.3.3** | Enter the new password. | (a new password) | **New password**<br>Required<br>Type: text hidden as dots<br>Same rule as registration.<br><u>To confirm: password rule (length, composition) is not set (SRS S1)</u> | BR‑128 |
| **1.3.4** | Enter the new password again. | (same new password) | **Confirm new password**<br>Required<br>Must match. |  |
| **1.3.5** | Select Save. |  |  |  |
| **2. Set up store and list products** |  |  |  |  |
| **SELLER**<br>**2.1 Store information**<br>*Charter name: 3.2 Store Management \> Store Creation \> Create Store; Edit Store Information* |  |  |  |  |
| **2.1.1** | Enter the business address. | Km 4 McArthur Highway, Malolos, Bulacan (made-up) | **Business address**<br>Required<br>Type: text<br><u>To confirm: whether it is one text box or the fixed location list; length</u> | BR‑005 |
| **2.1.2** | Enter the store contact number. | \(044\) 555 0123 | **Contact number**<br>Required<br>Type: Philippine mobile number, stored as +639XXXXXXXXX<br>No uniqueness check. | BR‑127 |
| **2.1.3** | Enter the operating hours. | Mon to Sat, 7:00 am to 5:00 pm | **Operating hours**<br>Required<br>Type: text<br><u>To confirm: the format</u> | BR‑005 |
| **2.1.4** | Enter the store description and add the logo and banner (if offered). | (skip) | **Store description, logo, banner**<br>Optional<br><u>To confirm: whether these exist in Release 1 (only a US-AC note names them)</u> |  |
| **2.2 Delivery settings**<br>*Charter name: 3.5 Delivery Management \> Delivery Zones, Fees, Capacity and Pickup \> Declare Delivery, Pickup or Both; Set Service Areas; Set Delivery Zones and Fee per Zone; Set Lead Time* |  |  |  |  |
| **2.2.1** | Choose Delivery, Pickup or both. | Both | **Offered fulfillment**<br>Required<br>Type: choice<br>Delivery is the default.<br>Pickup only if declared. | BR‑071 |
| **2.2.2** | Choose the service areas. | Malolos, Bulakan, Guiguinto | **Service areas**<br>Required<br>Type: cities or municipalities from the fixed list<br>For delivery. | BR‑072 |
| **2.2.3** | Group the areas into zones. | Zone A: Malolos. Zone B: Bulakan and Guiguinto | **Zones**<br>Required<br>Every area belongs to exactly one zone.<br><u>To confirm: the zone name field</u> | BR‑072 |
| **2.2.4** | Enter the delivery fee for each zone. | Zone A ₱150. Zone B ₱300 | **Delivery fee per zone**<br>Required<br>Type: amount in ₱<br>. ₱0 or more (₱0 is free delivery).<br>One fee for all zones is allowed.<br><u>To confirm: decimals and upper limit</u> | BR‑072, BR‑076 |
| **2.2.5** | Enter the lead time. | 2 | **Lead time**<br>Required<br>Type: whole days<br>0 to 14 (14 is a team-set limit).<br>Set once for the seller. | BR‑072, BR‑077 |
| **2.2.6** | Review the payment method. | Cash on delivery | **Payment method**<br>Required<br>Type: fixed value Cash on delivery<br>This is the only payment method in Release 1.<br>It is shown on the store page. | BR‑056 |
| **2.3 Publish the store**<br>*Charter name: 3.2 Store Management \> Store Creation \> Publish Store* |  |  |  |  |
| **2.3.1** | Select Publish. Every required store field must be filled. Unpublish hides the store and its products; open orders continue. |  |  | BR‑021 |
| **2.4 Add a product (store setup must be complete first)**<br>*Charter name: 3.3 Product Management \> Product Creation \> Add Product; Upload Product Image; Update Product Description; Assign Product Category* |  |  |  |  |
| **2.4.1** | Choose the category. | Cement and Concrete | **Category**<br>Required<br>Type: choice from the team list | BR‑007, BR‑008 |
| **2.4.2** | Choose the item type. | Portland cement | **Item type**<br>Required<br>Type: choice from the team list | BR‑008 |
| **2.4.3** | Fill each required specification. | Weight 40 kg. Type: Type 1 (made-up) | **Specifications**<br>Required<br>Type: a number with its fixed unit, or a choice value<br>A new choice value can be added when none fits (not blank, up to 50 characters, no abusive words). | BR‑009 to BR‑012 |
| **2.4.4** | Enter the brand. | Sample Brand | **Brand**<br>Required<br>Type: text | BR‑013 |
| **2.4.5** | Condition is New. | New | **Condition**<br>Type: fixed value New | BR‑013 |
| **2.4.6** | Enter the country of origin. | Philippines | **Country of origin**<br>Required<br><u>To confirm: whether it is a list or free text</u> | BR‑013 |
| **2.4.7** | Enter the pieces per pack. | 1 | **Pieces per pack**<br>Required<br>Type: whole number<br>1 or more (1 when sold singly).<br><u>To confirm: upper limit</u> | BR‑015 |
| **2.4.8** | Enter the description. | 40 kg bag of Portland cement | **Description**<br>Required<br>Type: text<br><u>To confirm: length</u> | BR‑014 |
| **2.4.9** | Upload the photos. | cement-1.jpg (cover) and cement-2.jpg (test files) | **Photos**<br>Required<br>Type: 1 to 9 files<br>JPG or PNG, up to 5 MB each.<br>The first is the cover. | BR‑017 |
| **2.4.10** | Enter the maximum deliverable quantity per order. | 200 | **Maximum deliverable quantity**<br>Required<br>Type: whole number<br>0 means pickup only. | BR‑078 |
| **2.4.11** | Enter the price per pack. | 265.00 (made-up price) | **Price per pack**<br>Required<br>Type: amount in ₱<br>Above 0.<br><u>To confirm: decimals</u> | BR‑015, BR‑017, BR‑022 |
| **2.4.12** | Enter the stock. | 500 | **Stock**<br>Required<br>Type: whole number in packs or bags<br>0 shows Out of stock.<br><u>To confirm: upper limit</u> | BR‑018 |
| **2.4.13** | Set the status. | Active | **Status**<br>Optional<br>Type: Active or Inactive | BR‑018 |
| **2.4.14** | Select Save. |  |  |  |
| **2.5 Change products later**<br>*Charter name: 3.3 Product Management \> Product Creation \> Edit Product; Remove Product; Organize Products by Category* |  |  |  |  |
| **2.5.1** | Filter My products by status. | Out of stock | **Filter by status**<br>Optional<br>Type: Active, Inactive or Out of stock | BR‑018 |
| **2.5.2** | Edit a product, set it Inactive, or remove it. |  |  | BR‑020 |
| **2.5.3** | After a cancelled order that was already Ready, choose whether to add its stock back. | Yes | **Add stock back**<br>Required<br>Type: Yes or No<br>Asked only when such a cancellation happens. | BR‑019 |
| **HOMEOWNER**<br>*No action. Homeowners see the store after it is published.* |  |  |  |  |
| **3. Find products and build the cart** |  |  |  |  |
| **HOMEOWNER**<br>**3.1 Set the delivery address (before browsing)**<br>*Charter name: 2.2 Product Browsing \> Set Delivery Address* |  |  |  |  |
| **3.1.1** | Choose the province. | Bulacan | **Province**<br>Required<br>Type: fixed list | BR‑073, BR‑074 |
| **3.1.2** | Choose the city or municipality. | Malolos | **City or municipality**<br>Required<br>Type: fixed list | BR‑074 |
| **3.1.3** | Enter the barangay. | Bangkal | **Barangay**<br>Required<br><u>To confirm: whether it is a list or text</u> | BR‑074 |
| **3.1.4** | Enter the street. | 25 Sampaguita St (made-up) | **Street**<br>Required<br>Type: text typed by the homeowner<br><u>To confirm: length</u> | BR‑074 |
| **3.2 Find products**<br>*Charter name: 2.2 Product Browsing \> Product Catalog \> Search Products; Filter Products; Sort Products; View Supplier Store; Browse Supplier Products* |  |  |  |  |
| **3.2.1** | Type a search word. | portland cement | **Search**<br>Optional<br>Type: text<br>A search with no match says so and offers to clear filters.<br>Specification values, including seller-added values, are searchable.<br><u>To confirm: typo tolerance and ranking (no rule yet)</u> |  |
| **3.2.2** | Filter by category. | Cement and Concrete | **Filter 1, category**<br>Optional<br>Type: choice<br>Only products in that category show. | BR‑007 |
| **3.2.3** | Turn on “Show only stores that deliver to me”. | On | **Filter 2**<br>Optional<br>Type: on or off<br>Needs the delivery address. | BR‑073, BR‑075 |
| **3.2.4** | Choose a sort. | Price, low to high | **Sort**<br>Optional<br>Type: price low to high (default) or newest<br>Sort by rating is Release 2 (it comes with Reviews and Ratings). | BR‑073 |
| **3.2.5** | Select a store to see its products. An unpublished store shows as unavailable. |  |  | BR‑021 |
| **3.3 View product details**<br>*Charter name: 2.3 Product Selection \> View Product Details \> View Product Description/Specification; View Product Images; View Product Price; View Product Availability; View Supplier Information* |  |  |  |  |
| **3.3.1** | Select a product and read the description, specifications with units, pieces per pack, price per pack, images, availability and seller information. |  |  | BR‑013 to BR‑015 |
| **3.3.2** | Candidate for Release 2, not built in Release 1: flag the product if it looks wrongly categorized or described, and give a reason. | Category looks wrong (made-up) | **Flag reason**<br>Type: optional, needed only when flagging<br>Stored only; nobody corrects it in Release 1.<br><u>To confirm: whether the reason is a list or free text; flagging is not named in the Charter</u> | BR‑114 |
| **3.5 Cart**<br>*Charter name: 2.4 Order Placement \> Cart \> Add Product to Cart; View Cart; Set Quantity; Remove Product from Cart* |  |  |  |  |
| **3.5.1** | Select Add to cart on a product. Delivery needs a seller that delivers to the address; otherwise Pickup only where offered. |  |  | BR‑023, BR‑073 |
| **3.5.2** | Set the quantity. | 60 | **Quantity**<br>Required<br>Type: whole number of packs or bags<br>Stops at the available stock.<br>No Add to cart at zero stock.<br><u>To confirm: the minimum quantity</u> | BR‑018, BR‑078 |
| **3.5.3** | Remove an item, or for an item over its maximum deliverable quantity choose Pickup only or a lower quantity. |  |  | BR‑079 |
| **SELLER**<br>*No action. Products appear to homeowners with “Delivers to you”, “Out of reach” or “Pickup only” for their address.* |  |  |  |  |
| **4. Check out and pay** |  |  |  |  |
| **HOMEOWNER**<br>**4.1 Check out**<br>*Charter name: 2.4 Order Placement \> Checkout \> Enter Delivery Information; Review Order Details; Confirm Order; Place Order; Payment Process; Receive Order Confirmation* |  |  |  |  |
| **4.1.1** | Choose the delivery address for the whole checkout (a saved one or a new one). | Saved address: 25 Sampaguita St, Bangkal, Malolos, Bulacan | **Delivery address**<br>Required<br>Type: choice<br>A new address uses province, city or municipality, barangay and street as in step 3. | BR‑037, BR‑074 |
| **4.1.2** | Check the recipient contact: the account name and mobile are used and saved with the order. There are no separate recipient fields. | (skip) | **Recipient contact. Type: shown, not entered. Taken from the account name and mobile (AC-B-096; Manual Rule 7.1.3).** |  |
| **4.1.3** | Read each seller’s lead time, ready-by deadline, items, delivery fee, subtotals and total. |  |  | BR‑045, BR‑072, BR‑076 |
| **4.1.4** | Tick the acknowledgment for each item whose price changed. | Ticked (only if a price changed) | **Price-change acknowledgment**<br>Required<br>Type: tick box<br>Only when a price changed. | BR‑023, BR‑024 |
| **4.1.5** | Review the payment method. | Cash on delivery | **Payment method**<br>Required<br>Type: fixed value Cash on delivery<br>This is the only payment method in Release 1.<br>Prepare the exact cash. | BR‑056, BR‑060 |
| **4.1.6** | Select Place order. It is blocked while a delivery fee shows “Delivery fee not set”. |  |  | BR‑038, BR‑040 |
| **4.1.7** | Read the order confirmation: one order number per seller, status Awaiting Acceptance, payment status Unpaid. |  |  | BR‑037, BR‑054 |
| **SELLER**<br>*No action. The order reaches the seller as soon as it is placed.* |  |  |  |  |
| **5. Accept or decline the order** |  |  |  |  |
| **SELLER**<br>**5.1 Find and open an order**<br>*Charter name: 3.4 Order Management \> View Orders; View Order Details* |  |  |  |  |
| **5.1.1** | Choose a status tab. | Awaiting Acceptance | **Status tab**<br>Optional<br>Type: one tab per order status<br>An empty tab says there are no orders with that status. | BR‑050 |
| **5.1.2** | Open the order and read the delivery details, payment method, payment status and exact amount due. |  |  | BR‑060 |
| **5.2 Accept or decline within 24 hours**<br>*Charter name: 3.4 Order Management \> Confirm Order; Decline Order; Fulfillment Exceptions \> Decline Order with Reason; Auto-Cancel Unanswered Order (24 Hours)* |  |  |  |  |
| **5.2.1** | To accept, select Accept. Stock is checked and taken off in one step. |  |  | BR‑041, BR‑043 |
| **5.2.2** | To decline, enter the reason. | Cannot deliver to this address (made-up reason) | **Decline reason**<br>Required<br>The homeowner sees it.<br>Without a reason the decline waits for one and a confirmation.<br><u>To confirm: whether reasons are a fixed list</u> | BR‑042 |
| **5.2.3** | If stock is short, tick each short product line. | Portland cement line ticked | **Short product lines**<br>Required<br>Type: tick box per line<br>Only before acceptance. | BR‑042 |
| **5.2.4** | Enter the current stock for each ticked line. | 40 (ordered 60) | **Current stock**<br>Required<br>Type: whole number<br>Must be below the ordered quantity. | BR‑042 |
| **5.2.5** | Select Decline and confirm. |  |  | BR‑042 |
| **HOMEOWNER**<br>*No action. The homeowner is told the result in the app, with the reason if declined.* |  |  |  |  |
| **6. Prepare and deliver** |  |  |  |  |
| **SELLER**<br>**6.1 Prepare the order**<br>*Charter name: 3.4 Order Management \> Fulfillment Exceptions \> Mark Order Ready for Delivery or Pickup; Mark Unable to Fulfill; Respond to Buyer Cancellation Request* |  |  |  |  |
| **6.1.1** | Pack the order and select Ready for delivery (delivery order) or Ready for pickup (pickup order) by the ready-by deadline (lead time plus 24 hours). Ready for delivery means packed and waiting at the store. |  |  | BR‑045 |
| **6.1.2** | If the homeowner asks to cancel, select Accept or Decline. Only these are offered while a request waits. |  |  | BR‑088 |
| **6.1.3** | If the order cannot be filled, enter the reason and select Unable to fulfill. | Goods damaged in storage (made-up reason) | **Unable to fulfill reason**<br>Required<br>The order is cancelled.<br><u>To confirm: whether reasons are a fixed list</u> | BR‑046 |
| **6.2 Deliver and record**<br>*Charter name: 3.5 Delivery Management \> View Delivery Information; Update Delivery Status; Fulfillment Exceptions \> Record Failed Delivery Attempt. Cash entry is not named in the Charter* |  |  |  |  |
| **6.2.1** | Open the delivery information. When the order leaves the store, select Out for delivery. |  | **<u>To confirm: Out for delivery is in Manual v1.6 and later (BR‑050, BR‑081) but its three design choices are still open (U‑34)</u>** | BR‑070, BR‑081 |
| **6.2.2** | Deliver the order to the address. |  |  | BR‑070 |
| **6.2.3** | Enter the cash received. | 16,050.00 (made-up amount) | **Cash received**<br>Required<br>Type: amount in ₱<br>Delivered can be marked only when the cash kept equals the amount due. | BR‑061 |
| **6.2.4** | Enter the change given. | 0.00 | **Change given**<br>Required<br>Type: amount in ₱ | BR‑061 |
| **6.2.5** | Select Delivered. |  |  | BR‑061 |
| **6.2.6** | If delivery fails, choose the reason. | Weather or road | **Failed attempt reason**<br>Required<br>Type: fixed list<br>Homeowner side: not home or unreachable, payment short.<br>Seller side: vehicle problem, weather or road, goods damaged, other.<br>One more attempt within 72 hours. | BR‑082, BR‑084 |
| **6.2.7** | If the homeowner refuses delivery, record it. | Wrong item (made-up) | **Refusal reason**<br>Optional<br>Recorded only. | BR‑083 |
| **6.3 Pickup hand-over**<br>*Charter name: 3.5 Delivery Management \> Delivery Zones, Fees, Capacity and Pickup \> Record Pickup Handover* |  |  |  |  |
| **6.3.1** | Collect the full amount due and record it. | 16,050.00 (made-up amount) | **Amount collected**<br>Required<br>Type: amount in ₱<br><u>To confirm: with Cash on delivery as the only payment method, the pickup payment rule needs your confirmation</u> | BR‑063, BR‑086 |
| **6.3.2** | Select Hand-over done. |  |  | BR‑053 |
| **HOMEOWNER**<br>*For cash on delivery, prepare the exact cash. The homeowner may refuse delivery at any attempt.* |  |  |  |  |
| **7. Track the order and confirm receipt** |  |  |  |  |
| **HOMEOWNER**<br>**7.1 Track the order**<br>*Charter name: 2.5 Order Management \> Order Status Management \> View Order Status; Receive Order Updates; View Order History; View Previous Order Details. Notices: 2.7 Notification Management \> Receive Order Updates; View Notifications* |  |  |  |  |
| **7.1.1** | Choose a status tab. | Awaiting buyer confirmation | **Status tab**<br>Optional<br>Type: one tab per order status | BR‑050 |
| **7.1.2** | Read the order status (for a delivery order: Ready for delivery, then Out for delivery, then Delivered), the payment status, the ready-by deadline and the updates. |  |  | BR‑050, BR‑051, BR‑126 |
| **7.2 Cancel or ask to cancel**<br>*Not named in the Charter. Named only in the Charter text of 2.5 Order Management (“cancel orders not yet accepted by the supplier”). There is no activity row* |  |  |  |  |
| **7.2.1** | Before the seller accepts, select Cancel and confirm in the dialog. |  |  | BR‑087 |
| **7.2.2** | After acceptance and until Ready, select Ask to cancel. One request per order. |  | **<u>To confirm: whether a reason field exists</u>** | BR‑088 |
| **7.3 Confirm receipt**<br>*Not named in the Charter. Named only in the Charter text of 2.5 Order Management (“confirm receipt of delivered items”). There is no activity row* |  |  |  |  |
| **7.3.1** | When the order shows Awaiting buyer confirmation, select Confirm receipt. With no action the order completes 72 hours after Delivered. |  |  | BR‑052 |
| **7.4 Report a problem (within 7 days for wrong, missing or damaged items, 60 days for a defect)**<br>*Charter name: 2.9 Complaints and Returns \> Report a Problem (Wrong, Damaged or Missing Items); View Report Status* |  |  |  |  |
| **7.4.1** | Select Report a problem and tick the affected order lines. | Portland cement line ticked | **Affected lines**<br>Required<br>Type: tick box per line<br>“Order not received” is a whole-order report with no lines. | BR‑098, BR‑100 |
| **7.4.2** | Choose the reason. | Damaged item | **Reason**<br>Required<br>Type: fixed list<br>Change of mind is not accepted.<br><u>To confirm: the list values</u> | BR‑096 |
| **7.4.3** | Upload photos. | damaged-bag.jpg (a test file) | **Photos**<br>Type: at least 1 for wrong, damaged and defective items<br>Optional for missing items and not received.<br>If none, give a short reason.<br><u>To confirm: photo number, type and size limits (set in the SRS)</u> | BR‑100 |
| **7.4.4** | Enter the details. | Three bags torn open on delivery (made-up) | **Details**<br>Optional<br>Type: text | BR‑100 |
| **7.4.5** | Choose Replace or Refund. | Replace | **Preferred outcome**<br>Type: choice<br>Recorded as a request only.<br><u>To confirm: whether it is required</u> | BR‑097 |
| **7.4.6** | Select Submit. The report stays Submitted. |  |  | BR‑100, BR‑101 |
| **7.5 If a seller order fails**<br>*Charter name: 3.4 Order Management \> Fulfillment Exceptions \> Offer Replacement Supplier (Buyer Approves)* |  |  |  |  |
| **7.5.1** | Read the reason the seller order was cancelled or declined. |  |  | BR‑048, BR‑126 |
| **7.5.2** | Release 2, not built in Release 1: approve or reject a replacement offer. In Release 1 the homeowner reads why the order ended and can search again. |  |  | BR‑048, BR‑049 |
| **SELLER**<br>**7.1 Follow the order and reports**<br>*Charter name: 3.4 Order Management \> Fulfillment Exceptions \> Respond to Buyer Cancellation Request. 3.8 Complaints and Returns \> View Problem Reports; Message the Buyer About a Report. 3.6 Messaging System \> Send Messages* |  |  |  |  |
| **7.1.1** | If the homeowner asks to cancel, select Accept or Decline. |  |  | BR‑088 |
| **7.1.2** | Open a problem report on a delivered order. |  |  | BR‑100 |
| **7.1.3** | Candidate for Release 2 (comes with messaging): message the homeowner about the report. In Release 1 the seller only views the report. | We are sorry. Please send a photo of the label (made-up) | **Message**<br>Optional<br>Type: text<br>Not allowed if the homeowner blocked the seller.<br><u>To confirm: length</u> | BR‑006, BR‑129 |
| **8. Manage the account and read notifications** |  |  |  |  |
| **HOMEOWNER**<br>**8.1 Edit the profile**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.1.1** | Open Account and select Edit profile. |  |  |  |
| **8.1.2** | Change the name, mobile number or email. | Mobile 09171234567 (made-up) | **Name, mobile number, email**<br>Optional<br>Mobile: 09XXXXXXXXX or +639XXXXXXXXX, saved as +639XXXXXXXXX.<br>One account per mobile number and per email, across both roles.<br>A new mobile number is saved after the format and uniqueness check, with no code. | BR‑127 |
| **8.1.3** | Select Save. |  |  |  |
| **8.1.4** | If the email changed, enter the 6-digit code sent to the new email. | 482913 (made-up code) | **Email code**<br>Required only when the email changed<br>Type: 6 digits<br>The old email gets a notice without the code. | BR‑105, BR‑127 |
| **8.2 Change the password**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Account \> Change Password* |  |  |  |  |
| **8.2.1** | Open Change password from Account. |  |  |  |
| **8.2.2** | Enter the current password. | (current password) | **Current password**<br>Required<br>A wrong password shows an error and saves nothing. | BR‑128 |
| **8.2.3** | Enter the new password. | Canvas#2026x (made-up) | **New password**<br>Required<br>Same rule as registration.<br><u>To confirm: the password rule itself</u> | BR‑128 |
| **8.2.4** | Enter the new password again. | Canvas#2026x (made-up) | **New password again**<br>Required<br>Must match the new password. |  |
| **8.2.5** | Select Save. |  |  |  |
| **8.3 Saved addresses**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.3.1** | Add, edit or delete a saved address. | Block 5 Lot 7, Santa Maria, Bulacan (made-up) | **Saved address**<br>Optional<br>Type: choice (province, city or municipality, barangay) plus street<br>Offered again at checkout. | BR‑074 |
| **8.3.2** | Select Save. |  |  |  |
| **8.4 Download my data (Candidate for Release 2)**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.4.1** | Select Download my data. |  | **Download my data**<br>Type: button<br>A JSON file plus a readable summary of my own data.<br>Passwords, codes and data hidden under the address rule are left out. | BR‑110, BR‑107 |
| **8.5 Delete my account (Candidate for Release 2)**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.5.1** | Select Delete my account. The dialog explains what is kept. |  |  |  |
| **8.5.2** | Enter the password to confirm. | (account password) | **Password**<br>Required<br>Deletion is refused while an order is unfinished; only the number of orders is shown. | BR‑109 |
| **8.5.3** | Select Delete. |  |  |  |
| **8.6 Read notifications**<br>*Charter name: Notification Management (the Charter names the component; subcomponent not named)* |  |  |  |  |
| **8.6.1** | Read the in-app notice for an order change. |  |  | BR‑126 |
| **SELLER**<br>**8.1 Edit the profile**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.1.1** | Open Account and select Edit profile. |  |  |  |
| **8.1.2** | Change the name, mobile number or email. | Mobile 09171234567 (made-up) | **Name, mobile number, email**<br>Optional<br>Mobile: 09XXXXXXXXX or +639XXXXXXXXX, saved as +639XXXXXXXXX.<br>One account per mobile number and per email, across both roles.<br>A new mobile number is saved after the format and uniqueness check, with no code. | BR‑127 |
| **8.1.3** | Select Save. |  |  |  |
| **8.1.4** | If the email changed, enter the 6-digit code sent to the new email. | 482913 (made-up code) | **Email code**<br>Required only when the email changed<br>Type: 6 digits<br>The old email gets a notice without the code. | BR‑105, BR‑127 |
| **8.2 Change the password**<br>*Charter name: 2.1 / 3.1 Login and Registration \> Account \> Change Password* |  |  |  |  |
| **8.2.1** | Open Change password from Account. |  |  |  |
| **8.2.2** | Enter the current password. | (current password) | **Current password**<br>Required<br>A wrong password shows an error and saves nothing. | BR‑128 |
| **8.2.3** | Enter the new password. | Canvas#2026x (made-up) | **New password**<br>Required<br>Same rule as registration.<br><u>To confirm: the password rule itself</u> | BR‑128 |
| **8.2.4** | Enter the new password again. | Canvas#2026x (made-up) | **New password again**<br>Required<br>Must match the new password. |  |
| **8.2.5** | Select Save. |  |  |  |
| **8.3 Download my data (Candidate for Release 2)**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.3.1** | Select Download my data. |  | **Download my data**<br>Type: button<br>A JSON file plus a readable summary of my own data.<br>Passwords, codes and data hidden under the address rule are left out. | BR‑110, BR‑107 |
| **8.4 Delete my account (Candidate for Release 2)**<br>*Charter name: Not named in the Charter.* |  |  |  |  |
| **8.4.1** | Unpublish the store first. |  |  |  |
| **8.4.2** | Select Delete my account and enter the password to confirm. | (account password) | **Password**<br>Required<br>Deletion is refused while an order is unfinished; only the number of orders is shown. | BR‑109 |
| **8.4.3** | Select Delete. |  |  |  |
| **8.5 Read notifications**<br>*Charter name: Notification Management (the Charter names the component; subcomponent not named)* |  |  |  |  |
| **8.5.1** | Read the in-app notice for a new order, a cancellation request or a deadline reminder. |  |  | BR‑126 |

**Release 1 and Release 2 split**

Decided by the user on Nov 1, 2026. Rule numbers are from the Business Rules and Policies Manual v1.9 and IDs are from the US-AC workbook (sequential IDs). Nothing here changes the Manual or the workbook yet.

**A. Release 1 (built now)**

Payment is cash only: cash on delivery and cash on pickup. One-time codes go to email. Notices are in-app only.

| **\#** | **Component**                                                                                  | **Rules (Manual v1.9)**                         | **AC IDs (US-AC)**                                             | **Mark**      |
|--------|------------------------------------------------------------------------------------------------|-------------------------------------------------|----------------------------------------------------------------|---------------|
| 1      | Registration, sign-in, email one-time code                                                     | BR-001, 002, 003, 004, 105, 106, 127, 130       | AC-B-001 to AC-B-017; AC-S-001 to AC-S-024                     | Must          |
| 2      | Store setup, delivery settings, publish and unpublish                                          | BR-005, 021, 071, 072, 076, 077                 | AC-S-041 to AC-S-049                                           | Must          |
| 3      | Team-prepared catalog data (categories, item types, specifications, supplier-added values)     | BR-007 to 013, 112, 113, 114, 116               | AC-S-076 to AC-S-082                                           | Must          |
| 4      | Product listing and stock                                                                      | BR-014 to 020, 078                              | AC-S-055 to AC-S-075; AC-S-083 to AC-S-091                     | Must          |
| 5      | Delivery address and coverage check                                                            | BR-073, 074, 075, 079                           | AC-B-042, 043, 050, 098                                        | Must          |
| 6      | Browse, search, filter, sort, product details                                                  | No dedicated rule                               | AC-B-039 to AC-B-063                                           | Must          |
| 7      | Cart (grouped by supplier, price snapshot)                                                     | BR-022, 023, 024                                | AC-B-080 to AC-B-095                                           | Must          |
| 8      | Checkout and Place Order (one order per supplier)                                              | BR-037 to 040, 054, 056, 057                    | AC-B-096 to AC-B-118                                           | Must          |
| 9      | Payment: cash on delivery and cash on pickup only                                              | BR-056, 061, 062, 063 (see conflicts C3 and C4) | AC-B-122, AC-B-137, AC-B-132                                   | Must          |
| 10     | Supplier order handling (accept, decline, 24 h, unable to fulfill, failure count)              | BR-041 to 047, 125                              | AC-S-092 to AC-S-119                                           | Must          |
| 11     | Order status engine (order and payment status separate)                                        | BR-050, 051                                     | AC-B-144 to AC-B-150                                           | Must          |
| 12     | Delivery and pickup execution (Out for delivery, deadline, redelivery, refusal, pickup window) | BR-070, 081 to 084, 086                         | AC-S-126 to AC-S-138                                           | Must          |
| 13     | Buyer tracking, cancel, ask to cancel, confirm receipt, auto-complete                          | BR-052, 053, 087, 088                           | AC-B-151 to AC-B-162                                           | Must          |
| 14     | In-app notices and reminders                                                                   | BR-126                                          | AC-B-174, AC-B-175, AC-B-195 to AC-B-200; AC-S-147 to AC-S-153 | Must          |
| 15     | Problem reports (recorded only; preferred outcome recorded as a request)                       | BR-096 to 101                                   | AC-B-201 to AC-B-207, AC-B-210; AC-S-154 to AC-S-157           | Must          |
| 16     | Privacy and security (who sees address and permit, incident handling)                          | BR-105, 106, 107, 108, 128                      | AC-B-036; AC-S-014                                             | Must          |
| 17     | Test tooling (labelled test data, timer fast-forward)                                          | BR-117, 118                                     | AC-S-118                                                       | Must for demo |

**B. Candidates for Release 2**

Not in the core chain. They stay out of Release 1 unless the team decides to build them after the core works.

| **\#** | **Component**                       | **Rules**        | **AC IDs**                                       |
|--------|-------------------------------------|------------------|--------------------------------------------------|
| 1      | Messaging, report and block         | BR-006, 129      | AC-B-187 to AC-B-195; AC-S-139 to AC-S-146       |
| 2      | Reviews and ratings                 | BR-102, 103, 104 | AC-B-179 to AC-B-186; AC-S-122 to AC-S-125       |
| 3      | Delete account and download my data | BR-109, 110      | AC-B-030, 031, 033, 034, 038; AC-S-037, 038, 039 |

**C. Release 2 (later, not scheduled)**

Decided: replacement and refund move to Release 2. In Release 1 the buyer's preferred outcome (Replace, Refund or Decline) is only recorded on the report.

| **\#** | **Item**                                                                                            | **Rules**                  | **AC IDs**                                                  |
|--------|-----------------------------------------------------------------------------------------------------|----------------------------|-------------------------------------------------------------|
| 1      | Replacement offer and approved replacement as a new checkout                                        | BR-048, 049                | AC-B-166, AC-B-208                                          |
| 2      | Refund (full refund, refund after refusal, statuses, record, failed refund complaint)               | BR-089, 090, 092, 093, 095 | AC-B-165, AC-B-167 to AC-B-172                              |
| 3      | Live payment (PayMongo): online payment, payment sessions, wrong or duplicate payment, live refunds | BR-065, 066, 067, 068, 094 | Online payment ACs already marked Release 2 in the workbook |
| 4      | Other later items: COD limit, supplier-wide limit, buyer-fault charges, return shipping             | 069, 080, 091, 124         | AC-B-209; AC-S-045; AC-S-157                                |
| 5      | Administrator functions                                                                             | BR-111, 115                | AC-A-001 to AC-A-019                                        |

**D. Out of the system**

Not built in any release of this app.

| **\#** | **Item**                                                                | **Rules** | **AC IDs** |
|--------|-------------------------------------------------------------------------|-----------|------------|
| 1      | Proof of delivery in the app (stays with the supplier, outside the app) | BR-085    | No AC      |

**E. Conflicts to settle for Release 1**

All open. No resolution is chosen here.

| **\#** | **Conflict**                                                                                                                                                                                                     | **Rules**                            | **Status**                                                                                                                    |
|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| C1     | Sign-in code channel: the tech stack lists phone MFA and SMS. The rules say email only and the mobile number is not verified in Release 1.                                                                       | BR-105, BR-127                       | Open: team decides stack or rules                                                                                             |
| C2     | Notifications: the tech stack lists push (Expo Push or FCM). The rules say in-app only.                                                                                                                          | BR-126                               | Open                                                                                                                          |
| C3     | Payment wording: the Manual still has "Simulated online payment" (BR-055), "One online payment per checkout" (BR-057) and the 6-hour payment window (BR-058), all labelled 1st Semester. Release 1 is cash only. | BR-055, 057, 058, 059, 060, 064      | Open: relabel to Release 2 or reword                                                                                          |
| C4     | Tech stack lists a PayMongo sandbox. Release 1 has no online payment.                                                                                                                                            | BR-055, BR-065 to 068                | Open                                                                                                                          |
| C5     | Replacement and refund are now Release 2, but the Manual still labels these rules 1st Semester.                                                                                                                  | BR-048, 049, 089, 090, 092, 093, 095 | Closed Nov 5, 2026: Manual v1.14 and HTA v9.0 label these rules Release 2                                                     |
| C6     | Release 2 list in the Manual does not yet show Messaging, Reviews and Delete or download as candidates, admin as Release 2, or proof of delivery as out of the system.                                           | BR-120, BR-121                       | Partly closed Nov 5, 2026: Manual v1.12 marks Messaging, Reviews, Delete account and Download data as Candidate for Release 2 |
| C7     | Delivery and pickup "3 days" in the stack and algorithm documents versus 72 hours and 7 days in the Manual.                                                                                                      | BR-081, 082, 086                     | Open                                                                                                                          |
| C8     | State names in the algorithm mapping differ from the Manual status list.                                                                                                                                         | BR-050                               | Open                                                                                                                          |
| C9     | Typo search, ranking and synonyms have no Manual rule. Mark of the smart part of search is not decided.                                                                                                          | No rule; AC-S-080                    | Open                                                                                                                          |
| C10    | Out for delivery: the 72-hour clock start and a failed first attempt (open item U-34).                                                                                                                           | BR-050, 081, 082                     | Open                                                                                                                          |
