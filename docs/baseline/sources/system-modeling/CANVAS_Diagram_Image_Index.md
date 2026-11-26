# CANVAS Diagram Image Index

Use this index to identify a diagram image and find its relationships without relying on its visual layout alone. IDs below are local navigation identifiers introduced for this documentation; original diagram names, process IDs, table names and draw.io cell IDs remain unchanged.

There are **16 images**: one Use Case diagram, nine DFD diagrams covering Levels 0–2, and six ERD views. The Data Dictionary is a field specification, not an additional diagram image.

## Visual image register

![Sixteen CANVAS diagrams identified by image ID](assets/Diagram_Image_Contact_Sheet.png)

## Image register

| Image ID | Diagram | PDF image page | Image | Relationship documentation |
| --- | --- | --- | --- | --- |
| UC-01 | Use Case Diagram | 1 | [PNG](assets/UC-01_use-case-diagram.png) / [SVG](assets/UC-01_use-case-diagram.svg) | [CANVAS_Use_Case_Diagram.md](CANVAS_Use_Case_Diagram.md#image-uc-01-relationship-map) |
| DFD-L0-01 | Context Diagram | 4 | [PNG](assets/DFD-L0-01_context-diagram.png) / [SVG](assets/DFD-L0-01_context-diagram.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l0-01-relationship-map) |
| DFD-L1-01 | Parent Diagram | 7 | [PNG](assets/DFD-L1-01_parent-diagram.png) / [SVG](assets/DFD-L1-01_parent-diagram.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l1-01-relationship-map) |
| DFD-L2-01 | Child Diagram 1.0 | 11 | [PNG](assets/DFD-L2-01_child-diagram-1-0.png) / [SVG](assets/DFD-L2-01_child-diagram-1-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-01-relationship-map) |
| DFD-L2-02 | Child Diagram 2.0 | 15 | [PNG](assets/DFD-L2-02_child-diagram-2-0.png) / [SVG](assets/DFD-L2-02_child-diagram-2-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-02-relationship-map) |
| DFD-L2-03 | Child Diagram 3.0 | 19 | [PNG](assets/DFD-L2-03_child-diagram-3-0.png) / [SVG](assets/DFD-L2-03_child-diagram-3-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-03-relationship-map) |
| DFD-L2-04 | Child Diagram 4.0 | 22 | [PNG](assets/DFD-L2-04_child-diagram-4-0.png) / [SVG](assets/DFD-L2-04_child-diagram-4-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-04-relationship-map) |
| DFD-L2-05 | Child Diagram 5.0 | 25 | [PNG](assets/DFD-L2-05_child-diagram-5-0.png) / [SVG](assets/DFD-L2-05_child-diagram-5-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-05-relationship-map) |
| DFD-L2-06 | Child Diagram 6.0 | 27 | [PNG](assets/DFD-L2-06_child-diagram-6-0.png) / [SVG](assets/DFD-L2-06_child-diagram-6-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-06-relationship-map) |
| DFD-L2-07 | Child Diagram 7.0 | 31 | [PNG](assets/DFD-L2-07_child-diagram-7-0.png) / [SVG](assets/DFD-L2-07_child-diagram-7-0.svg) | [CANVAS_DFD.md](CANVAS_DFD.md#image-dfd-l2-07-relationship-map) |
| ERD-00 | ERD - OVERVIEW | 56 | [PNG](assets/ERD-00_erd-overview.png) / [SVG](assets/ERD-00_erd-overview.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-00-relationship-map) |
| ERD-01 | ERD - ACCOUNT | 63 | [PNG](assets/ERD-01_erd-account.png) / [SVG](assets/ERD-01_erd-account.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-01-relationship-map) |
| ERD-02 | ERD - STORE AND CATALOG | 67 | [PNG](assets/ERD-02_erd-store-and-catalog.png) / [SVG](assets/ERD-02_erd-store-and-catalog.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-02-relationship-map) |
| ERD-03 | ERD - CART AND CHECKOUT | 71 | [PNG](assets/ERD-03_erd-cart-and-checkout.png) / [SVG](assets/ERD-03_erd-cart-and-checkout.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-03-relationship-map) |
| ERD-04 | ERD - CASH AND FULFILLMENT | 76 | [PNG](assets/ERD-04_erd-cash-and-fulfillment.png) / [SVG](assets/ERD-04_erd-cash-and-fulfillment.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-04-relationship-map) |
| ERD-05 | ERD - REPORTS AND NOTIFICATIONS | 80 | [PNG](assets/ERD-05_erd-reports-and-notifications.png) / [SVG](assets/ERD-05_erd-reports-and-notifications.svg) | [CANVAS_ERD.md](CANVAS_ERD.md#image-erd-05-relationship-map) |

## How images relate to one another

| Image or group | Relationship to other documents and images |
| --- | --- |
| UC-01 | Identifies Buyer and Supplier functions; use the DFD for their internal processing and data exchanges. This functional correspondence is not an asserted one-to-one mapping from every oval to a subprocess. |
| DFD-L0-01 | Process 0 is decomposed into the seven parent processes in DFD-L1-01. |
| DFD-L1-01 | Parent processes 1.0–7.0 are expanded in DFD-L2-01 through DFD-L2-07 respectively. |
| DFD-L2-01–07 | Each view records detailed subprocess flows and logical stores. Use the DFD's logical-to-physical table crosswalk to find the related Dictionary tables and ERD views. |
| ERD-00 | Consolidates the application schema; ERD-01–05 expand Accounts, Store and Catalog, Cart and Checkout, Cash and Fulfillment, and Reports and Notifications. |
| Data Dictionary | Defines the 189 application fields represented across the detailed ERD panels. It supplies types and constraints for interpreting the relationship tables. |

## Relationship interpretation

The relationship maps were reconstructed from the original draw.io connector endpoint coordinates and arrow/cardinality styles, together with node labels. Many connectors use absolute coordinates rather than attached source/target IDs. Endpoints were matched to the source shapes; diagram images remain beside the tables for comparison. Rotated and separately positioned flow captions were resolved from the source drawing. Drawing connector IDs are retained on each row.

Use Case maps distinguish undirected actor associations from include/extend dependencies. DFD maps state From, Data or condition, and To. ERD maps record the connecting foreign key and the two endpoint cardinalities as drawn. The ERD overview has a consolidated list of 30 foreign-key relationships sourced from the Dictionary and detailed panels.

A relationship transcription preserves what is drawn; it does not approve unresolved policies or prove that database constraints and backend logic already enforce the model.

## Viewing and editing diagrams

The main Markdown documents display PNG previews. Each preview has links to the full PNG, a scalable SVG, and the editable original draw.io file; the caption names the exact draw.io tab. SVG files contain vector shapes, connector paths and searchable text generated from the original draw.io geometry. They are not PNG images wrapped in SVG containers. Font wrapping and small symbol placement can differ from the official draw.io renderer, so exact visual comparisons should use the original PNG and draw.io source.

The Data Dictionary has no separate diagram image; use its field tables with ERD-00 through ERD-05. Keep assets and sources beside the Markdown documents.
