/**
 * Text of the Terms and Conditions and Privacy Policy sheets, copied word for word from:
 * - "Canvas Terms and Conditions v2" (13 Nov 2026)
 * - "Canvas Privacy Policy Draft v2" (13 Nov 2026)
 * Only the PDF line breaks and page footers were removed. Do not reword here: change the
 * source document first, then copy it again.
 */
export type LegalBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'subbullet'; text: string };

export type LegalDocument = {
  /** Title printed at the top of the PDF. */
  heading: string;
  subtitle: string;
  /** Version and date of the source file. */
  version: string;
  /** Document / Application / Status table at the top of the PDF. */
  meta: { label: string; value: string }[];
  revisionNote: string;
  blocks: LegalBlock[];
};

const h = (text: string): LegalBlock => ({ type: 'heading', text });
const sh = (text: string): LegalBlock => ({ type: 'subheading', text });
const p = (text: string): LegalBlock => ({ type: 'paragraph', text });
const li = (text: string): LegalBlock => ({ type: 'bullet', text });
const li2 = (text: string): LegalBlock => ({ type: 'subbullet', text });

const APPLICATION = 'Canvas – Construction Supply Ordering and Management Application';
const STATUS = 'Draft for Proponent review; not yet approved for publication';
const REVISION_NOTE =
  'Revision note: Corrected Version 2 preserves the original Version 1 outline and disclosures. Changes remove Project Costing and align conflicting provisions with Business Rules v5. Previously omitted privacy and approval content is restored.';

