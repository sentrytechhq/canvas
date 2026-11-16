## B4.4 Review Confirm and Place Orders

| Item | Value |
|---|---|
| SRS | FR-SC-B-018 |
| User story | US-B-017 Review, Confirm and Place Order |
| Acceptance criteria | AC-B-102 to AC-B-110, AC-B-114 to AC-B-117 |
| Figma block | STORY US-B-017 [2522:15547](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15547) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-07 Review and pay | Default | [2513:16816](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16816) | Delivery address with Edit; Delivery options (Delivery / Pickup); per-supplier lead time and ready-by; Payment method "Cash only · Cash on delivery"; order list with fees and totals; Place order | AC-B-102 |
| SCR-B-07 | Pickup unavailable | [2662:15247](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2662-15247) | One option grayed "Not offered for this cart" | AC-B-102 |
| SCR-B-07 | Pickup order | [2513:16899](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16899) | "Pickup · no delivery fee ₱0.00"; Pickup details; cash note | AC-B-113 |
| SCR-B-07 | Confirm dialog | [2513:17132](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17132) | "Place this order?" one order per supplier, all or none | AC-B-103 |
| SCR-B-07 | Price or stock changed | [2513:17221](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17221) | Notice with old and new amounts; tick to accept each change; total updated | AC-B-105, AC-B-115 |
| SCR-B-07 | Some items unavailable | [2513:17477](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17477) | "An item was removed" notice; totals updated | AC-B-104 (as drawn) |
| SCR-B-07 | Submitting | [2513:17309](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17309) | Button Disabled; "Placing your order. Please don’t close this screen." | AC-B-106 |
| SCR-B-07 | Connection lost | [2513:17391](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17391) | Notice that the order was not placed; cart and details kept | AC-B-117 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Edit address | Text link | "Edit" |
| Delivery / Pickup | `Form / Radio card` | "Delivery · Supplier delivers to your address" · "Pickup · Collect from the supplier" |
| Accept price change | Checkbox per changed line | tick to accept |
| Place order | Primary, full width, in action bar | "Place order" |
| Confirm dialog | Secondary + Primary | cancel and confirm (labels as drawn) |

### 3. Navigation

```
SCR-B-06 --Continue--> SCR-B-07 --Place order--> Confirm dialog --confirm--> SCR-B-09 Order confirmation (B4.6)
SCR-B-07 --Edit--> SCR-B-06
Price changed: SCR-B-07 stays; buyer ticks, reviews, places again
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps Place order | Confirm dialog opens over a scrim |
| Confirms | Button Disabled with the wait message; double tap does nothing |
| Meets a price change | Nothing is placed; changes shown; must tick each changed price |
| Loses connection | Stays here with cart and details kept; can try again |

### 5. Messages on screen

| Case | Text |
|---|---|
| Confirm | "Place this order?" · "This creates one order for each supplier. All of them go through, or none do." · "You pay in cash when the order arrives." |
| Changed | "A price and a delivery fee changed" |
| Removed | "An item was removed" · "Steel Bar Grade 40 is no longer available. It was removed from this order." |
| Submitting | "Placing your order. Please don’t close this screen." |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Default frame is labelled AC-B-132, an online payment AC. | Figma label |
| 2 | Connection lost frame has no visible error text beyond the delivery line in the dump; confirm the message. | AC-B-117 |
| 3 | Pickup order note says 7 days to collect (SRS and US-AC agree). | AC-B-113 |
| 4 | Dialog button labels not read. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
