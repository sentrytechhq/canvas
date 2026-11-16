## B4.2 Quantity Removal and Fulfillment Choice

| Item | Value |
|---|---|
| SRS | FR-SC-B-016 |
| User story | US-B-015 Set Quantity and Remove Product from Cart |
| Acceptance criteria | AC-B-091 to AC-B-095, AC-B-213 |
| Figma block | STORY US-B-015 [2522:15537](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15537) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 | Quantity above stock | [2513:15817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15817) | Stepper stops at available stock; message shows the maximum | AC-B-094, AC-B-091 |
| SCR-B-06 Delivery information | Over delivery limit | [2513:16614](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16614) | Notice "Cement is over the delivery limit" with two choices: switch that supplier to Pickup only, or reduce the quantity | AC-B-095 |
| SCR-B-04 | Out of stock | [2513:15885](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15885) | See B3.1 | AC-B-091 |
| SCR-B-05 | Invalid quantity, Remove | see B4.1 | | AC-B-213, AC-B-093 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Quantity | `Form / Quantity stepper` | "Quantity (packs)"; error "Only 120 packs available" style message |
| Pickup only choice | Radio card | one choice per supplier |
| Reduce quantity | Secondary | opens the cart |
| Remove | Text button | "Remove" |

### 3. Navigation

```
SCR-B-06 Over delivery limit --Pickup only--> SCR-B-06 Default (pickup)
SCR-B-06 Over delivery limit --Reduce quantity--> SCR-B-05
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps + at the stock limit | Stepper does not go higher; message names the maximum |
| Chooses Pickup only | The whole supplier order switches to pickup; no delivery fee |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Fulfillment choice (Delivery / Pickup) is drawn on SCR-B-07 and SCR-B-06; no separate screen exists for this subcomponent. | Figma |
| 2 | Exact on-screen text for the stock-limit message was not read from the frame. | AC-B-094 |
| 3 | Over delivery limit frame cites AC-B-095 only; fulfillment choice per supplier is not labelled with an AC. | Figma labels |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