export const TERMS: LegalDocument = {
  heading: 'TERMS AND CONDITIONS',
  subtitle: 'Canvas: Construction Supply Ordering and Management Application',
  version: 'Version 2 · 13 November 2026',
  meta: [
    { label: 'Document', value: 'Terms and Conditions' },
    { label: 'Application', value: APPLICATION },
    { label: 'Status', value: STATUS },
  ],
  revisionNote: REVISION_NOTE,
  blocks: [
    h('1. Agreement to These Terms'),
    p(
      "These Terms and Conditions govern the use of Canvas, a construction supply ordering and management application that connects homeowners and do-it-yourself (DIY) buyers with hardware retailers acting as suppliers. By creating an account or using the applicable account features, the user agrees to follow the terms that apply to the user's role.",
    ),
    p(
      'A buyer account may be created only after the user agrees to these Terms and Conditions and the Canvas Privacy Notice. A supplier must accept the supplier terms agreement during registration. The applicable version of these Terms should be displayed and its acceptance recorded by the application.',
    ),

    h('2. Definitions'),
    li('Canvas – the Construction Supply Ordering and Management Application.'),
    li('Buyer – a user who registers to browse products, compare product listings, and place orders through Canvas.'),
    li('Supplier – a hardware retailer that registers a store and lists products for sale through Canvas.'),
    li(
      'Administrator – an authorized role intended to manage and oversee application information when the administrator module is implemented.',
    ),
    li(
      'Listing – a product offer published by a supplier in Canvas, including its specifications, price, stock, sale unit, and photos.',
    ),
    li(
      'Order – a purchase record created after the buyer selects Place Order. A checkout containing products from multiple suppliers creates separate orders for each supplier.',
    ),
    li('Release 1 – the first-semester application build described in the project documents.'),
    li2('Features identified as future, deferred, or later-release work are not represented as available in Release 1.'),

    h('3. Eligibility and Account Registration'),
    sh('3.1 Buyer Eligibility'),
    p(
      'Only individuals who are at least eighteen (18) years old may register as buyers. The buyer must provide a date of birth for the required age check. A user below eighteen (18) years old must not register for a buyer account.',
    ),
    sh('3.2 Account Information'),
    li('Users must provide the information required by the registration and profile forms.'),
    li('Each normalized email address and mobile number may belong to only one account across Canvas roles.'),
    li('The supported Philippine mobile-number formats are +639XXXXXXXXX and 09XXXXXXXXX.'),
    li('An email address change requires OTP verification.'),
    li('Users are responsible for keeping their account and contact information accurate and updated.'),
    sh('3.3 Sign-In and Verification'),
    p(
      'Canvas uses email codes for sign-in, registration, password recovery, password changes and email changes. The OTP expires after five (5) minutes. Users must use their own account credentials and verification code. Canvas may display non-specific sign-in error messages as part of its account security design.',
    ),
    p(
      'BR-130 also applies the proposed 18-or-older date-of-birth check to supplier registrants, with business suppliers represented by an adult. These age and acknowledgement arrangements remain subject to adviser review. Mobile numbers are not verified in Release 1. If no email service is connected, displayed OTPs must be labelled "Simulated code (no email sent)" and are not real verification.',
    ),

    h('4. Supplier Registration and Store Requirements'),
    li('A supplier must accept the supplier terms agreement during registration.'),
    li(
      'A supplier must upload a business permit in PDF, PNG, or JPEG format and provide an expiry date that is not earlier than the current date.',
    ),
    li(
      'For Release 1, an uploaded business permit is stored as unverified. Its presence must not be understood as confirmation that Canvas has verified the permit.',
    ),
    li('A supplier must complete the required store information before publishing the store.'),
    li2(
      'Required information includes the store name, address, contact details, fulfillment type, delivery settings, and business permit.',
    ),
    li('A supplier is responsible for the accuracy of its product listings and the quality of the products offered.'),
    li('Products may be added only after the store setup is complete.'),
    p(
      'Under the first-semester rules, buyer accounts, supplier accounts, stores, and listings are automatically approved without administrator review. This does not mean that uploaded permits, certifications, or clearances have been verified.',
    ),
    p(
      'Under BR-002, public store labels state "Business permit on file" and "Not verified by Canvas", or "Business permit expired". The file and its details are not public. Current-permit reminders occur 30 days before expiry, or at upload if fewer days remain, and once on expiry. Earlier permits are retained on replacement. An expired permit does not block Release 1 publishing or orders. A BIR Certificate of Registration is not collected.',
    ),
    p(
      "Under BR-003, suppliers must own or have permission to use listing text/images, and images must accurately represent products. Supplier responsibility is subject to applicable law and does not remove Canvas's own legal duties.",
    ),

    h('5. Product Listings and Inventory'),
    li('Suppliers may list products only within the categories and item types supported by Canvas.'),
    li('Required product specifications must be completed before a listing can be published.'),
    li(
      'Number specifications use the fixed units defined by Canvas and are matched exactly; unit conversion is not supported in Release 1.',
    ),
    li('Brand, condition (New), and country of origin are required listing information.'),
    li('A product description provides additional details about the listed product.'),
    li('A listing must have a positive price and between one (1) and nine (9) photos. Each photo may be up to 5 MB.'),
    li(
      'Each listing must state the number of pieces per pack as a whole number of at least one (1). The listed price is the price per pack.',
    ),
    li("Stock, order quantity, and maximum deliverable quantity use the listing's stated sale unit."),
    li(
      'Stock is not reserved before supplier acceptance. Canvas performs stock checks at the applicable order-placement, payment, and acceptance stages.',
    ),
    li(
      'Changes to a product listing do not change the product information and price snapshot stored in an order that has already been placed.',
    ),
    li(
      'If a supplier unpublishes a store, the store is hidden from new buyers, while existing open orders may continue.',
    ),
    li(
      'Release 1 uses fixed listed prices. Negotiated prices, bulk pricing, and requests for quotation (RFQ) are not supported.',
    ),
    p(
      'For Release 1 cash orders, acceptance rechecks all quantities and deducts stock only if the whole order can be supplied. A shortage blocks acceptance without any deduction; the order remains Awaiting Acceptance under its original deadline and may be declined as Out of stock.',
    ),

    h('6. Prices'),
    li(
      'Release 1 uses fixed listed prices. Negotiated prices, bulk pricing, and requests for quotation (RFQ) are not supported.',
    ),
    li(
      'The cart keeps price snapshots. If a price or fee changes before checkout, the buyer must acknowledge the change before proceeding.',
    ),
    li('Product prices, delivery fees, and lead times are locked when the buyer places the order.'),
    li(
      'Materials subtotal and delivery fee are displayed separately. A missing delivery fee is not treated as zero and prevents checkout for the affected supplier until the fee is resolved.',
    ),

    h('7. Cart, Checkout, and Order Placement'),
    li(
      'A buyer must review the selected products, quantities, delivery information, and applicable fees before placing an order.',
    ),
    li("A single checkout may create separate orders for each supplier represented in the buyer's cart."),
    li('An order is created only after the buyer selects Place Order.'),
    li('A pending delivery fee prevents order placement until the fee is resolved.'),
    li(
      'After Place Order, the buyer cannot edit the order. To make changes, the buyer must cancel the order where cancellation is available and place a new order.',
    ),
    li(
      'Canvas order summaries are not official receipts or invoices. Suppliers issue their invoices outside the application.',
    ),

    h('8. Supplier Order Acceptance and Fulfillment'),
    li(
      'A supplier must accept or decline an order as a whole. Partial acceptance and product substitutions are not supported.',
    ),
    li(
      'A supplier has twenty-four (24) hours to accept or decline an order. If no decision is made within that period, the order is automatically cancelled.',
    ),
    li('A supplier who declines an order must provide a reason.'),
    li('A supplier may mark an order as Unable to fulfill and provide a reason.'),
    li(
      "The ready-by deadline is based on the supplier's stated lead time plus a twenty-four (24)-hour grace period.",
    ),
    li("Order status and payment status are separate. Canvas presents actions according to the order's current state."),
    li(
      'Supplier failure counts may be recorded by the application. In Release 1, these counts are recorded only and are not reviewed.',
    ),
    p(
      'For Release 1 cash orders, the 24-hour response window begins at placement. The ready-by deadline counts from acceptance. Missing it automatically cancels the order. Supplier and buyer-side counts are recorded under the applicable final-outcome rules without automatic penalties in Release 1.',
    ),

    h('9. Payment Terms'),
    p(
      "Release 1 supports cash-only payment. The available cash payment method depends on the order's fulfillment type:",
    ),
    li('Cash on Delivery (COD) for delivery orders.'),
    li('Cash on Pickup for pickup orders.'),
    p(
      'Any prototype online-payment screens show simulated test outcomes only and move no real money. Release 1 orders remain cash-only. Live PayMongo payment processing, payment webhooks, and live refund operations are later-release work and are not part of the Release 1 payment scope. Users should rely on the payment method and amount shown for the actual order.',
    ),

    h('10. Delivery and Pickup'),
    li('Delivery is handled by the supplier. Release 1 does not use third-party couriers arranged through Canvas.'),
    li('Pickup may be offered as an alternative when enabled by the supplier.'),
    li(
      "Supplier delivery coverage is based on the service areas and zones configured by the supplier. The supplier's lead time may be set from zero (0) to fourteen (14) days.",
    ),
    li(
      'Delivery fees and lead times are shown as part of the order and are locked when the buyer places the order.',
    ),
    li('A product with a maximum deliverable quantity of zero (0) is pickup-only.'),
    li('Delivery deadlines and redelivery handling follow the order statuses and time limits configured in Canvas.'),
    li(
      'A buyer must collect an order marked Ready for pickup within seven (7) days (168 hours) from the time it becomes Ready for pickup.',
    ),
    li('Proof of delivery is kept by the supplier outside Canvas under the current project scope.'),
    li('Weather, road, or vehicle-related exceptions are handled according to the applicable order rules.'),
    p(
      'BR-081 allows 72 hours from Ready for delivery to select Out for delivery and record delivery or a failed attempt. Out for delivery does not restart that period. After a first failed attempt other than refusal, one redelivery is allowed within 72 hours of that attempt; another failure or timeout cancels the order. Refusal cancels immediately and is not a supplier failure.',
    ),
    p(
      'Full cash payment is required for Delivered or pickup hand-over. A delivery cash shortage is recorded as payment short; short payment at pickup means no hand-over is recorded.',
    ),

    h('11. Cancellation and Order Completion'),
    li(
      'A buyer may cancel an order before supplier acceptance through the cancellation action made available by Canvas.',
    ),
    li(
      'After supplier acceptance, the buyer may submit a cancellation request. The supplier must respond within twenty-four (24) hours. Under the stated business rule, supplier silence within that period is treated as acceptance of the cancellation request, and the ready-by deadline is paused while the request is pending.',
    ),
    li(
      'An accepted order cancelled before it reaches Ready may have its stock restored automatically under the applicable stock rule.',
    ),
    li(
      'A delivered order enters Awaiting buyer confirmation. If the buyer does not confirm receipt, the order may be automatically completed after seventy-two (72) hours, subject to the problem-report rule below.',
    ),
    li(
      'A problem report submitted while the order is Awaiting buyer confirmation stops the 72-hour auto-completion. The order instead completes 168 hours (seven days) after the original delivery or pickup hand-over, unless the buyer confirms earlier. The report remains Submitted and visible; completion does not resolve it, start a refund, or shorten the 60-day defect-report window.',
    ),
    li(
      'Cancellation, refund, and replacement functions identified as Release 2 or later are not guaranteed to be available in Release 1.',
    ),
    p(
      'After acceptance, only one cancellation request is allowed per order and only before Ready. While pending, only acceptance or decline of that request is allowed. An on-time decline resumes the ready-by timer with its remaining time. Acceptance or silence at 24 hours cancels the order and restores deducted stock; the cancellation-response deadline takes precedence if it coincides with the ready-by deadline. Once Ready, the buyer cannot cancel or ask to cancel. Unpaid cash cancellations involve no payment to refund.',
    ),

    h('12. Problem Reports, Returns, and Reviews'),
    sh('12.1 Problem Reports'),
    // "even (7) days" is as printed in the source PDF (likely "seven"); left unchanged on purpose.
    li(
      'A buyer may submit a problem report for wrong, missing, or damaged items within even (7) days from delivery or pickup hand-over.',
    ),
    li('A buyer may submit a problem report for product defects within sixty (60) days from delivery or pickup hand-over.'),
    li('Change of mind is not an accepted reason for a problem report under the current business rules.'),
    li(
      'The buyer may state a preference for replacement or refund. This preference is recorded as a request and does not mean that a replacement or refund has already been approved.',
    ),
    li(
      "A photo is requested for eligible problem reports. If the buyer cannot provide a photo for a wrong, damaged, or defective item, the buyer may select the 'I can't provide a photo' exception and provide a short reason.",
    ),
    li(
      'In Release 1, problem reports are recorded with the status Submitted. The current project scope does not describe a complete in-app dispute-resolution process.',
    ),
    li("When the reporting window closes, the application provides a notice concerning the user's legal rights."),
    p(
      'A buyer may also report Order not received while Awaiting buyer confirmation. A report does not establish fault or automatically start a refund. In the First Build, suppliers can view reports but cannot answer them. Supplier answers, approved replacements and cash refunds with proof are Second Build work.',
    ),
    p(
      'Canvas does not arrange return transport or tracking. The future supplier-caused-return rule assigns return-shipping costs to the supplier, subject to applicable law; disputed responsibility is not automatically charged to the buyer.',
    ),
    sh('12.2 Reviews'),
    p(
      'The project documents describe reviews after completed orders and supplier replies as candidate future-release functions. Their availability and detailed operating rules depend on implementation and approval.',
    ),

    h('13. User Conduct and Responsibilities'),
    li('Users must provide accurate information when registering, managing a store, publishing a listing, or placing an order.'),
    li('Suppliers must keep listing information accurate and are responsible for the quality of the products they offer.'),
    li(
      'Users must follow the applicable account, listing, ordering, payment, delivery, and pickup requirements presented by Canvas.',
    ),
    li('Users must keep their sign-in credentials and OTPs secure.'),
    li(
      "Supplier-added specification values are subject to the application's duplicate-prevention checks, length limits, and abusive-word checks.",
    ),

    h('14. Privacy and Security'),
    p(
      'The collection and handling of personal information are described in the Canvas Privacy Policy. These Terms should be read together with that Privacy Policy. Canvas applies role-based access restrictions to information such as buyer addresses and supplier business permits. The project requirements also specify HTTPS, password hashing, server-side validation, API rate limiting, audit logging, and protected backups.',
    ),
    p(
      'The application restricts access to buyer delivery addresses and supplier permits to authorized parties. Contact details are hidden after an order reaches a terminal status, as specified in the project rules.',
    ),
    p(
      "These Terms must be read with the Privacy Policy's Governing Privacy Framework, which expressly identifies Republic Act No. 10173, the Philippine Data Privacy Act of 2012, its implementing rules and applicable guidance. Business rules and deferred account features do not remove applicable data-subject rights.",
    ),
    p(
      'Under BR-107, buyer address, phone and email are hidden from suppliers after Completed, Cancelled, Declined or Expired. Permit files are restricted to the supplier and authorized team (BR-108). The original security commitments above are retained; specific implementation and backup arrangements require verification against the approved SRS.',
    ),

    h('15. Application Scope and Feature Availability'),
    p(
      'Canvas is currently scoped for homeowners and DIY buyers and hardware retailers. The following are outside the current Release 1 scope or are not planned in the supplied project documents:',
    ),
    li('Bulk logistics and negotiated or bulk orders.'),
    li('Large distributors as suppliers.'),
    li('Requests for quotation (RFQ).'),
    li('Third-party courier services arranged through Canvas.'),
    li('Bulky or specialized hauling, including sand, gravel, aggregates, ready-mix concrete, and heavy equipment.'),
    li('Partial order acceptance and substitutions.'),
    li('In-app proof-of-delivery storage.'),
    li('Verification of supplier certifications or clearances in Release 1.'),
    p(
      'The administrator module is planned for the second semester. Some messaging, blocking, reviews, online payments, refund operations, account data export, and account deletion capabilities are described as future, deferred, or candidate features. Their appearance in this document does not mean that they are currently available.',
    ),

    h('16. Changes to These Terms'),
    p(
      'These Terms may be revised when Canvas business rules, application features, or approved project requirements change. The application should maintain version information and record the applicable user acceptance. The source documents state that proposed business rules remain subject to Proponent approval.',
    ),
    p(
      'BR-130 requires acceptance-version and time records, reacceptance after material changes at next sign-in, and retention of earlier acceptances. Each order continues under the Terms and Privacy Notice versions accepted at Place Order. Refusal blocks new buyer orders or hides the supplier store from new orders, while open orders and history remain accessible.',
    ),

    h('17. Contact and Questions'),
    p('Users may direct questions about these Terms to the Canvas project team or the contact designated by the Proponent.'),
    p('To be completed before publication:'),
    li('Official Proponent / organization name: [Insert approved name]'),
    li('Official contact person or office: [Insert name or office]'),
    li('Official email address: [Insert monitored email address]'),
    li('Business or mailing address: [Insert approved contact address]'),

    h('18. Approval and Effective Date'),
    p(
      'These Terms are a draft until reviewed and approved by the Proponent. The effective date, approved version number, and method of recording user acceptance must be completed before the Terms are published or used during registration.',
    ),
    li('Approved version: [To be completed]'),
    li('Effective date: [To be completed]'),
    li('Approved by: [Proponent / authorized representative]'),
  ],
};

