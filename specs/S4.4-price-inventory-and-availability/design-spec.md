## S4.4 Price Inventory and Availability

| Item | Value |
|---|---|
| SRS | FR-SC-S-016 (FR-SC-S-017 Flagged Products is Future Release) |
| User story | US-S-013 Set Product Price and Availability (US-S-014 has no frames) |
| Acceptance criteria | AC-S-083 to AC-S-087, AC-S-090, AC-S-091, AC-S-119 |
| Figma block | STORY US-S-013 [2522:15685](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15685) |

### 1. Screens and states (SCR-S-05 Products)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:22840](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22840) | Filters "Category: All" and "Status: All"; rows with name, category, price per pack, stock; Add product | AC-S-085 |
| Empty | [2513:22903](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22903) | No products yet; asked to add the first | AC-S-089 |

Frames drawn for later releases (do not build in Release 1): Flagged [2513:22941](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22941) (AC-S-088).

Price and stock fields live in the product form (S4.2). A row with stock 0 uses `Status / Product` Out of stock.

### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Empty state text and button were not read. | Figma |
| 2 | US-S-014 Update Product Price and Availability has no frames; edit uses the S4.3 form. | Figma |
| 3 | No loading or cannot-load state for the Products list. | NFRS-033 |

---

## S5. Order Management (Supplier)

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
