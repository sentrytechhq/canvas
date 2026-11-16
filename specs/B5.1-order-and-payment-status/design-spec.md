## B5.1 Order and Payment Status

| Item | Value |
|---|---|
| SRS | FR-SC-B-022 |
| User story | US-B-020 View Order Status |
| Acceptance criteria | AC-B-144 to AC-B-150 |
| Figma block | STORY US-B-020 [2522:15562](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15562) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-10 Orders | Default | [2513:18024](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18024) | Order status tabs; one card per supplier order: supplier, "Order CN-… · date", Total, Payment | AC-B-145 |
| SCR-B-11 Order details | Out for delivery | [2725:10311](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2725-10311) | Banner "Out for delivery" with time it left; order number; status tracker (Awaiting Acceptance, Accepted, Ready for delivery, Awaiting buyer confirmation, Completed); Items; Delivery fee; Supplier; Delivery information | AC-B-150, AC-B-149 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Status tabs | `Nav / Order status tabs` | All · Pending · Confirmed · Preparing · Out for Delivery · Delivered · Cancelled · Declined (sticker text; see gaps) |
| Order card | Card | tap opens Order details |
| Status chip | `Status / Order` | current status name |
| Tracker | Vertical or horizontal steps | steps listed above |

### 3. Navigation

```
Bottom bar Orders -> SCR-B-10 --order card--> SCR-B-11 Order details
SCR-C-05 notice -> SCR-B-11
SCR-B-09 -> SCR-B-10
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps a tab | List filters to that status |
| Opens an order | Tracker shows where it is; next valid actions appear (B5.2, B5.3, B7.1) |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Tabs on the sticker sheet use old status names (Confirmed, Preparing, Delivered). The tracker on SCR-B-11 uses Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. Pick one list. | NFRS-024 |
| 2 | Orders list frame shows payment but the status chip text was not read. | Figma |
| 3 | No buyer view of "Ready for pickup" order list state besides [2513:20730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20730). | AC-B-173 |
| 4 | Orders list states Empty, Loading, Cannot load are under B5.5. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