export const PRIVACY: LegalDocument = {
  heading: 'PRIVACY POLICY',
  subtitle: 'Canvas: Construction Supply Ordering and Management Application',
  version: 'Version 2 · 13 November 2026',
  meta: [
    { label: 'Document', value: 'Privacy Policy' },
    { label: 'Application', value: APPLICATION },
    { label: 'Status', value: STATUS },
  ],
  revisionNote: REVISION_NOTE,
  blocks: [
    h('1. Introduction'),
    p(
      'Canvas is a construction supply ordering and management application that connects homeowners and do-it-yourself (DIY) buyers with hardware retailers acting as suppliers. Through the application, buyers may browse products, check delivery coverage, compare product listings, place orders, and monitor order fulfillment. Suppliers may manage their stores, product listings, inventory, and orders.',
    ),
    p(
      'This Privacy Policy explains the personal information that Canvas may collect and use, how information is handled within the application, and the privacy and security measures described in the current project requirements.',
    ),

    h('2. Scope and Application'),
    p(
      "This Policy applies to individuals who use Canvas as buyers or suppliers. It also describes the administrator's access to information where the administrator module is implemented. The current project scope is focused on homeowners and DIY buyers and hardware retailers.",
    ),
    p(
      'Some functions described in the project documents are planned for a later release or remain subject to approval. This Policy distinguishes current Release 1 behavior from functions identified as future or deferred work.',
    ),

    h('3. Age Requirement and Account Eligibility'),
    p(
      'Canvas buyer registration is limited to individuals who are at least eighteen (18) years old. During registration, buyers must provide their date of birth for age verification. Individuals below eighteen (18) years old are not eligible to create a buyer account.',
    ),
    p(
      'Buyer accounts are created only after the user agrees to the Terms and Conditions and this Privacy Policy. Supplier registration requires acceptance of the supplier terms agreement and submission of the required business permit file. Under the current first-semester rules, buyer and supplier accounts are automatically approved; supplier permits are stored as unverified and are not represented as verified by Canvas.',
    ),
    p(
      'Under BR-130, the proposed date-of-birth check also applies to supplier registrants; a business supplier registers through an adult representative. The age and registration acknowledgement wording remain subject to adviser review.',
    ),

    h('4. Information We Collect'),
    p("Depending on the user's role and activity, Canvas may collect or store the following information:"),
    sh('4.1 Account and Contact Information'),
    li('Name and other account/profile details entered during registration or profile updates.'),
    li(
      'Email address and mobile number. The project rules require supported Philippine mobile-number formats and a unique normalized email address and mobile number per account across roles.',
    ),
    li("Date of birth, which is required for the buyer's 18-or-older eligibility check."),
    li(
      'Account credentials and authentication-related information. Passwords are handled through the authentication service and are stored using bcrypt password hashing as specified in the SRS security requirements; Canvas should not store readable passwords.',
    ),
    sh('4.2 Supplier and Store Information'),
    li(
      'Store name, business address, contact details, fulfillment type, delivery settings, service areas, zones, lead times, and other required store setup information.',
    ),
    li(
      "A supplier's business permit uploaded as a PDF, PNG, or JPEG file, including its stated expiry date. In Release 1, the permit is stored but is not verified by Canvas.",
    ),
    sh('4.3 Buyer Address and Order Information'),
    li(
      'Buyer delivery address and recipient details used for delivery coverage checks, delivery arrangements, and order fulfillment.',
    ),
    li(
      'Cart contents, selected products, quantities, price snapshots, delivery fees, order summaries, order status, payment status, and order history.',
    ),
    li('Information related to delivery or pickup, including fulfillment updates and buyer confirmation of receipt.'),
    sh('4.4 Product, Transaction, and User-Submitted Information'),
    li(
      'Product listings and related information, including product specifications, brand, condition, country of origin, descriptions, prices, stock, and product photos.',
    ),
    li(
      "Problem reports about wrong, missing, damaged, or defective items, including the user's description and any photo submitted. If a user cannot provide a photo for an eligible report, the application supports recording a short explanation.",
    ),
    li('Reviews and supplier replies where the applicable review feature is available.'),
    li(
      'Messages and reports or block-related information only if and when the messaging and related functions are implemented in a future release.',
    ),

    h('5. How We Use Information'),
    p(
      'Canvas uses the information described above for purposes connected with operating the application, including:',
    ),
    li('Creating and managing buyer and supplier accounts, checking buyer age eligibility, and authenticating users.'),
    li(
      'Verifying email addresses through one-time passcodes (OTPs), supporting sign-in, and assisting with password recovery.',
    ),
    li(
      'Creating and maintaining supplier stores, product listings, prices, inventory, delivery settings, and service coverage.',
    ),
    li(
      'Displaying products and stores, checking delivery availability, and calculating order totals based on product and delivery information.',
    ),
    li("Processing checkout and creating separate orders for each supplier included in a buyer's checkout."),
    li(
      'Supporting supplier order acceptance or decline, order preparation, delivery or pickup, order tracking, and receipt confirmation.',
    ),
    li('Recording cash-on-delivery or cash-on-pickup payment status and related order information in Release 1.'),
    li('Sending in-app order updates and deadline reminders where the notification feature is available.'),
    li('Receiving and recording problem reports, reviews, and other feedback supported by the applicable release.'),
    li('Maintaining application security, enforcing access restrictions, preventing misuse, and keeping audit records.'),
    li(
      'Supporting administrator oversight, reporting, and catalog management when the administrator module is implemented in the second semester.',
    ),

    h('6. Authentication and Account Security'),
    p(
      'Canvas uses email verification through a six-digit OTP. The current business rules specify a five-minute expiry for the OTP. Sign-in errors are designed to use non-specific messages so that the application does not reveal whether a particular account or email address exists.',
    ),
    p(
      'The SRS identifies the following security measures: role-based access control, HTTPS transport encryption, bcrypt password hashing through Supabase Auth, server-side validation against injection and tampering, API rate limiting, cryptographic tamper-evident audit logging using SHA-256 chaining, and nightly protected backups. Private cloud storage and temporary signed links with a five-minute validity period are specified for protected files.',
    ),
    p(
      'The security measures attributed above to the SRS are retained from Version 1. Their precise implementation, backup arrangements and link validity must be verified against the approved SRS and deployed application; Business Rules v5 does not independently confirm every technical value.',
    ),
    p(
      'Buyers and suppliers sign in with email, password and an email code. Remember me keeps a verified device session for up to 30 days. If no email service is connected, the prototype labels an on-screen code "Simulated code (no email sent)"; it is not real email verification. Mobile numbers are not verified in Release 1. Changed email addresses require verification at the new address (BR-127).',
    ),
    p(
      'BR-128 additionally requires server-enforced permissions, validated uploads, least-privilege named team accounts, and protected server-timestamped logs. Passwords, OTPs and payment secrets must not be logged. Authorized team views/downloads of addresses, permits and report photos are logged without copying the personal data itself. Password resets end other sessions.',
    ),

    h('7. When Information May Be Shared or Made Available'),
    p(
      'Canvas limits access to information according to user roles and the requirements of the relevant application process. Information may be made available to the following parties when needed for the stated application functions:',
    ),
    li('The buyer and the supplier involved in an order may access the order information needed to arrange and complete that order.'),
    li(
      'Suppliers may access buyer delivery and recipient information needed to fulfill an accepted delivery order. Access to buyer addresses is restricted to authorized parties.',
    ),
    li(
      'Buyers may access supplier/store and product information needed to browse, compare, and place orders. Supplier business permits are restricted and are not publicly displayed as verified documents.',
    ),
    li(
      'Authorized Canvas administrators may access information required for account management, catalog oversight, reporting, and order monitoring when the administrator module is implemented.',
    ),
    p(
      'The current SRS also specifies that contact details are hidden after an order reaches a terminal status. The project documents do not identify a list of external advertising or data-broker recipients. No such sharing should be assumed from this draft.',
    ),
    p(
      'Under BR-107, buyer address, phone number and email are hidden from the supplier once an order is Completed, Cancelled, Declined or Expired, whether or not accepted. The supplier may still see the order ID and permitted display name. Hidden fields must not be returned through lists, search, history, downloads or exports. Notifications never include these contact details.',
    ),
    p(
      'Under BR-108, only the supplier and authorized Canvas team members may access permit files through authorized links. Buyers see only the permitted public status label, never the file, permit number or expiry date. Team access is logged.',
    ),

    h('8. Payments and Financial Information'),
    p(
      'In Release 1, Canvas supports cash-only payment: Cash on Delivery for delivery orders and Cash on Pickup for pickup orders. The application records the payment status and related order information. The current Release 1 scope does not include live online payment processing.',
    ),
    p(
      "Integration with PayMongo, online payment sessions, payment webhooks, and live refunds are identified in the project documents as later-release work. If these functions are introduced, this Policy and the application's user-facing notices must be reviewed and updated to explain the information handled by the payment provider and the applicable payment process.",
    ),

    h('9. Data Retention, Account Deletion, and Data Access Requests'),
    p(
      'The supplied project documents identify account deletion and JSON data export as planned or candidate future functions, rather than confirmed Release 1 capabilities. The current rules also state that account deletion may be blocked while a user has unfinished orders or an active refund hold.',
    ),
    p(
      'The source documents do not establish specific retention periods for account records, order records, uploaded permits, reports, audit logs, or backups. They also do not define a complete deletion schedule or a current self-service process for access, correction, portability, or deletion requests. These details must be decided and added before publication of the final Policy.',
    ),
    p(
      "Under the planned BR-109 deletion function, a Submitted problem report alone does not block account deletion. Suppliers must unpublish their store and finish open orders; applicable future refund holds and approved exceptions must be enforced if refunds are introduced. Account deletion ends all sessions and removes names/contact details from other users' views while retaining order-linked records for the period pending adviser review.",
    ),
    p(
      'Self-service account deletion and JSON export are deferred application functions. Their release status does not suspend applicable data-subject rights. Requests must have a monitored privacy channel and an approved handling procedure before publication.',
    ),

    h('10. User Responsibilities and Accurate Information'),
    li('Users must provide accurate and current information when creating or updating an account, store, listing, or order.'),
    li(
      'Suppliers are responsible for the accuracy of their listings and the quality of the products they offer, as stated in the supplier terms agreement.',
    ),
    li('Suppliers must keep required store information and delivery settings complete before publishing their stores or products.'),
    li('Users should protect their login credentials and OTPs and should not share them with other people.'),

    h('11. Notifications and Communications'),
    p(
      'Canvas may provide in-app notifications about order updates and approaching deadlines, subject to the functions available in the applicable release. The business rules describe deadline reminders, including reminders twelve hours before applicable non-payment deadlines. Release 1 cash orders receive no payment-deadline reminder; a one-hour payment reminder applies only if the later online-payment process is introduced. Email OTP messages are used for account verification and sign-in-related security.',
    ),
    p(
      'A buyer-supplier messaging system, message reporting, and blocking mechanics are identified as future-release candidates. This Policy should be updated if these functions are activated, including a clear explanation of who can view messages and how long messages and related reports are retained.',
    ),
    p(
      'Order notices and reminders are in-app only in Release 1; SMS and email are not order-notification channels. Email OTPs are separate security communications (BR-126).',
    ),

    h("12. Children's Privacy"),
    p(
      'Canvas buyer accounts are restricted to people who are eighteen (18) years old or older. Canvas does not permit individuals below this age to register as buyers. If the project team becomes aware that an account was created in violation of this age requirement, the matter should be referred to the designated project/privacy contact for appropriate handling under the approved procedures.',
    ),

    h('13. Changes to This Privacy Policy'),
    p(
      "Canvas may revise this Policy when application features, business rules, or applicable requirements change. The project rules call for privacy-notice content and version tracking, and require buyers to agree to the Terms and Privacy Notice during account creation. The final application should display the applicable version and record the user's acceptance as specified in the approved requirements.",
    ),
    p(
      "Under BR-130, the Terms and Privacy Notice are shown before registration fields or permit upload and linked in account settings and the footer. Acceptance records include version and time. Material changes require acceptance at next sign-in, while earlier acceptances are kept. Each order records and continues under the versions accepted at Place Order. Users refusing a new version may finish open orders and view history, but buyers cannot place new orders and suppliers cannot receive new orders; the supplier's store is hidden.",
    ),

    h('14. Contact and Privacy Inquiries'),
    p(
      'For questions, concerns, or requests relating to personal information, users should contact the Canvas project team or the contact designated by the Proponent.',
    ),
    p('To be completed before publication:'),
    li('Official organization / Proponent name: [Insert approved name]'),
    li('Privacy contact person or office: [Insert name or office]'),
    li('Official email address: [Insert monitored email address]'),
    li('Business or mailing address: [Insert approved contact address]'),
    li('Data Protection Officer details, if applicable: [Confirm and insert]'),

    h('15. Important Release 1 Limitations'),
    p(
      'This Policy is based on the current project documents and must not imply that future functions are already available. In particular, live PayMongo payments and refunds, administrator oversight, account data export, self-service account deletion, and buyer-supplier messaging are deferred, future-release, or otherwise subject to implementation and approval. Release 1 is cash-only. Supplier business permits are stored as unverified. Problem reports are recorded as submitted and are not described in the current scope as fully adjudicated through an in-app dispute process.',
    ),

    h('16. Items Requiring Confirmation Before Approval'),
    p(
      'The following matters are not fully specified in the supplied BRPM and SRS. The Proponent and project team should resolve them before this draft is adopted as the official Privacy Policy:',
    ),
    li('The legal identity and contact details of the personal information controller and the designated privacy contact.'),
    li(
      'The complete and final list of personal information fields collected by the deployed application, including technical data such as IP addresses, device information, and usage logs, if collected.',
    ),
    li('The exact purposes and lawful bases for each category of processing, as approved by the Proponent and privacy/legal reviewer.'),
    li(
      'The hosting location, cloud service providers, authentication provider, storage providers, and any other personal information processors or service providers.',
    ),
    li(
      'Whether any personal information is transferred or stored outside the Philippines and, if so, the applicable safeguards and disclosures.',
    ),
    li('Specific retention periods and secure disposal procedures for accounts, orders, permits, photos, reports, audit logs, and backups.'),
    li(
      'The operational process and contact channel for data access, correction, objection, deletion, and other applicable data-subject requests.',
    ),
    li(
      'The process for privacy complaints, suspected data breaches, incident escalation, and required notifications. The business rules mention internal incident reporting within 24 hours; the final procedure and applicable legal notification duties must be confirmed.',
    ),
    li('The exact administrator access permissions and the date when the administrator module becomes operational.'),
    li('The final wording and version-control process for the Privacy Policy and user acceptance record.'),

    h('17. Governing Privacy Framework'),
    p(
      'The supplied Business Rules Manual references the Philippine Data Privacy Act of 2012 (Republic Act No. 10173), among other legal and project references. This draft is intended to support the project\'s privacy documentation and is not a legal opinion or a determination that the application is compliant. The Proponent should have the final Policy reviewed against the Act, its implementing rules and regulations, and applicable guidance before deployment.',
    ),
    p(
      'The Philippine privacy framework remains applicable independently of the project\'s business rules. The Data Privacy Act and its implementing rules recognize data-subject rights, subject to their applicable conditions, including information, access, correction, objection, erasure or blocking, portability, damages and complaints to the National Privacy Commission. The final Policy must explain the applicable rights and how users may exercise them.',
    ),
    p(
      "The National Privacy Commission's right-to-be-informed guidance identifies data categories, processing purposes and applicable basis, scope and methods, recipients, controller identity and contact, retention, and data-subject rights as notice content. These disclosures require completion for the actual application; registration acknowledgement alone does not establish every processing basis.",
    ),
  ],
};
