## S4.2 Product Creation and Images

| Item | Value |
|---|---|
| SRS | FR-SC-S-013 |
| User story | US-S-009 Add Product and Upload Image |
| Acceptance criteria | AC-S-055 to AC-S-066 |
| Figma block | STORY US-S-009 [2522:15665](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15665) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-05 Products | Store setup incomplete | [2513:22919](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22919) | "Finish your store setup first"; Add product disabled; "Go to Store setup" | AC-S-057 |
| SCR-S-06 Product form | Connection lost | [2513:23026](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23026) | Product not saved; typed values kept; can try again | AC-S-066 |
| SCR-S-06 | Photo rejected | [2513:23070](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23070) | "This file is over 5 MB. Use a JPG or PNG up to 5 MB." | AC-S-059 |
| SCR-S-06 | Field errors | [2513:23116](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23116) | "Add at least one photo."; errors on empty fields; stock must be a whole number, 0 or more | AC-S-058, AC-S-084 |
| SCR-S-06 | Required specification empty | [2513:23202](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23202) | see S4.1 | AC-S-062 |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Photos | "Photos (at least one)" · "+ Add" · "JPG or PNG, up to 5 MB each. 3 of 9 added. The first photo is the cover." |
| Product details | "Specifications go in the fields below." |
| Price and stock | "Stock of 0 shows Out of stock to buyers." |
| Save | Primary (label not read) |

### 3. Navigation

```
SCR-S-05 --Add product--> SCR-S-06 --Save--> SCR-S-05
SCR-S-05 Store setup incomplete --Go to Store setup--> SCR-S-03
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No empty new-product form is drawn; the Default on US-S-010 is a filled edit form. | Figma |
| 2 | Save button label and a saving state were not read. | Figma |
| 3 | Connection-lost message text was not read. | AC-S-066 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
