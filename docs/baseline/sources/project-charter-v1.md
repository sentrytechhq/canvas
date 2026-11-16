# Source copy: Project Charter (uploaded as v1)

> Markdown copy of a source file for the CANVAS SDD docs. Everything below the line is the source text, converted as-is. It is not a summary and adds no requirements. If this copy and the original file differ, the original file governs.
>
> - **Original file (as uploaded):** `Draft Project Charter-v1.27.08.2026 1.docx`
> - **Version and date in the filename:** v1, 27.08.2026
> - **Version and date stated inside the file:** The cover table says "Date: Nov 12, 2026" and "Revision Number: 3". Project Authorization: approver "To Be Determined (TBD)".
> - **SHA-256 of the uploaded file:** `859b7ef95d048edbc5e0fda87844171178629e880639a6bd05bec17a6864e09e`
> - **Converted:** Nov 16, 2026 (pandoc and a table clean-up script; text checked word-for-word against the original, no words missing)
> - **Review status:** Collected, converted to Markdown. Not yet read for alignment. No approval is claimed.
>
> **Conversion notes**
>
> - VERSION MISMATCH (recorded, not fixed): the SDD guide v9 lists the Project Charter as v7, but the uploaded file is named "Draft Project Charter-v1.27.08.2026", and inside it says Revision Number 3, dated Nov 12, 2026.
> - One logo image in the body (top of page 1) is shown as a placeholder. The two page header logo images and the footer ("Page of 20") are not converted.
> - The "0" before the image placeholder is text in the source.
> - There is an empty Heading 1 line before "Project Authorization" in the source; it is kept as an empty "#" line.
> - Numbered lists are written with Markdown numbers (1., 2., ...), which match the Word auto-numbering.
> - Word tables with merged cells were turned into plain Markdown tables: the merged text sits in the first cell and the cells it covered are left blank. Line breaks inside a cell are shown as `<br>`. Cell colours, fonts, highlights, column widths and page layout are not kept.

---

**Project Charter**

0[Image placeholder: image2.png, not converted]

| **Group Number: 7** |  | **Date: Nov 12, 2026** | **Revision Number: 3** |
|---|---|---|---|
| **Project Name:**<br>Canvas: A Construction Supply Ordering and Management Mobile Application for Homeowners and Hardware Retailers |  |  |  |
| **Group Members:**<br>Babao, Lourenz Mark C.<br>Bautista, John Mark D.<br>De Jesus, Raizen A.<br>Rabasto, Matthew Denver F. |  |  |  |

# Project Summary and Goals

Canvas (formerly BuildHubPH) is a proposed construction supply sourcing and purchasing platform that aims to connect buyers with suppliers through a simple, fast, and accessible application. The planned application aims to provide a centralized digital platform where buyers can browse construction and renovation materials, compare options, check availability, place orders, and arrange deliveries. Buyers will be able to communicate with suppliers and receive notifications about relevant updates, while suppliers will be able to manage their products, respond to inquiries, and process orders. The proposed system also aims to allow administrators to manage buyer and supplier accounts, review product listings, monitor platform activities, and generate reports to support efficient operations and maintain organized records. Canvas aims to make construction supply sourcing and purchasing more convenient and efficient while simplifying the management of users, products, and orders.

Construction material sourcing traditionally requires customers to visit multiple stores or contact different suppliers to identify needed materials, compare prices, check stock availability, and arrange deliveries or pickups. Hardware retailers must also monitor inventory, update stock records, and manage customer orders to ensure that product information reflects available supplies. Inaccurate inventory records, limited access to product information, and difficulties coordinating with multiple suppliers can make purchasing time-consuming and inconvenient, potentially leading to additional expenses, purchasing delays, unavailable materials, and disruptions to construction or renovation activities. Administrators also face challenges in managing user accounts, reviewing product listings, monitoring platform activities, generating reports, and maintaining organized records as the number of users, products, and orders grows. These activities can increase the time, effort, and inconvenience involved in sourcing and purchasing construction materials.

Canvas aims to address these challenges by providing a more organized, accessible, and efficient approach to construction supply sourcing and purchasing through a centralized digital platform. It will allow buyers to browse construction materials, compare prices, check stock availability, place orders, and arrange deliveries or pickups. Suppliers will be able to manage product listings, update inventory information, and process customer orders, while administrators will oversee platform activities and maintain organized records. The system aims to reduce the time and effort required to find materials, complete transactions, and manage operations while minimizing manual administrative work. Overall, Canvas aims to make construction supply transactions and platform management more convenient and efficient.

The Philippine construction industry presents a potential market for digital platforms that improve construction supply sourcing and purchasing. According to the Philippine Statistics Authority ([PSA, 2026](https://psa.gov.ph/statistics/construction/pcs/node/1684083760?utm_source=chatgpt.com)), the value of construction projects covered by approved building permits reached ₱601.42 billion in 2025, a 6.7% increase from 2024. The PSA also reported that 36.7% of Filipinos aged 10 and older who used the internet purchased goods or services online in 2024, up from 23.7% in 2019, while 69.4% of online buyers preferred delivery for their purchases ([PSA, 2025](https://rsso02.psa.gov.ph/content/highlights-2024-national-information-and-communications-technology-household-survey-2024-2?utm_source=chatgpt.com)). These trends present an opportunity for Canvas to serve the construction supply market by providing a digital purchasing channel for buyers and expanding suppliers' reach. Thus, Canvas has the potential to support the construction industry's growth and the increasing adoption of convenient digital purchasing channels.

# Project Scope (System Features)

Defines the project’s design, development, and testing activities, including the project components and tools to be used.

## System Components

A. Buyer Module - The buyer shall be able to purchase construction supplies, request delivery of purchased items, and confirm receipt of delivered orders.

1.  Login and Registration - The system allows the buyer to register an account, log in using credentials and OTP verification, and reset a forgotten password.

2.  Product Browsing - The system allows the buyer to search and browse construction supplies from different suppliers and view supplier information.

3.  Product Selection - The system allows the buyer to view product details, prices, and availability, then select products and quantities for purchase.

4.  Order Placement - The system allows the buyer to review selected products, enter delivery information, choose a payment method, and place an order.

5.  Order Management - The system allows the buyer to track order and delivery status, view order history, cancel orders not yet accepted by the supplier, and confirm receipt of delivered items.

6.  Messaging System - The system allows the buyer to send and receive messages with suppliers about products, orders, and delivery.

7.  Notification Management - The system allows the buyer to receive notifications about orders, payments, deliveries, and new messages.

8.  Complaints and Returns - The system allows the buyer to report wrong, damaged or missing items from delivered orders and track the report.

B. Supplier Module - The supplier shall be able to offer construction supplies, manage buyer orders, and coordinate the delivery of purchased items.

1.  Login and Registration - The system allows the supplier to register an account using business information, log in using credentials and OTP verification, and reset a forgotten password.

2.  Store Management - The system allows the supplier to set up and update store information for buyers to view.

3.  Product Management - The system allows the supplier to add, update, and remove products, organize them by category, and manage prices and availability.

4.  Order Management - The system allows the supplier to view buyer orders, accept or decline orders, update order status, and view completed orders.

5.  Delivery Management - The system allows the supplier to view delivery information and update delivery status until the order is delivered.

6.  Messaging System - The system allows the supplier to send and receive messages with buyers about products, orders, and delivery.

7.  Notification Management - The system allows the supplier to receive notifications about new orders, order updates, and new messages.

8.  Complaints and Returns - The system allows the supplier to view buyer problem reports about delivered orders and message the buyer.

C. Admin Module - The administrator shall be able to oversee buyers, suppliers, products, and orders on the platform and generate reports. All admin functions are built in the second semester. In the first semester, accounts, stores and listings are approved automatically and the team prepares the product catalog data.

1.  Login - The system allows the administrator to log in using credentials and OTP verification and reset a forgotten password.

2.  Dashboard - The system allows the administrator to view key platform information, including users, products, and orders, in one place.

3.  User Management - The system allows the administrator to view and manage buyer and supplier accounts.

4.  Product Oversight - The system allows the administrator to review supplier product listings and remove products that violate platform rules.

5.  Report Generation - The system allows the administrator to generate reports on users, products, and orders.

6.  Notification Management - The system allows the administrator to receive and view administrative notifications.

## Development Tools and Technologies

| Classification                               | Tool/Technology | Purpose                                                                                        |
|----------------------------------------------|-----------------|------------------------------------------------------------------------------------------------|
| 1\. Project Management & Collaboration       | Jira            | Task, sprint and project tracking                                                              |
|                                              | Confluence      | Project knowledge base and team documentation                                                  |
| 2\. Documentation & Productivity             | Google Docs     | Collaborative document creation                                                                |
|                                              | Google Sheets   | Collaborative tabular data, tracking and analysis                                              |
|                                              | Google Drive    | File storage and sharing                                                                       |
| 3\. UI/UX Design & Prototyping               | Figma           | Finalization of High-fidelity UI design, detailed interface design and interactive prototyping |
|                                              | Figma Make      | Interface iteration, AI-assisted prototyping and design refinement                             |
|                                              | Claude Design   | High-fidelity design ideation, interface concepts and design refinement                        |
|                                              | Canva           | Visual and presentation design                                                                 |
|                                              | Lucidchart      | Diagrams, flowcharts and system modeling                                                       |
|                                              | Google Stitch   | Early frontend ideation, rapid interface exploration and iterative design concepts             |
| 4\. Software Development / IDEs              | IntelliJ IDEA   | Mobile application development, code editing, debugging and project management                 |
|                                              | Visual Studio   | Web application development, code editing, debugging and development                           |
| 5\. Version Control & Source Code Management | Git             | Distributed version control                                                                    |
|                                              | GitHub          | Remote repository, collaboration and source-code management                                    |
| 6\. AI-Assisted Development & Productivity   | Claude Chat     | AI-assisted development, analysis and documentation                                            |
|                                              | Claude Code     | AI-assisted coding, codebase management and implementation                                     |
|                                              | Codex           | AI-assisted software development and Interface Iterations                                      |
|                                              | ChatGPT         | AI-assisted analysis, documentation and development support                                    |
| 7\. Software Testing                         | Manual Testing  | Human-executed functional/usability testing                                                    |
|                                              | Apache JMeter   | Performance and load testing                                                                   |

# Project Milestones

Defines key deliverables, processes, activities/deliverables, and target dates for tracking project progress.

| **Milestone 1: Planning and Analysis Phase** |  |  |  |
|---|---|---|---|
| Number | Processes | Deliverables | Target Date |
| 1 | Project Initiation | Project Context<br>(Concept Paper) | **Sep 21, 2026** |
|  |  | Developers’ Profile | **Sep 21, 2026** |
|  |  | System Request | **Sep 21, 2026** |
|  |  | Case Analysis Report | **Sep 21, 2026** |
|  |  | Project Charter | **Sep 21, 2026** |
|  |  | Project Timeline (Gantt Chart) | **Sep 21, 2026** |
| 2 | UX Design (User Research)<br>*based on the research methodology, findings and project requirements.* | User Research<br>Survey Questionnaire | **Sep 24, 2026** |
|  |  | User Bios | **Sep 21, 2026** |
|  |  | Empathy Map | **Sep 28, 2026** |
|  |  | User Stories with<br>Acceptance Criteria | **Sep 28, 2026** |
| 3 | Requirements Engineering (RE) | Software Requirements<br>Specification (SRS) | **Sep 28, 2026** |

| **Milestone 2: Design Phase** |  |  |  |  |
|---|---|---|---|---|
| Number | Processes |  | Deliverables | Target Date |
| 4 | System Design and Architecture | Data Flow and Process Modeling (DFD) | Logical<br>Data Flow Diagram (DFD)<br>• Context Diagram (Level 0)<br>• Parent Diagram (Level 1)<br>• Child Diagram (Level 2) | **Oct 17, 2026** |
|  |  | System Modeling (UML) | **Behavioral Diagram(s)** | **Oct 17, 2026** |
|  |  |  | Use Case Diagram | **Oct 17, 2026** |
|  |  | Database Design and Architecture (ERD) | **Data Modeling** | **Oct 17, 2026** |
|  |  |  | Entity Relationship Diagram (ERD)<br>Database Normalization<br>• First Normal Form (1NF)<br>• Second Normal Form (2NF)<br>• Third Normal Form (3NF)<br>• Cardinalities<br>• Keys<br>• Degrees of Relationship | **Oct 17, 2026** |
|  |  |  | Relational Schema | **Oct 17, 2026** |
|  |  |  | **Data Specification** | **Oct 17, 2026** |
|  |  |  | Data Dictionary | **Oct 17, 2026** |
| 5 | User Interface Designs and Prototyping<br>(Figma Design) |  | Design System<br>(Sticker Sheet) | **Oct 12, 2026** |
|  |  |  | High-Fidelity<br>Design and Prototype | **Oct 18, 2026** |
|  |  |  | **ELEC1: Mobile Applications Development** |  |
|  |  |  | **Login and Registration** | **Oct 18, 2026** |
|  |  |  | Registration Page | **Oct 18, 2026** |
|  |  |  | Login Page | **Oct 18, 2026** |
|  |  |  | OTP Verification Page | **Oct 18, 2026** |
|  |  |  | Forgot Password Page | **Oct 18, 2026** |
|  |  |  | Reset Password Page | **Oct 18, 2026** |
|  |  |  | **Buyer Module** | **Oct 18, 2026** |
|  |  |  | Product Browsing Page | **Oct 18, 2026** |
|  |  |  | Product Selection Page | **Oct 18, 2026** |
|  |  |  | Order Placement Page | **Oct 18, 2026** |
|  |  |  | Order Management Page | **Oct 18, 2026** |
|  |  |  | Messaging System | **Oct 18, 2026** |
|  |  |  | Notification Management | **Oct 18, 2026** |
|  |  |  | Complaints and Returns | **Oct 18, 2026** |
|  |  |  | **Supplier Module** | **Oct 18, 2026** |
|  |  |  | Store Management Page | **Oct 18, 2026** |
|  |  |  | Product Management Page | **Oct 18, 2026** |
|  |  |  | Order Management Page | **Oct 18, 2026** |
|  |  |  | Delivery Management Page | **Oct 18, 2026** |
|  |  |  | Messaging System | **Oct 18, 2026** |
|  |  |  | Notification Management | **Oct 18, 2026** |
|  |  |  | Complaints and Returns | **Oct 18, 2026** |
|  |  |  | **ELEC2: Web Applications Framework w/ SEO** |  |
|  |  |  | **Admin Module** | **2nd Semester** |
|  |  |  | Dashboard Page |  |
|  |  |  | User Management Page |  |
|  |  |  | Product Oversight Page |  |
|  |  |  | Report Generation Page |  |
|  |  |  | Notification Management |  |

| **Milestone 3: Development Phase** |  |  |  |  |
|---|---|---|---|---|
|  | **ELEC1: Mobile Applications Development** |  |  |  |
|  | Deliverables (Functional Components) |  |  |  |
| Number | Module/Epic/<br>Component | Subcomponent | General Description | Target Date |
| 2.1, 3.1 | Login and Registration | Registration | **Buyer Registration Form** | **Oct 20, 2026** |
|  |  |  | Allows buyers to register for an account. | **Oct 20, 2026** |
|  |  |  | **Supplier Registration Form** | **Oct 20, 2026** |
|  |  |  | Allows suppliers to register for an account, submit business documents, and accept supplier terms. | **Oct 20, 2026** |
|  |  | Login | Allows users to log in, verify their identity, recover and reset passwords, and log out. | **Oct 20, 2026** |
| 2 | **Buyer Module** |  |  | **Oct 22, 2026** |
| 2.2 | Product Browsing | Product Catalog | Allows buyers to search, filter, sort, and browse products and supplier stores. | **Oct 22, 2026** |
| 2.3 | Product Selection | View Product Details | Allows buyers to view product details, prices, availability, and supplier information. | **Oct 22, 2026** |
| 2.4 | Order Placement | Cart | Allows buyers to add, view, update quantities, and remove products from their cart. | **Oct 22, 2026** |
|  |  | Checkout | Allows buyers to review order details, provide delivery information, place orders, and receive order confirmations. | **Oct 22, 2026** |
| 2.5 | Order Management | Order Status Management | Allows buyers to track order statuses, receive updates, and view order history and details. | **Oct 22, 2026** |
|  |  | Reviews and Ratings | Allows buyers to view and submit product reviews and ratings. | **Oct 22, 2026** |
| 2.6 | Messaging System |  | Allows users to send, receive, and view messages. | **Oct 22, 2026** |
| 2.7 | Notification Management |  | Allows users to receive and view notifications for new messages and order updates. | **Oct 22, 2026** |
| 2.8 | Components and Returns |  | Allows buyers to report wrong, damaged, or missing items and track report status. | **Oct 22, 2026** |
| 3 | **Supplier Module** |  |  | **Oct 24, 2026** |
| 3..2 | Store Management | Store<br>Creation | Allows suppliers to create, edit, and publish their stores. | **Oct 24, 2026** |
| 3.3 | Product Management | Product Creation | Allows suppliers to add, edit, remove, categorize, and manage product details and images. | **Oct 24, 2026** |
|  |  | Price & Availability | Allows suppliers to set and update product prices and availability. | **Oct 24, 2026** |
| 3.4 | Order Management |  | Allows suppliers to view, confirm, decline, and update orders and review order history. | **Oct 24, 2026** |
|  |  | Review Feedback<br>and Ratings | Allows suppliers to view and respond to customer reviews and ratings. | **Oct 24, 2026** |
|  |  | Fulfillment Exceptions | Allows suppliers to manage order cancellations, unfulfilled orders, delivery issues, refunds, and replacement suppliers. | **Oct 24, 2026** |
| 3.5 | Delivery Management |  | Allows suppliers to view delivery information and update delivery statuses. | **Oct 24, 2026** |
|  |  | Delivery Zones, Fees, Capacity and Pickup | Allows suppliers to set service areas, delivery fees, lead times, delivery capacities, fulfillment methods, and record pickup handovers. | **Oct 24, 2026** |
| 3.6 | Messaging System |  | Allows users to send, receive, and view messages. | **Oct 24, 2026** |
| 3.7 | Notification Management |  | Allows users to receive and view notifications for new messages and order updates. | **Oct 24, 2026** |
| 3.8 | Complaints and Returns |  | Allows suppliers to view buyer problem reports and communicate with buyers about reported issues. | **Oct 24, 2026** |
|  | **ELEC2: Web Applications w/ SEO** |  |  |  |
| 4 | **Admin Module** |  |  |  |
| 4.2 | Dashboard |  | Allows administrators to view user and order statistics. | **2nd Semester** |
| 4.3 | User Management |  | Allows administrators to view user accounts and information, approve accounts, suspend accounts, and reactivate suspended accounts. |  |
| 4.4 | Product Oversight |  | Allows administrators to review product information, flag listings, and remove unauthorized products. |  |
|  |  | Category and Specification Management | Allows administrators to manage product categories, item types, required specifications, and supplier-submitted specification values. |  |
| 4.5 | Report Generation |  | Allows administrators to generate, view, and export reports. |  |
| 4.6 | Notification Management |  | Allows administrators to receive and view administrative notifications. |  |

| **Milestone 4: Testing Phase** |                   |                          |                                            |                 |
|--------------------------------|-------------------|--------------------------|--------------------------------------------|-----------------|
| Number                         | Processes         |                          | Deliverables                               | Target Date     |
| 5                              | System Testing    | Functional Test Plan     | Functional Test Plan                       | **Nov 4, 2026** |
|                                |                   |                          | Functional Test Results                    | **Nov 4, 2026** |
|                                |                   |                          | Functional Test Summary                    | **Nov 4, 2026** |
|                                |                   | Non-Functional Test Plan | Non-Functional Test Plan                   | **Nov 4, 2026** |
|                                |                   |                          | Non-Functional Test Results                | **Nov 4, 2026** |
|                                |                   |                          | Non-Functional Test Summary                | **Nov 4, 2026** |
|                                | Usability Testing |                          | System Usability Scale (SUS) Questionnaire | **Nov 9, 2026** |
|                                |                   |                          | System Usability Scale (SUS) Results       | **Nov 9, 2026** |
|                                |                   |                          | System Usability Scale (SUS) Summary       | **Nov 9, 2026** |

| **Milestone 5 – Deployment Phase** |  |  |  |
|---|---|---|---|
| Number | Deliverables |  | Target Date |
| 6 | Cloud Hosting and Deployment Platform | Vercel | **2nd Semester** |
| 7 | Final Software Development Documentation | Final Working<br>Mobile Application | **Nov 13, 2026** |
|  |  | Elective 1: Mobile Applications Development Documentation<br>(User’s Manual) | **Nov 13, 2026** |
|  |  | Individual Report | **Nov 13, 2026** |
|  |  | Complete Source Code<br>and Project Files (Github, GDrive) | **Nov 13, 2026** |
|  |  | Figma Designs | **Nov 13, 2026** |
|  |  | Software Engineering 1,<br>Human-Computer Interaction,<br>Algorithms and Complexity,<br>Information Assurance and Security Documentation | **Nov 13, 2026** |
|  |  | Final Project-Based Learning (PBL) Presentation Deck | **Nov 13, 2026** |
|  |  | Modeling and Simulation (ModSimu) Documentation | **Nov 20, 2026** |
|  |  | Modeling and Simulation (ModSimu) Presentation Deck | **Nov 20, 2026** |
|  |  | Modeling and Simulation (ModSimu) Complete Project Files (AnyLogic) | **Nov 20, 2026** |
|  |  | Discrete Structures 2 (DiscStru2) Documentation | **Nov 20, 2026** |

# Project Organizational Structure

Identifies the project team and stakeholders, including their roles, responsibilities, and contact information.

| **Number** | **Name** | **Role** | **Responsibilities** | **Contact Details** |
|---|---|---|---|---|
| **Software Development Team** |  |  |  |  |
| 1 | Lourenz Mark C. Babao | **Primary Role:** Lead Back-End Developer<br>**Secondary Role:** Database Administrator,<br>Business Analyst<br>**Supporting Role:**<br>Back-End Tester | 1.  Develop and maintain back-end services and APIs.<br>2.  Integrate system logic with the database.<br>3.  Design and maintain the system's data architecture and database structure.<br>4.  Analyze and document business and system requirements.<br>5.  Develop and validate business process flows.<br>6.  Assist in creating and reviewing user stories.<br>7.  Test APIs, business logic and back-end functionalities. | [<u>LOURENZ MARK BABAO</u>](mailto:lbabao.k12256553@umak.edu.ph) |
| 2 | John Mark D. Bautista | **Primary Role:** UI/UX Designer<br>**Secondary Roles:**<br>Lead Business Analyst,<br>Front-End Developer<br>**Supporting Roles:**<br>UI/UX Tester | 1.  Develop user personas and user flows.<br>2.  Design wireframes, mockups and prototypes based on user and system requirements.<br>3.  Gather and analyze business requirements, and support project planning and coordination.<br>4.  Develop and review user stories.<br>5.  Develop front-end interfaces based on approved designs.<br>6.  Establish interface layouts, visual hierarchy and design consistency.<br>7.  Test usability, interface consistency and overall user experience. | [<u>JOHN MARK BAUTISTA</u>](mailto:jbautista.k12255623@umak.edu.ph) |
| 3 | Raizen A. De Jesus | **Primary Role:** Project Lead<br>**Secondary Roles:**<br>Lead Systems Analyst,<br>Lead Database Administrator, Quality Assurance Lead<br>**Supporting Role:**<br>Back-End Developer | 1.  Lead the overall project development and create and maintain the project schedule.<br>2.  Assign, coordinate, and monitor team tasks, project activities, and deliverables.<br>3.  Coordinate sprint meetings, project discussions, and team communication.<br>4.  Manage system change requests, project approvals, and reviews of technical research to support development decisions.<br>5.  Lead system analysis by defining system requirements, core workflows, and component dependencies.<br>6.  Lead the design, maintenance, and management of the project database.<br>7.  Establish and monitor the overall testing and quality assurance process.<br>8.  Develop and maintain assigned back-end functionalities. | [<u>RAIZEN DE JESUS</u>](mailto:rdejesus.k12254611@umak.edu.ph) |
| 4 | Matthew Denver F. Rabasto | **Primary Role:** Lead Front-End Developer<br>**Secondary Role:** Lead Researcher,<br>Systems Analyst<br>**Supporting Role:**<br>Front-End Tester | 1.  Lead the development and implementation of front-end features.<br>2.  Integrate front-end components with back-end services and APIs.<br>3.  Conduct and coordinate project-related research.<br>4.  Gather, evaluate and consolidate relevant research references and findings.<br>5.  Analyze system requirements and identify system components, dependencies and interactions.<br>6.  Conduct front-end functionality and compatibility testing.<br>7.  Document and report identified front-end and system issues. | [<u>MATTHEW DENVER RABASTO</u>](mailto:mrabasto.k12255403@umak.edu.ph) |
| **Project Advisers** |  |  |  |  |
| 5 | Asst. Prof. Era Marie F. Gannaban, MIT | Software Engineering 1 (SoftEng1)<br>Course Adviser,<br>Project Manager | The SoftEng1 Course Adviser provides technical advice and guidance to improve software development processes and ensure that appropriate software engineering practices are followed.<br>The responsibilities are as follows:<br>1\. Assess and analyze the clients’ existing processes and suggest recommendations to optimize the software development workflows.<br>2\. Assist in defining project goals, milestones, and timelines.<br>3\. Advise on the selection of appropriate programming languages, frameworks, and tools for design and development.<br>4\. Establish quality assurance processes to catch and fix issues early in the development life cycle.<br>5\. Review the quality and progress of the software development process and suggest improvements when necessary. | [<u>ERA MARIE GANNABAN</u>](mailto:eramarie.gannaban@umak.edu.ph) |
| 6 | Asst. Prof. Era Marie F. Gannaban, MIT | Human-Computer Interaction (HCI) Course Adviser,<br>Project Manager | The HCI Course Adviser provides technical advice and guidance to improve the system's usability and user experience based on the needs and preferences of the target users.<br>1\. Identify usability issues and areas for enhancement.<br>2\. Understand the needs and preferences of the target users.<br>3\. Helps identify the personas and user flows.<br>4\. Provide recommendations to improve usability and user engagement.<br>5\. Review the overall user experience and suggest improvements when necessary. | [<u>ERA MARIE GANNABAN</u>](mailto:eramarie.gannaban@umak.edu.ph) |
| 7 | Asst. Prof. Christian M. Michael Mansueto, MIS-ITEM | Elective (Elec1): Mobile Applications Development Course Adviser | The Mobile Applications Development Course Adviser provides technical advice and guidance to improve the mobile application development practices.<br>The responsibilities are as follows:<br>1\. Provide guidance on mobile application development principles<br>2.Advise on appropriate mobile development frameworks, tools, and technologies<br>3\. Review the mobile application's structure and implementation<br>4\. Provide feedback on mobile-specific features and functionality<br>5\. Recommend improvements to mobile application performance, compatibility, and usability | [<u>CHRISTIAN MICHAEL MANSUETO</u>](mailto:christianmichael.mansueto@umak.edu.ph) |
| 9 | Assoc. Prof. Nomar B. Maestro, MSCS | Algorithm and Complexity (AlgoCom)<br>Course Adviser | The AlgoCom Course Adviser provides technical advice and guidance to improve the software development processes related to algorithms and computational complexity.<br>The responsibilities are as follows:<br>1\. Provide guidance on algorithm design and implementation principles<br>2\. Advise on appropriate algorithms and data structures for specific system requirements<br>3\. Review the efficiency and correctness of implemented algorithms<br>4\. Provide feedback on algorithmic solutions and computational approaches<br>5\. Recommend improvements to algorithm performance, time complexity, and space complexity | [<u>Nomar Maestro</u>](mailto:nomar.maestro@umak.edu.ph) |
| 10 | Assoc. Prof. Nomar B. Maestro, MSCS | Information Assurance and Security (IAS) Course Adviser | The IAS Course Adviser provides technical advice and guidance to improve the system's information security and ensure the protection of data and system resources.<br>The responsibilities are as follows:<br>1\. Identify potential security risks, vulnerabilities, and areas for improvement.<br>2\. Provide guidance on information security principles and practices.<br>3\. Advise on appropriate security controls and measures for protecting data and system resources.<br>4\. Provide recommendations to improve data confidentiality, integrity, and availability.<br>5\. Review the overall security of the system and suggest improvements when necessary. | [<u>Nomar Maestro</u>](mailto:nomar.maestro@umak.edu.ph) |
| 11 | Asst. Prof. Janice Pola D. Congzon, MIT | Modeling and Simulation (ModSimu)<br>Course Adviser | The ModSimu Course Adviser provides technical advice and guidance to improve the system's modeling and simulation processes and ensure that appropriate modeling and simulation techniques are applied.<br>The responsibilities are as follows:<br>1\. Identify appropriate modeling and simulation techniques for the system.<br>2\. Provide guidance on developing models that represent the system's processes and behavior.<br>3\. Advise on appropriate simulation methods, tools, and approaches.<br>4\. Review the accuracy and validity of the models and simulation results.<br>5\. Recommend improvements to the modeling and simulation processes when necessary. | [<u>JANICE POLA CONGZON</u>](mailto:janicepola.congzon@umak.edu.ph) |
| 12 | Dr. Niño A. Narido, DIT, DASSM | Discrete Structures 2 (DiscStru2)<br>Course Adviser | The DiscStru2 Course Adviser provides technical advice and guidance to improve the application of discrete structures and mathematical concepts in the system.<br>The responsibilities are as follows:<br>1\. Provide guidance on relevant discrete structures and mathematical principles.<br>2\. Advise on appropriate mathematical and logical approaches for system-related problems.<br>3\. Review the application of discrete structures and mathematical concepts in the system.<br>4\. Provide feedback on the use of logic, relations, functions, graphs, and other relevant concepts.<br>5\. Recommend improvements to the application of discrete structures and mathematical approaches when necessary. | [<u>Nino Narido</u>](mailto:nino.narido@umak.edu.ph) |
| **Client** |  |  |  |  |
| 12 | Edward D. Udtohan, MPA, RN | Business Proponent | The Business Proponent provides the business concept, requirements, and direction to guide the development of the proposed application. The responsibilities are as follows:<br>1.  Provide the business concept, objectives, and requirements<br>2.  Communicate business needs and expectations to the project team<br>3.  Review and provide feedback on proposed system features and functionalities<br>4.  Validate requirements and proposed solutions against business objectives<br>5.  Review and approve major project deliverables and decisions | [<u>EDWARD UDTOHAN</u>](mailto:edward.udtohan@umak.edu.ph) |

# 

# Project Authorization

| **No.** | **Approved by:**       | **Role** | **Signature** | **Date** |
|---------|------------------------|----------|---------------|----------|
| 1       | To Be Determined (TBD) | —        | —             | —        |

**Legend**

1.  **Omitted**

    1.  An item was **omitted** because it may have been required in the adviser’s previous classes or requirements, but it was NOT explicitly required for this class or project.

2.  **N/A (Not Applicable)**

    1.  The item was marked as **N/A** because it was either NOT explicitly required or was explicitly identified as optional in the adviser-provided templates or forms, and was therefore determined by the team to be not required for this project.

3.  **Blank or No Value: TBD (To Be Determined) or ‘—’**

    1.  The specific item was still under discussion and/or finalization at the time of submission.

4.  **Subcomponent**

    1.  In the Development Phase Table, **a blank cell** under the Subcomponent column indicates that no separate subcomponent was specified because the Epic/Component already clearly and intuitively defines the function or scope of the item.

    2.  A named **Subcomponent may have distinct interface elements or functions** when explicitly required by the System Requirements Specification (SRS),

    3.  **while others serve only as logical groupings of related Functional Activities** within the overarching Module/Epic/Component for software developers to understand and organize during development.

        1.  For example, **Price & Availability** may group activities such as setting and updating product prices and availability without necessarily requiring a separate Price & Availability page or button.

5.  **Target Dates**

    1.  **Target dates** set to December 1, 2025 indicate that the specific item is still pending finalization.

6.  **Implied Processes and Supporting Activities**

    1.  The processes and deliverables listed in the tables are those **explicitly required or documented** for the project. They are **not exhaustive**. Additional processes or supporting activities may be implied or necessary to produce a listed deliverable, even when they are not separately stated. For example, a **Case Analysis Report** may result from a **Preliminary Investigation** during project initiation, while **data analysis** follows data collection in **User Research**. Similarly, **Information Architecture** involves supporting activities such as content organization, labeling, hierarchy, and navigation planning, even when these are not separately required as deliverables.

*xxxxx Nothing Follows xxxxx*
